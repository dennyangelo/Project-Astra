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
 * files named after what they say ([CUES]: `traffic_police.mp3`,
 * `car_belt_fasten.ogg`...). [CarVoice] asks [segments] for every sentence and
 * plays it as a row of pieces: recordings where the pack has them, the computer
 * voice for the rest, so a pack may hold only what the driver cares about.
 *
 * A line with a variable part (a distance, a number, a name) is put together
 * from pieces, like a navigation voice does:
 *  - its fixed text, cut where the variables are: `traffic_say_in_1` is the
 *    "over" of "Mobiele flitser over 600 meter";
 *  - the variables from building blocks ([BLOCKS]): numbers (`num_600`),
 *    units (`unit_meter`), small words (`word_and`) and names (doors, tyres,
 *    upkeep, weather; traffic reports are their own `traffic_*` lines);
 *  - what no block can say (a person's name, a place, an appointment) is said
 *    by the computer voice, in between.
 * Without its pieces, a line plays its whole-line file when there is one (the
 * variable part is then not said), else the computer voice says it.
 *
 * [exportTemplate] writes a .zip with a folder per kind of recording, and in
 * each a list of every file and exactly what to say in it.
 */
internal object VoicePack {

    private const val TAG = "VoicePack"
    private const val DIR = "voicepack"
    /** Whatever a line's own limit, no file plays longer (a voice line, not a song). */
    const val HARD_MAX_S = 20
    private const val MAX_FILE_BYTES = 3L * 1024 * 1024
    private const val MAX_PACK_BYTES = 80L * 1024 * 1024
    val EXTENSIONS = listOf("mp3", "ogg", "wav", "m4a", "aac", "opus", "flac")
    /** The most pieces any line is cut in. */
    private const val MAX_PARTS = 9

    enum class Group(val title: String, val maxS: Int, val nl: String, val en: String, val nlTitle: String) {
        ROAD("Road: cameras, police, hazards", 4, "01_weg", "01_road", "Weg: flitsers, politie, gevaren"),
        ALERTS("Car alerts: doors, belt, tyres, calls", 4, "02_meldingen", "02_alerts", "Meldingen: deuren, gordel, banden, oproepen"),
        CAR("Engine, battery, filter, fuel", 10, "03_auto", "03_car", "Motor, accu, roetfilter, brandstof"),
        BRIEFING("Start-up briefing", 8, "04_briefing", "04_briefing", "Briefing bij het starten"),
        OTHER("Weather, parking, LPG, phone", 6, "05_overig", "05_other", "Weer, parkeren, LPG, telefoon"),
        ASSISTANT("Assistant and voice replies", 6, "06_assistent", "06_assistant", "Assistent en antwoorden van de stem"),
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

    /** Lines said in other units: whole, they play the file of the line they stand for; in pieces, their own. */
    private val ALIASES = mapOf(
        "units_car_say_fuel_short_mi" to "car_say_fuel_short",
        "units_car_say_filter_mph" to "car_say_filter",
        "units_voice_status_range_mi" to "voice_status_range",
    )

    private val TRAFFIC_KINDS = CUES.filter { it.name.startsWith("traffic_") && !it.name.startsWith("traffic_say") }.map { it.name }

    // ---------------------------------------------------------------- building blocks

    /** Where a building block's file goes in the template, and how long it may be. */
    enum class BlockKind(val nl: String, val en: String, val maxS: Int, val nlTitle: String, val enTitle: String) {
        NUMBERS("07_getallen", "07_numbers", 3, "Getallen", "Numbers"),
        WORDS("08_eenheden_en_woordjes", "08_units_and_words", 3, "Eenheden en woordjes", "Units and small words"),
        NAMES("09_namen", "09_names", 4, "Namen: deuren, banden, onderhoud, weer", "Names: doors, tyres, upkeep, weather"),
    }

    /** Which drivers need a block: everyone, or one language, or one kind of units. */
    enum class Only { ALL, NL, EN, METRIC, IMPERIAL }

    /**
     * A building block said inside a line: [nl] / [en] is what to record; [tokens] are how it is
     * written in a sentence (lower case), so a variable's text is recognised; [res]: a string
     * resource whose text is both (the names).
     */
    class Block(
        val name: String, val kind: BlockKind, val nl: String = "", val en: String = "",
        val tokens: List<String> = emptyList(), val only: Only = Only.ALL, val res: Boolean = false,
    )

    private val NAME_RES = listOf(
        "vehicle_door_front_left", "vehicle_door_front_right", "vehicle_door_rear_left", "vehicle_door_rear_right",
        "vehicle_door_tailgate", "vehicle_door_bonnet", "car_tyres_spare",
        "car_tyres_leak", "car_tyres_low", "car_tyres_high", "car_tyres_hot",
        "upkeep_oil", "upkeep_air_filter", "upkeep_fuel_filter", "upkeep_cabin_filter", "upkeep_brake_fluid",
        "upkeep_coolant", "upkeep_timing_belt", "upkeep_additive", "upkeep_gearbox_oil", "upkeep_spark_plugs",
        "upkeep_inspection",
        "widgets_wx_red", "widgets_wx_orange",
        "widgets_wx_h_wind", "widgets_wx_h_snow", "widgets_wx_h_storm", "widgets_wx_h_fog", "widgets_wx_h_heat",
        "widgets_wx_h_cold", "widgets_wx_h_coast", "widgets_wx_h_fire", "widgets_wx_h_avalanche", "widgets_wx_h_rain",
        "widgets_wx_h_flood",
    )

    val BLOCKS: List<Block> = buildList {
        for (n in 0..99) add(Block("num_$n", BlockKind.NUMBERS, dutchNumber(n), englishNumber(n)))
        for (h in 1..9) add(Block("num_${h * 100}", BlockKind.NUMBERS, dutchNumber(h * 100), englishNumber(h * 100)))
        add(Block("num_1000", BlockKind.NUMBERS, dutchNumber(1000), englishNumber(1000)))
        fun w(name: String, nl: String, en: String, vararg tokens: String, only: Only = Only.ALL) =
            add(Block(name, BlockKind.WORDS, nl, en, tokens.toList(), only))
        w("unit_meter", "meter", "metres", "m", "meter", "meters", "metre", "metres", only = Only.METRIC)
        w("unit_kilometer", "kilometer", "kilometres", "km", "kilometer", "kilometers", "kilometre", "kilometres", only = Only.METRIC)
        w("unit_kmh", "kilometer per uur", "kilometres an hour", "km/h", "kmh", only = Only.METRIC)
        w("unit_feet", "voet", "feet", "ft", "feet", "voet", only = Only.IMPERIAL)
        w("unit_mile", "mijl", "mile", "mile", only = Only.IMPERIAL)
        w("unit_miles", "mijl", "miles", "mi", "miles", "mijl", only = Only.IMPERIAL)
        w("unit_mph", "mijl per uur", "miles an hour", "mph", only = Only.IMPERIAL)
        w("unit_degrees", "graden", "degrees", "°c", "°f", "°", "graden", "degrees")
        w("unit_percent", "procent", "percent", "%", "procent", "percent")
        w("unit_volt", "volt", "volts", "v", "volt", "volts")
        w("unit_rpm", "toeren per minuut", "r p m", "rpm", "tpm")
        w("unit_hour", "uur", "hour", "uur", "hour", "h", "u")
        w("unit_hours", "", "hours", "hours", only = Only.EN)
        w("unit_minute", "minuut", "minute", "minuut", "minute")
        w("unit_minutes", "minuten", "minutes", "minuten", "minutes", "min")
        w("word_and", "en", "and", "en", "and")
        w("word_point", "komma", "point")
        w("word_minus", "min", "minus")
        w("word_oclock", "uur", "o'clock")
        w("word_am", "", "a m", only = Only.EN)
        w("word_pm", "", "p m", only = Only.EN)
        NAME_RES.forEach { add(Block(it, BlockKind.NAMES, res = true)) }
    }
    private val BLOCK_BY_NAME = BLOCKS.associateBy { it.name }

    // ---------------------------------------------------------------- the pack

    private val _files = MutableStateFlow<Map<String, File>>(emptyMap())
    /** The pack's files by name; empty: the computer voice says everything. */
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

    /**
     * A line's sentence as a pattern, its variable parts as groups; [pieces]: the fixed text
     * around them (one more than there are variables); [types]: d / s / f per variable;
     * [literal]: how much of it is fixed text (the more, the more specific).
     */
    private class Pattern(val name: String, val regex: Regex, val literal: Int, val pieces: List<String>, val types: List<Char>) {
        /** The line is more than one sentence. */
        val multi = pieces.any { MID_SENTENCE_END.containsMatchIn(it) }
    }
    private val MID_SENTENCE_END = Regex("[.!?]\\s")

    private class Lang(val tag: String, val dutch: Boolean, val patterns: List<Pattern>, val vocab: List<Pair<String, String>>)
    private var langCache: Lang? = null

    private fun lang(context: Context): Lang {
        val res = AppLanguage.wrap(context.applicationContext).resources
        val tag = res.configuration.locales[0].toLanguageTag()
        langCache?.let { if (it.tag == tag) return it }
        val names = CUES.map { it.name } + ALIASES.keys
        val pats = names.mapNotNull { name ->
            val format = raw(res, context, name) ?: return@mapNotNull null
            toPattern(name, format)
        }.sortedByDescending { it.literal }
        // how each block is written in a sentence, longest first ("km/h" before "km")
        val vocab = buildList {
            for (b in BLOCKS) {
                if (b.res) raw(res, context, b.name)?.let { add(it.trim().lowercase() to b.name) }
                else b.tokens.forEach { add(it to b.name) }
            }
            TRAFFIC_KINDS.forEach { k -> raw(res, context, k)?.let { add(it.trim().lowercase() to k) } }
        }.filter { it.first.isNotBlank() }.distinctBy { it.first }.sortedByDescending { it.first.length }
        return Lang(tag, res.configuration.locales[0].language == "nl", pats, vocab).also { langCache = it }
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
        val pieces = mutableListOf<String>()
        val types = mutableListOf<Char>()
        var literal = 0
        var last = 0
        for (m in PLACEHOLDER.findAll(body)) {
            val lit = body.substring(last, m.range.first)
            sb.append(Regex.escape(lit)); literal += lit.length
            pieces += lit
            types += m.value.last()
            sb.append("(.+?)")
            last = m.range.last + 1
        }
        val tail = body.substring(last)
        sb.append(Regex.escape(tail)); literal += tail.length
        pieces += tail
        if (literal < 3) return null
        return Pattern(name, Regex("^" + sb + "[.!?]*$", setOf(RegexOption.IGNORE_CASE)), literal, pieces, types)
    }

    /** A fixed piece of a line as it is recorded: no spaces or punctuation at its ends. */
    internal fun cleanPiece(piece: String): String = piece.trim { it.isWhitespace() || it in ".,:;!?" }

    /** The recordable pieces of a line: (file name, text), in the order they are said. */
    private fun partsOf(name: String, pieces: List<String>): List<Pair<String, String>> {
        var k = 0
        return pieces.mapNotNull { p ->
            val clean = cleanPiece(p)
            if (clean.none { it.isLetter() }) null else { k++; "${name}_$k" to clean }
        }
    }

    /** A piece of what is said: from [file] when the pack has one, else [text] by the voice; [gapMs] after a file. */
    class Segment(val text: String, val file: File?, val gapMs: Long = 80L)

    private val SENTENCE_END = Regex("(?<=[.!?])\\s+(?=\\p{Lu})")

    /**
     * [text] as a row of pieces, each with its pack file if there is one; null
     * when the pack has none of them (the voice says it as it always did).
     */
    fun segments(context: Context, text: String): List<Segment>? {
        val files = _files.value
        if (files.isEmpty()) return null
        val lang = runCatching { lang(context) }.getOrElse { return null }
        val res = AppLanguage.wrap(context.applicationContext).resources
        val sentences = text.trim().split(SENTENCE_END).map { it.trim() }.filter { it.isNotBlank() }
        val out = mutableListOf<Segment>()
        var i = 0
        while (i < sentences.size) {
            // a line can be more than one sentence ("You've been driving for 2 hours. Time for a break."):
            // the longest run of sentences that is one line wins
            var used = 1
            var got: List<Segment>? = null
            for (j in sentences.size downTo i + 1) {
                val candidate = sentences.subList(i, j).joinToString(" ")
                got = lineSegments(context, res, lang, candidate, files, multi = j - i > 1) ?: continue
                used = j - i
                break
            }
            out += got ?: listOf(Segment(sentences[i], null))
            i += used
        }
        return if (out.any { it.file != null }) out else null
    }

    /** One line, matched: its pieces (recorded or spoken); null when [sentence] is no line of Astra's. */
    private fun lineSegments(context: Context, res: Resources, lang: Lang, sentence: String, files: Map<String, File>, multi: Boolean): List<Segment>? {
        // more than one sentence: only a line that is (else "Camera in 300 m. Drive safe." would be one camera report)
        val hit = lang.patterns.firstOrNull { (!multi || it.multi) && it.regex.matches(sentence) } ?: return null
        val whole = ALIASES[hit.name] ?: hit.name
        if (hit.types.isEmpty()) return listOf(Segment(sentence, files[whole]))
        // in pieces, when the pack has any of this line's pieces
        val parts = partsOf(hit.name, hit.pieces)
        if (parts.any { files[it.first] != null }) {
            val values = hit.regex.matchEntire(sentence)?.groupValues?.drop(1) ?: return listOf(Segment(sentence, null))
            val out = mutableListOf<Segment>()
            var k = 0
            hit.pieces.forEachIndexed { idx, piece ->
                val clean = cleanPiece(piece)
                if (clean.any { it.isLetter() }) {
                    k++
                    out += Segment(clean, files["${hit.name}_$k"])
                }
                values.getOrNull(idx)?.let { out += valueSegments(it, lang, files) }
            }
            return out
        }
        if (whole == "traffic_say_in" || whole == "traffic_say_ahead") {
            // "Mobile camera in 600 m" without its pieces: the report's own file, whatever the distance.
            val what = hit.regex.find(sentence)?.groupValues?.getOrNull(1)?.trim()
            val kind = TRAFFIC_KINDS.firstOrNull { raw(res, context, it)?.equals(what, ignoreCase = true) == true }
            kind?.let { files[it] }?.let { return listOf(Segment(sentence, it)) }
        }
        return listOf(Segment(sentence, files[whole]))
    }

    /** A variable's text as recordings where the pack has the blocks for it, else said by the voice. */
    private fun valueSegments(value: String, lang: Lang, files: Map<String, File>): List<Segment> =
        valuePieces(value, lang.vocab, lang.dutch).flatMap { p: Piece ->
            when (p) {
                is Piece.Say -> listOf(Segment(p.text, null))
                is Piece.Clips -> {
                    val found = p.names.map { files[it] }
                    if (found.all { it != null }) found.mapIndexed { i, f -> Segment(if (i == 0) p.text else "", f, gapMs = 15L) }
                    else listOf(Segment(p.text, null))
                }
            }
        }

    /** What a variable is made of: blocks to play, or text for the voice. */
    internal sealed interface Piece {
        data class Clips(val names: List<String>, val text: String) : Piece
        data class Say(val text: String) : Piece
    }

    private val TIME = java.util.regex.Pattern.compile("(\\d{1,2}):(\\d{2})(\\s?([AaPp])\\.?[Mm]\\.?)?")
    private val NUMBER = java.util.regex.Pattern.compile("-?\\d+([.,]\\d+)?")

    /**
     * [value] cut into what blocks can say (times, numbers, the words in [vocab]) and what they
     * can't (left for the voice). Pure, for the tests.
     */
    internal fun valuePieces(value: String, vocab: List<Pair<String, String>>, dutch: Boolean): List<Piece> {
        val out = mutableListOf<Piece>()
        val free = StringBuilder()
        fun flush() {
            val t = free.toString().trim().trim(',', ';', ':')
            if (t.any { it.isLetterOrDigit() }) out += Piece.Say(t)
            free.clear()
        }
        val lower = value.lowercase()
        var i = 0
        fun boundaryBefore(at: Int) = at == 0 || !value[at - 1].isLetterOrDigit()
        fun boundaryAfter(at: Int) = at >= value.length || !value[at].isLetterOrDigit()
        while (i < value.length) {
            val c = value[i]
            if (c.isDigit() || (c == '-' && i + 1 < value.length && value[i + 1].isDigit() && boundaryBefore(i))) {
                val tm = TIME.matcher(value).region(i, value.length)
                if (c.isDigit() && tm.lookingAt()) {
                    flush()
                    val ampm = tm.group(4)?.lowercase()
                    out += Piece.Clips(timeClips(tm.group(1)!!.toInt(), tm.group(2)!!.toInt(), ampm, dutch), tm.group())
                    i = tm.end()
                    continue
                }
                val nm = NUMBER.matcher(value).region(i, value.length)
                if (nm.lookingAt() && boundaryBefore(i)) {
                    val clips = numeralClips(nm.group(), dutch)
                    flush()
                    out += if (clips != null) Piece.Clips(clips, nm.group()) else Piece.Say(nm.group())
                    i = nm.end()
                    continue
                }
            }
            if (boundaryBefore(i)) {
                val hit = vocab.firstOrNull { (tok, _) ->
                    lower.startsWith(tok, i) && (boundaryAfter(i + tok.length) || !tok.last().isLetterOrDigit())
                }
                if (hit != null) {
                    flush()
                    out += Piece.Clips(listOf(hit.second), value.substring(i, i + hit.first.length))
                    i += hit.first.length
                    continue
                }
            }
            if (c == ',') { flush(); i++; continue }
            free.append(c)
            i++
        }
        flush()
        return out
    }

    /** "617", "1,2", "-3" as number blocks; null when it is too big for them. */
    internal fun numeralClips(text: String, dutch: Boolean): List<String>? {
        val neg = text.startsWith("-")
        val body = text.removePrefix("-")
        val sep = body.indexOfFirst { it == '.' || it == ',' }
        val whole = (if (sep < 0) body else body.substring(0, sep)).toLongOrNull() ?: return null
        val head = numberClips(whole, dutch) ?: return null
        val tail = if (sep < 0) emptyList() else {
            val frac = body.substring(sep + 1)
            val zeros = frac.takeWhile { it == '0' }.length
            val rest = frac.drop(zeros)
            listOf("word_point") + List(zeros) { "num_0" } + (if (rest.isEmpty()) emptyList() else numberClips(rest.toLong(), dutch) ?: return null)
        }
        return (if (neg) listOf("word_minus") else emptyList()) + head + tail
    }

    /** [n] as number blocks: num_0..num_99, the hundreds, num_1000; up to 999 999. */
    internal fun numberClips(n: Long, dutch: Boolean): List<String>? = when {
        n < 0L -> null
        n < 100 -> listOf("num_$n")
        n < 1000 -> listOf("num_${n / 100 * 100}") + (if (n % 100 > 0) listOf("num_${n % 100}") else emptyList())
        n < 1_000_000 -> {
            val t = n / 1000
            val r = n % 1000
            // Dutch says "duizend", not "een duizend"; English "one thousand"
            val head = if (t == 1L && dutch) listOf("num_1000") else numberClips(t, dutch)?.plus("num_1000")
            val rest = if (r > 0) numberClips(r, dutch) else emptyList()
            if (head == null || rest == null) null else head + rest
        }
        else -> null
    }

    /** "14:05" as "veertien uur vijf"; "2:05 PM" as "two oh five p m". */
    internal fun timeClips(h: Int, m: Int, ampm: String?, dutch: Boolean): List<String> {
        val hour = numberClips(h.toLong(), dutch).orEmpty()
        return if (dutch) hour + "word_oclock" + (if (m > 0) numberClips(m.toLong(), dutch).orEmpty() else emptyList())
        else hour + when {
            m == 0 && ampm == null -> listOf("word_oclock")
            m == 0 -> emptyList()
            m < 10 -> listOf("num_0", "num_$m")
            else -> listOf("num_$m")
        } + when (ampm) { "a" -> listOf("word_am"); "p" -> listOf("word_pm"); else -> emptyList() }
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

    /** Every file name a pack may hold, with how long it may play (s). */
    private fun knownNames(context: Context): Map<String, Int> {
        val app = context.applicationContext
        val out = LinkedHashMap<String, Int>()
        CUES.forEach { out[it.name] = minOf(it.maxS, HARD_MAX_S) }
        // a line's pieces: in any language (a pack recorded in Dutch stays valid while Astra speaks English)
        val group = CUES.associate { it.name to it.maxS }
        for (name in CUES.map { it.name } + ALIASES.keys) {
            val maxS = group[ALIASES[name] ?: name] ?: continue
            val counts = listOf(Locale.ENGLISH, Locale.forLanguageTag("nl")).mapNotNull { loc ->
                raw(resourcesFor(app, loc), app, name)?.let { toPattern(name, it) }?.takeIf { it.types.isNotEmpty() }?.let { partsOf(name, it.pieces).size }
            }
            for (k in 1..(counts.maxOrNull() ?: 0).coerceAtMost(MAX_PARTS)) out["${name}_$k"] = minOf(maxS, HARD_MAX_S)
        }
        BLOCKS.forEach { out[it.name] = it.kind.maxS }
        return out
    }

    /**
     * Replaces the whole pack with the audio files in the .zip at [uri]. Files
     * not named after a line, a piece or a block, too big or too long are
     * skipped, with why. The old pack stays when the new one holds no usable file.
     */
    suspend fun import(context: Context, uri: Uri): ImportResult = withContext(Dispatchers.IO) {
        val app = context.applicationContext
        val staging = File(app.cacheDir, "voicepack-new").apply { deleteRecursively(); mkdirs() }
        val known = knownNames(app)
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
                    if (fileName.startsWith(".") || fileName.startsWith("_") || fileName.isBlank()) continue
                    val ext = fileName.substringAfterLast('.', "").lowercase()
                    val base = fileName.substringBeforeLast('.')
                    if (ext == "txt" || ext == "csv" || ext == "md") continue
                    val maxS = known[base]
                    when {
                        ext !in EXTENSIONS -> { skipped += fileName to "not an audio file (${EXTENSIONS.joinToString()})"; continue }
                        maxS == null -> { skipped += fileName to "no line, piece or block with this name (see the lists in the template)"; continue }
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
                    val limit = maxS!!
                    when {
                        ms <= 0L -> { target.delete(); skipped += fileName to "can't be played (damaged or unknown format)" }
                        ms > (limit * 1000L + 500L) -> { target.delete(); skipped += fileName to "%.1f s, longer than the %d s for this file".format(ms / 1000.0, limit) }
                        else -> {
                            // Two files for one name (.mp3 and .ogg): the last one wins.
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
        Log.i(TAG, "pack imported: ${imported.size} files, ${skipped.size} skipped")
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

    /** One file to record, for the template. */
    private class Rec(val folder: String, val file: String, val maxS: Int, val say: String, val line: String)

    /**
     * Writes the template .zip to [uri], in Astra's language: a folder per kind of
     * recording (the six groups of lines, then numbers, units and words, names),
     * in each `_INSPREKEN.txt` / `_RECORD.txt` with every file and exactly what
     * to say in it; at the top a README and the whole list as a .csv.
     */
    suspend fun exportTemplate(context: Context, uri: Uri) = withContext(Dispatchers.IO) {
        val app = context.applicationContext
        val here = AppLanguage.wrap(app).resources
        val dutch = here.configuration.locales[0].language == "nl"
        val imperial = Units.current.value.imperial
        val recs = mutableListOf<Rec>()
        fun shown(format: String): String {
            var i = 0
            return format.replace(PLACEHOLDER) { m ->
                i++
                if (m.value.last() == 'd') (if (dutch) "[getal]" else "[number]") else "[…]"
            }
        }
        for (cue in CUES) {
            val folder = if (dutch) cue.group.nl else cue.group.en
            val names = listOf(cue.name) + ALIASES.filterValues { it == cue.name }.keys.filter { imperial }
            for (name in names) {
                val format = raw(here, app, name) ?: continue
                val p = toPattern(name, format)
                val limit = minOf(cue.maxS, HARD_MAX_S)
                if (p == null || p.types.isEmpty()) {
                    if (name == cue.name) recs += Rec(folder, name, limit, format.trim(), "")
                    continue
                }
                partsOf(name, p.pieces).forEach { (file, text) -> recs += Rec(folder, file, limit, text, shown(format.trim())) }
            }
        }
        for (b in BLOCKS) {
            val wanted = when (b.only) {
                Only.ALL -> true
                Only.NL -> dutch
                Only.EN -> !dutch
                Only.METRIC -> !imperial
                Only.IMPERIAL -> imperial
            }
            if (!wanted) continue
            val say = if (b.res) raw(here, app, b.name) ?: continue else if (dutch) b.nl else b.en
            if (say.isBlank()) continue
            recs += Rec(if (dutch) b.kind.nl else b.kind.en, b.name, b.kind.maxS, say, "")
        }
        val folderTitles = Group.values().associate { (if (dutch) it.nl else it.en) to (if (dutch) it.nlTitle else it.title) } +
            BlockKind.values().associate { (if (dutch) it.nl else it.en) to (if (dutch) it.nlTitle else it.enTitle) }
        val listName = if (dutch) "_INSPREKEN.txt" else "_RECORD.txt"
        val byFolder = recs.groupBy { it.folder }
        val pad = (recs.maxOfOrNull { it.file.length } ?: 20) + 2

        fun folderText(folder: String, list: List<Rec>): String = buildString {
            val title = folderTitles[folder] ?: folder
            appendLine("$folder  -  $title")
            appendLine("=".repeat(60))
            appendLine(if (dutch) "${list.size} bestanden. Zet je opnames in deze map, met precies deze namen (+ .mp3 / .wav / ...)."
                else "${list.size} files. Put your recordings in this folder, named exactly like this (+ .mp3 / .wav / ...).")
            appendLine(if (dutch) "Maximaal ${list.first().maxS} seconden per bestand." else "At most ${list.first().maxS} seconds per file.")
            appendLine()
            val whole = list.filter { it.line.isEmpty() }
            val parts = list.filter { it.line.isNotEmpty() }
            if (whole.isNotEmpty()) {
                if (parts.isNotEmpty() || folder.startsWith("0") && folder < "07") {
                    appendLine(if (dutch) "HELE ZINNEN - spreek letterlijk in" else "WHOLE LINES - say them as written")
                    appendLine()
                }
                whole.forEach { appendLine("  ${it.file.padEnd(pad)}${it.say}") }
                appendLine()
            }
            if (parts.isNotEmpty()) {
                appendLine(if (dutch) "STUKJES VAN ZINNEN MET EEN GETAL OF NAAM - spreek alleen het stukje in"
                    else "PIECES OF LINES WITH A NUMBER OR NAME - say only the piece")
                appendLine(if (dutch) "Astra zet de stukjes en de getallen, eenheden en namen (mappen 07-09) achter elkaar."
                    else "Astra plays the pieces with the numbers, units and names (folders 07-09) in between.")
                appendLine()
                parts.groupBy { it.line }.forEach { (line, ps) ->
                    appendLine("  ${if (dutch) "zin" else "line"}: $line")
                    ps.forEach { appendLine("    ${it.file.padEnd(pad)}${it.say}") }
                    appendLine()
                }
            }
        }

        val counts = byFolder.mapValues { it.value.size }
        val readme = if (dutch) """
            Astra stempakket - alles in je eigen stem
            =========================================

            Zo werkt het
            1. Elke map hieronder heeft een lijst _INSPREKEN.txt: elke bestandsnaam en precies wat je zegt.
            2. Neem elk stukje op en bewaar het in die map onder die naam, met een van deze types:
               ${EXTENSIONS.joinToString(", ")}  (bv. traffic_police.mp3, num_600.wav).
            3. Zip de hele map (de mappen mogen blijven) en importeer:
               Astra Instellingen > Cameras & voice > Voice pack > Import .zip.
               Importeren vervangt het hele vorige pakket.

            Wat je allemaal kunt inspreken (${recs.size} bestanden)
${byFolder.keys.sorted().joinToString("\n") { "              ${it.padEnd(28)}${counts[it]} bestanden  - ${folderTitles[it]}" }}

            Zinnen met een getal of naam
            Astra plakt je opnames achter elkaar, net als een navigatiestem:
              "Mobiele flitser over 600 meter"
                = traffic_mobile_camera + traffic_say_in_1 ("over") + num_600 + unit_meter
              "Mobiele flitser over 1,2 kilometer"
                = traffic_mobile_camera + traffic_say_in_1 + num_1 + word_point ("komma") + num_2 + unit_kilometer
              "Je rijdt al 1 uur en 20 minuten. Tijd voor een pauze."
                = car_say_break_1 + num_1 + unit_hour + word_and + num_20 + unit_minutes + car_say_break_2
              "Deur open: Linksvoor"
                = alert_say_doors_1 + vehicle_door_front_left
            Getallen: num_0 t/m num_99 (elk als één woord: "zevenentwintig"), de honderdtallen num_100 t/m num_900
            ("honderd", "tweehonderd" ...) en num_1000 ("duizend"). Daarmee zegt Astra elk getal tot 999.999:
            617 = num_600 + num_17, 2500 = num_2 + num_1000 + num_500, 12,4 = num_12 + word_point + num_4.
            Tijden: 14:05 = num_14 + word_oclock ("uur") + num_5.

            Regels
            - Elk bestand hooguit zo lang als in de lijst staat (stukjes en getallen 3 s, namen 4 s, zinnen 4-10 s),
              nooit langer dan $HARD_MAX_S s, en hooguit 3 MB. Het hele pakket hooguit 80 MB.
            - Wat je niet inspreekt, zegt de computerstem: een pakket mag ook maar één bestand zijn.
              Mist er in een zin één getal of eenheid, dan zegt de computerstem alleen dat getal.
            - Namen van mensen, plaatsen, afspraken en telefoons kun je niet inspreken; die zegt de
              computerstem tussen jouw opnames door (bv. "Oproep van" [computerstem: Jan]).
            - Liever een zin helemaal zonder getal? Neem hem dan op onder de naam van de zin zelf, zonder _1
              (bv. widgets_cam_say_limit.mp3 = "Flitspaal voor je"). Die wordt alleen gebruikt als je geen
              stukjes (_1, _2 ...) van die zin hebt ingesproken; het getal wordt dan niet gezegd.
            - Het pakket hoort bij de taal van Astra (nu Nederlands): de stukjes volgen de Nederlandse zinnen.
            - Tip: knip de stilte aan begin en eind weg (zeker bij getallen en eenheden, die komen direct
              achter elkaar), maak alles even hard, mono 44,1 kHz is genoeg.

            opnamelijst.csv: alles in één lijst (map, bestand, max seconden, wat je zegt, de hele zin).
        """.trimIndent() else """
            Astra voice pack - everything in your own voice
            ===============================================

            How it works
            1. Every folder below has a list _RECORD.txt: each file name and exactly what to say.
            2. Record each piece and save it in that folder under that name, as one of these types:
               ${EXTENSIONS.joinToString(", ")}  (e.g. traffic_police.mp3, num_600.wav).
            3. Zip the whole folder (the folders may stay) and import it:
               Astra Settings > Cameras & voice > Voice pack > Import .zip.
               Importing replaces the whole previous pack.

            Everything you can record (${recs.size} files)
${byFolder.keys.sorted().joinToString("\n") { "              ${it.padEnd(28)}${counts[it]} files  - ${folderTitles[it]}" }}

            Lines with a number or a name
            Astra plays your recordings one after the other, like a navigation voice:
              "Mobile camera in 600 m"  = traffic_mobile_camera + traffic_say_in_1 ("in") + num_600 + unit_meter
              "Door open: Front left"   = alert_say_doors_1 + vehicle_door_front_left
            Numbers: num_0 to num_99 (each as one word), the hundreds num_100 to num_900 ("one hundred" ...) and
            num_1000 ("thousand"): every number up to 999,999. 617 = num_600 + num_17, 12.4 = num_12 + word_point + num_4.

            Rules
            - Each file at most as long as its list says, never over $HARD_MAX_S s, at most 3 MB; the pack at most 80 MB.
            - What you don't record is said by the computer voice; a pack can be a single file.
            - Names of people, places, appointments and phones can't be recorded: the computer voice says them
              between your recordings.
            - Rather a line without its number? Record it under the line's own name without _1; it is used only
              when you recorded none of its pieces, and the number is then not said.
            - The pack follows Astra's language: the pieces are cut from its sentences.
            - Tip: trim the silence at both ends (numbers and units follow each other directly), even out the
              volume, mono 44.1 kHz is plenty.

            recordings.csv: everything in one list (folder, file, max seconds, what to say, the whole line).
        """.trimIndent()
        fun csv(s: String) = "\"" + s.replace("\"", "\"\"") + "\""
        val table = StringBuilder(if (dutch) "map;bestand;max_seconden;inspreken;hele_zin\r\n" else "folder;file;max_seconds;say;whole_line\r\n")
        recs.forEach { table.append(listOf(it.folder, it.file, it.maxS.toString(), csv(it.say), csv(it.line)).joinToString(";")).append("\r\n") }

        app.contentResolver.openOutputStream(uri, "w")?.use { out ->
            ZipOutputStream(out).use { zip ->
                fun put(path: String, text: String, bom: Boolean = false) {
                    zip.putNextEntry(ZipEntry(path))
                    if (bom) zip.write(byteArrayOf(0xEF.toByte(), 0xBB.toByte(), 0xBF.toByte()))
                    zip.write(text.replace("\r\n", "\n").replace("\n", "\r\n").toByteArray())
                    zip.closeEntry()
                }
                val root = if (dutch) "Astra_stempakket/" else "Astra_voicepack/"
                put(root + (if (dutch) "LEESMIJ.txt" else "README.txt"), readme, bom = true)
                // With a BOM, so Excel opens the accents right.
                put(root + (if (dutch) "opnamelijst.csv" else "recordings.csv"), table.toString(), bom = true)
                byFolder.keys.sorted().forEach { folder -> put("$root$folder/$listName", folderText(folder, byFolder.getValue(folder)), bom = true) }
            }
        } ?: error("could not write the template")
    }
}

/** 0..99, the hundreds and 1000 in Dutch words, as they are recorded ("zevenentwintig", "tweehonderd"). */
internal fun dutchNumber(n: Int): String {
    val small = listOf("nul", "één", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf",
        "dertien", "veertien", "vijftien", "zestien", "zeventien", "achttien", "negentien")
    val tens = listOf("", "", "twintig", "dertig", "veertig", "vijftig", "zestig", "zeventig", "tachtig", "negentig")
    return when {
        n < 20 -> small[n]
        n < 100 -> {
            val u = n % 10
            if (u == 0) tens[n / 10] else {
                val unit = if (u == 1) "een" else small[u]
                unit + (if (unit.endsWith("e")) "ën" else "en") + tens[n / 10]
            }
        }
        n == 100 -> "honderd"
        n < 1000 && n % 100 == 0 -> (if (n / 100 == 1) "" else small[n / 100]) + "honderd"
        n == 1000 -> "duizend"
        else -> n.toString()
    }
}

/** The same in English ("twenty-seven", "two hundred", "thousand"). */
internal fun englishNumber(n: Int): String {
    val small = listOf("zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven",
        "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen")
    val tens = listOf("", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety")
    return when {
        n < 20 -> small[n]
        n < 100 -> tens[n / 10] + (if (n % 10 > 0) "-" + small[n % 10] else "")
        n < 1000 && n % 100 == 0 -> small[n / 100] + " hundred"
        n == 1000 -> "thousand"
        else -> n.toString()
    }
}
