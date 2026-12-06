package com.openauto.dash

import android.content.Context
import android.content.res.Configuration
import android.content.res.Resources
import android.media.MediaMetadataRetriever
import android.net.Uri
import android.util.Log
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.withContext
import java.io.File
import java.util.Locale
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream

/**
 * The driver's own recordings in place of the computer voice: a .zip of audio
 * files, one per spoken line, named after the line ([CUES]: `traffic_police.mp3`,
 * `car_belt_fasten.ogg`...). [CarVoice] asks [segments] for every sentence; a
 * sentence with a file in the pack is played from it, the rest is still spoken,
 * so a pack may hold only the lines the driver cares about.
 *
 * A line with a variable part (a distance, a name, a number) is replaced whole:
 * its file is played instead and the variable part is not said. The traffic
 * reports go one better: a file named after the report's kind
 * (`traffic_mobile_camera`) replaces "Mobile camera in 600 m" whatever the
 * distance, ahead of the generic `traffic_say_in`.
 *
 * [exportTemplate] writes the list of names, what each line says now (English
 * and Dutch) and how long its file may be.
 */
internal object VoicePack {

    private const val TAG = "VoicePack"
    private const val DIR = "voicepack"
    /** Whatever a line's own limit, no file plays longer (a voice line, not a song). */
    const val HARD_MAX_S = 20
    private const val MAX_FILE_BYTES = 3L * 1024 * 1024
    private const val MAX_PACK_BYTES = 80L * 1024 * 1024
    val EXTENSIONS = listOf("mp3", "ogg", "wav", "m4a", "aac", "opus", "flac")

    enum class Group(val title: String, val maxS: Int) {
        ROAD("Road: cameras, police, hazards", 4),
        ALERTS("Car alerts: doors, belt, tyres, calls", 4),
        CAR("Engine, battery, filter, fuel", 10),
        BRIEFING("Start-up briefing", 8),
        OTHER("Weather, parking, LPG, phone", 6),
        ASSISTANT("Assistant and voice replies", 6),
    }

    /** One line Astra can say: its string resource name (the file name too) and its group. */
    class Cue(val name: String, val group: Group, val maxS: Int = group.maxS)

    /** Every line, the specific before the generic (the matching order within a sentence). */
    val CUES: List<Cue> = buildList {
        fun g(group: Group, vararg names: String) = names.forEach { add(Cue(it, group)) }
        g(Group.ROAD,
            "traffic_mobile_camera", "traffic_section", "traffic_red_light", "traffic_fixed_camera", "traffic_police",
            "traffic_wrong_way", "traffic_emergency", "traffic_accident", "traffic_hazard", "traffic_roadworks",
            "traffic_closure", "traffic_jam",
            "widgets_cam_say_limit", "widgets_cam_say", "widgets_limit_say",
            "road_say_close", "road_say_moved_off", "road_say_green",
            "traffic_say_in", "traffic_say_ahead")
        g(Group.ALERTS,
            "alert_say_doors", "car_belt_fasten", "alert_say_tyre", "alert_say_call", "voice_say_message",
            "car_say_car_warning", "monitor_hot_alert", "car_say_lights_on")
        g(Group.CAR,
            "ai_say_overheat", "ai_say_not_charging", "ai_say_weak_battery", "ai_say_overcharging",
            "car_say_cold_revs", "car_say_clutch_hold", "car_say_filter", "car_say_filter_regen",
            "car_say_filter_regen_standing", "car_say_filter_soot_short", "car_say_filter_soot", "car_say_filter_additive",
            "car_say_break", "car_say_fuel_short", "upkeep_say_due_today",
            "watch_say_resting_low", "watch_say_charging_low", "watch_say_charging_high", "watch_say_warmup_slow",
            "watch_say_coolant_low", "watch_say_coolant_high", "watch_say_idle_high", "watch_say_idle_low",
            "watch_say_filter_often", "vehicle_phone_aa_say")
        g(Group.BRIEFING,
            "briefing_ice", "briefing_event", "voice_status_range", "voice_status_no_faults", "voice_status_nothing")
        g(Group.OTHER,
            "widgets_wx_say", "widgets_park_say_ten", "lpg_voice_full", "lpg_voice_off")
        g(Group.ASSISTANT,
            "ai_say_ready", "ai_ask_say_listening", "ai_ask_say_nothing_heard", "ai_ask_say_no_key", "ai_ask_say_mic",
            "ai_gemini_live_missing", "ai_live_failed", "voice_no_message", "voice_quiet_off",
            "onmyway_sent", "onmyway_failed", "onmyway_no_answer", "phone_dial_not_allowed", "phone_guidance_to",
            "places_no_nav_app")
    }

    /** Lines said in other units: they play the file of the line they stand for. */
    private val ALIASES = mapOf(
        "units_car_say_fuel_short_mi" to "car_say_fuel_short",
        "units_car_say_filter_mph" to "car_say_filter",
        "units_voice_status_range_mi" to "voice_status_range",
    )

    private val TRAFFIC_KINDS = CUES.filter { it.name.startsWith("traffic_") && !it.name.startsWith("traffic_say") }.map { it.name }

    private val _files = MutableStateFlow<Map<String, File>>(emptyMap())
    /** The pack's files by line name; empty: the computer voice says everything. */
    val files: StateFlow<Map<String, File>> = _files
    @Volatile private var loaded = false

    private fun dir(context: Context) = File(context.applicationContext.filesDir, DIR)

    fun load(context: Context) {
        if (loaded) return
        loaded = true
        _files.value = scan(dir(context))
    }

    private fun scan(dir: File): Map<String, File> =
        dir.listFiles().orEmpty()
            .filter { it.isFile && it.extension.lowercase() in EXTENSIONS }
            .associateBy { it.nameWithoutExtension }

    // ---------------------------------------------------------------- matching

    /** A line's sentence as a pattern, its variable parts as groups; [literal]: how much of it is fixed text. */
    private class Pattern(val name: String, val regex: Regex, val literal: Int)

    private var patternsFor: Pair<String, List<Pattern>>? = null

    private fun patterns(context: Context): List<Pattern> {
        val res = AppLanguage.wrap(context.applicationContext).resources
        val tag = res.configuration.locales[0].toLanguageTag()
        patternsFor?.let { (t, p) -> if (t == tag) return p }
        val names = CUES.map { it.name } + ALIASES.keys
        val built = names.mapNotNull { name ->
            val format = raw(res, context, name) ?: return@mapNotNull null
            toPattern(name, format)
        }.sortedByDescending { it.literal }
        patternsFor = tag to built
        return built
    }

    private fun raw(res: Resources, context: Context, name: String): String? {
        val id = res.getIdentifier(name, "string", context.packageName)
        return if (id == 0) null else runCatching { res.getString(id) }.getOrNull()
    }

    private val PLACEHOLDER = Regex("%(\\d+\\$)?[sdf]")

    private fun toPattern(name: String, format: String): Pattern? {
        val body = format.trim().trimEnd('.', '!', '?').replace("%%", "%")
        if (body.isBlank()) return null
        val sb = StringBuilder()
        var literal = 0
        var last = 0
        for (m in PLACEHOLDER.findAll(body)) {
            val lit = body.substring(last, m.range.first)
            sb.append(Regex.escape(lit)); literal += lit.length
            sb.append("(.+?)")
            last = m.range.last + 1
        }
        val tail = body.substring(last)
        sb.append(Regex.escape(tail)); literal += tail.length
        if (literal < 3) return null
        return Pattern(name, Regex("^" + sb + "[.!?]*$", setOf(RegexOption.IGNORE_CASE)), literal)
    }

    /** A piece of what is said: from [file] when the pack has one, else [text] by the voice. */
    class Segment(val text: String, val file: File?)

    private val SENTENCE_END = Regex("(?<=[.!?])\\s+(?=\\p{Lu})")

    /**
     * [text] cut into sentences, each with its pack file if there is one; null
     * when the pack has none of them (the voice says it as it always did).
     */
    fun segments(context: Context, text: String): List<Segment>? {
        val files = _files.value
        if (files.isEmpty()) return null
        val pats = runCatching { patterns(context) }.getOrElse { return null }
        val res = AppLanguage.wrap(context.applicationContext).resources
        val out = text.trim().split(SENTENCE_END).filter { it.isNotBlank() }.map { sentence ->
            Segment(sentence, fileFor(context, res, sentence.trim(), pats, files))
        }
        return if (out.any { it.file != null }) out else null
    }

    private fun fileFor(context: Context, res: Resources, sentence: String, pats: List<Pattern>, files: Map<String, File>): File? {
        val hit = pats.firstOrNull { it.regex.matches(sentence) } ?: return null
        val name = ALIASES[hit.name] ?: hit.name
        if (name == "traffic_say_in" || name == "traffic_say_ahead") {
            // "Mobile camera in 600 m": the report's own file first, whatever the distance.
            val what = hit.regex.find(sentence)?.groupValues?.getOrNull(1)?.trim()
            val kind = TRAFFIC_KINDS.firstOrNull { raw(res, context, it)?.equals(what, ignoreCase = true) == true }
            kind?.let { files[it] }?.let { return it }
        }
        return files[name]
    }

    private val durations = HashMap<String, Long>()

    /** How long [file] plays, ms (0 when unreadable). */
    fun durationMs(file: File): Long = synchronized(durations) {
        durations.getOrPut(file.path + ":" + file.lastModified()) {
            runCatching {
                MediaMetadataRetriever().run {
                    try {
                        setDataSource(file.path)
                        extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toLongOrNull() ?: 0L
                    } finally { release() }
                }
            }.getOrDefault(0L)
        }
    }

    // ---------------------------------------------------------------- import / export

    class ImportResult(val imported: List<String>, val skipped: List<Pair<String, String>>)

    /**
     * Replaces the whole pack with the audio files in the .zip at [uri]. Files
     * not named after a line, too big or too long are skipped, with why. The
     * old pack stays when the new one holds no usable file.
     */
    suspend fun import(context: Context, uri: Uri): ImportResult = withContext(Dispatchers.IO) {
        val app = context.applicationContext
        val staging = File(app.cacheDir, "voicepack-new").apply { deleteRecursively(); mkdirs() }
        val known = CUES.associateBy { it.name }
        val imported = mutableListOf<String>()
        val skipped = mutableListOf<Pair<String, String>>()
        var total = 0L
        app.contentResolver.openInputStream(uri)?.use { input ->
            ZipInputStream(input.buffered()).use { zip ->
                while (true) {
                    val entry: ZipEntry = zip.nextEntry ?: break
                    if (entry.isDirectory) continue
                    // The name only: a path in the zip never reaches outside the pack.
                    val fileName = entry.name.substringAfterLast('/').substringAfterLast('\\')
                    if (fileName.startsWith(".") || fileName.isBlank()) continue
                    val ext = fileName.substringAfterLast('.', "").lowercase()
                    val base = fileName.substringBeforeLast('.')
                    if (ext == "txt" || ext == "csv" || ext == "md") continue
                    val cue = known[base]
                    when {
                        ext !in EXTENSIONS -> { skipped += fileName to "not an audio file (${EXTENSIONS.joinToString()})"; continue }
                        cue == null -> { skipped += fileName to "no line with this name (see cues.csv)"; continue }
                    }
                    val target = File(staging, "$base.$ext")
                    var size = 0L
                    var tooBig = false
                    target.outputStream().use { out ->
                        val buf = ByteArray(64 * 1024)
                        while (true) {
                            val n = zip.read(buf)
                            if (n < 0) break
                            size += n
                            if (size > MAX_FILE_BYTES) { tooBig = true; break }
                            out.write(buf, 0, n)
                        }
                    }
                    if (tooBig) { target.delete(); skipped += fileName to "bigger than 3 MB"; continue }
                    total += size
                    if (total > MAX_PACK_BYTES) { target.delete(); skipped += fileName to "the pack is over 80 MB"; continue }
                    val ms = durationMs(target)
                    val limit = minOf(cue!!.maxS, HARD_MAX_S)
                    when {
                        ms <= 0L -> { target.delete(); skipped += fileName to "can't be played (damaged or unknown format)" }
                        ms > (limit * 1000L + 500L) -> { target.delete(); skipped += fileName to "%.1f s, longer than the %d s for this line".format(ms / 1000.0, limit) }
                        else -> {
                            // Two files for one line (.mp3 and .ogg): the last one wins.
                            staging.listFiles().orEmpty().filter { it != target && it.nameWithoutExtension == base }.forEach { it.delete() }
                            imported += base
                        }
                    }
                }
            }
        } ?: return@withContext ImportResult(emptyList(), listOf("(zip)" to "could not be opened"))
        if (imported.isEmpty()) {
            staging.deleteRecursively()
            return@withContext ImportResult(emptyList(), skipped)
        }
        val dir = dir(app)
        dir.deleteRecursively()
        if (!staging.renameTo(dir)) {
            dir.mkdirs()
            staging.listFiles().orEmpty().forEach { it.copyTo(File(dir, it.name), overwrite = true) }
            staging.deleteRecursively()
        }
        _files.value = scan(dir)
        Log.i(TAG, "pack imported: ${imported.size} lines, ${skipped.size} skipped")
        ImportResult(imported.distinct(), skipped)
    }

    /** Back to the computer voice for every line. */
    fun clear(context: Context) {
        dir(context).deleteRecursively()
        _files.value = emptyMap()
    }

    private fun resourcesFor(context: Context, locale: Locale): Resources {
        val config = Configuration(context.resources.configuration).apply { setLocale(locale) }
        return context.createConfigurationContext(config).resources
    }

    /**
     * Writes the template .zip to [uri]: README.txt (how a pack works) and
     * cues.csv (every file name, its group, how long it may be, whether a
     * variable part is lost, and what the line says now in English and Dutch).
     */
    suspend fun exportTemplate(context: Context, uri: Uri) = withContext(Dispatchers.IO) {
        val app = context.applicationContext
        val en = resourcesFor(app, Locale.ENGLISH)
        val nl = resourcesFor(app, Locale("nl"))
        fun csv(s: String) = "\"" + s.replace("\"", "\"\"") + "\""
        val rows = StringBuilder("file_name;group;max_seconds;variable_part;english;dutch\r\n")
        for (cue in CUES) {
            val e = raw(en, app, cue.name) ?: continue
            val n = raw(nl, app, cue.name) ?: e
            val variable = PLACEHOLDER.containsMatchIn(e)
            rows.append(listOf(cue.name, cue.group.title, minOf(cue.maxS, HARD_MAX_S).toString(),
                if (variable) "yes: not said when replaced" else "no", csv(e), csv(n)).joinToString(";")).append("\r\n")
        }
        val readme = """
            Astra voice pack
            ================

            Put your own recordings in place of Astra's computer voice.

            1. Record the lines you want (cues.csv lists all of them, with what Astra says now).
            2. Name each file exactly as in the file_name column, plus its type:
               traffic_police.mp3, car_belt_fasten.ogg, widgets_cam_say.wav ...
               Types: ${EXTENSIONS.joinToString(", ")}.
            3. Put the files in one .zip (folders inside are fine) and import it:
               Astra Settings > Cameras & voice > Voice pack > Import .zip.
               Importing replaces the whole previous pack.

            Rules
            - Each file at most the max_seconds of its line (${Group.ROAD.maxS} s for road and car alerts,
              up to ${Group.CAR.maxS} s for longer advice), never over $HARD_MAX_S s, and at most 3 MB.
            - Lines you leave out are still said by the computer voice: a pack can be just one file.
            - variable_part = yes: the line has a distance, name or number in it. Your file replaces
              the whole sentence, so that part is not said. Leave it out to keep hearing it.
            - Traffic reports: a file named after the kind (traffic_mobile_camera, traffic_police,
              traffic_section, ...) is played for "Mobile camera in 600 m" whatever the distance.
              traffic_say_in / traffic_say_ahead only play for kinds without a file of their own.
            - Tip: trim the silence at the start, normalise the volume, mono 44.1 kHz is plenty.
              The music ducks while a file plays, like it does for the voice.
        """.trimIndent().replace("\n", "\r\n")
        app.contentResolver.openOutputStream(uri, "w")?.use { out ->
            ZipOutputStream(out).use { zip ->
                zip.putNextEntry(ZipEntry("README.txt")); zip.write(readme.toByteArray()); zip.closeEntry()
                // With a BOM, so Excel opens the accents right.
                zip.putNextEntry(ZipEntry("cues.csv")); zip.write(byteArrayOf(0xEF.toByte(), 0xBB.toByte(), 0xBF.toByte())); zip.write(rows.toString().toByteArray()); zip.closeEntry()
            }
        } ?: error("could not write the template")
    }
}
