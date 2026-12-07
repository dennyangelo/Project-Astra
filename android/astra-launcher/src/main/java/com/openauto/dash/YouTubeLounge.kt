package com.openauto.dash

import org.json.JSONArray
import org.json.JSONObject
import java.net.URLDecoder
import java.net.URLEncoder

/**
 * The pieces of YouTube's "watch on TV" protocol that are only text: what a phone's YouTube or
 * YouTube Music app finds on the network (DIAL), and what the lounge server and this screen say to
 * each other (a BrowserChannel: chunks of JSON arrays, each message an [index, [command, args]]).
 * No network here; [YouTubeCast] does that. Kept apart so it can be tested on its own.
 */
internal object YouTubeLounge {
    const val DIAL_ST = "urn:dial-multiscreen-org:service:dial:1"
    const val LOUNGE = "https://www.youtube.com/api/lounge"
    /** The app name the lounge server knows this kind of screen by. */
    const val APP = "lb-v4"

    /** One message from the lounge: its running index, the command, its arguments (all strings). */
    data class Message(val index: Int, val command: String, val args: Map<String, String>, val raw: JSONArray)

    /**
     * The messages in [text], a piece of the lounge's stream: "<length>\n[[...],[...]]" chunks, one
     * after another. The length is not trusted (characters or bytes, depending on who counts): each
     * chunk runs to its outermost closing bracket. Returns the messages and what is left over (a
     * chunk not complete yet, to be put before the next piece).
     */
    fun parseChunks(text: String): Pair<List<Message>, String> {
        val out = mutableListOf<Message>()
        var i = 0
        while (true) {
            // the length line
            while (i < text.length && text[i].isWhitespace()) i++
            if (i >= text.length) return out to ""
            val nl = text.indexOf('\n', i)
            if (nl < 0) return out to text.substring(i)
            val head = text.substring(i, nl).trim()
            if (head.isEmpty() || !head.all { it.isDigit() }) {
                // not where a chunk starts: skip the line (a stray byte of an earlier one)
                i = nl + 1
                continue
            }
            val start = text.indexOf('[', nl)
            if (start < 0) return out to text.substring(i)
            val end = closingBracket(text, start)
            if (end < 0) return out to text.substring(i)
            runCatching { JSONArray(text.substring(start, end + 1)) }.getOrNull()?.let { out += messages(it) }
            i = end + 1
        }
    }

    /** Where the bracket opened at [start] closes (strings and their escapes skipped), or -1. */
    internal fun closingBracket(s: String, start: Int): Int {
        var depth = 0
        var inStr = false
        var i = start
        while (i < s.length) {
            val c = s[i]
            if (inStr) {
                if (c == '\\') i++ else if (c == '"') inStr = false
            } else when (c) {
                '"' -> inStr = true
                '[', '{' -> depth++
                ']', '}' -> { depth--; if (depth == 0) return i }
            }
            i++
        }
        return -1
    }

    /** [[index, [command, args?]], ...] into messages. */
    fun messages(chunk: JSONArray): List<Message> {
        val out = mutableListOf<Message>()
        for (k in 0 until chunk.length()) {
            val m = chunk.optJSONArray(k) ?: continue
            val index = m.optInt(0, -1)
            val body = m.optJSONArray(1) ?: continue
            val cmd = body.optString(0)
            val args = mutableMapOf<String, String>()
            body.optJSONObject(1)?.let { o -> o.keys().forEach { key -> args[key] = o.opt(key)?.toString().orEmpty() } }
            out += Message(index, cmd, args, body)
        }
        return out
    }

    /** The session ids in the first answer: ["c", SID, ...] and ["S", gsessionid]. */
    fun sessionIds(msgs: List<Message>): Pair<String?, String?> {
        val sid = msgs.firstOrNull { it.command == "c" }?.raw?.optString(1)?.takeIf { it.isNotEmpty() }
        val gs = msgs.firstOrNull { it.command == "S" }?.raw?.optString(1)?.takeIf { it.isNotEmpty() }
        return sid to gs
    }

    /** What the phone asked to play (setPlaylist / setVideo): the list, where in it, from when. */
    data class Play(val videoId: String, val videoIds: List<String>, val index: Int, val startSec: Double, val listId: String)

    fun play(m: Message): Play? {
        if (m.command != "setPlaylist" && m.command != "setVideo" && m.command != "updatePlaylist") return null
        val id = m.args["videoId"].orEmpty()
        val ids = m.args["videoIds"].orEmpty().split(',').map { it.trim() }.filter { it.isNotEmpty() }
        if (id.isEmpty() && ids.isEmpty()) return null
        val list = ids.ifEmpty { listOf(id) }
        val index = m.args["currentIndex"]?.toIntOrNull()?.takeIf { it in list.indices } ?: list.indexOf(id).coerceAtLeast(0)
        return Play(id.ifEmpty { list[index] }, list, index, m.args["currentTime"]?.toDoubleOrNull() ?: 0.0, m.args["listId"].orEmpty())
    }

    /** Whether the phone that joined is YouTube Music (its own player here, not YouTube's). */
    fun isMusicRemote(args: Map<String, String>): Boolean {
        val app = (args["app"].orEmpty() + " " + args["clientName"].orEmpty() + " " + args["name"].orEmpty()).lowercase()
        return "music" in app || "ytm" in app
    }

    /** States as the lounge counts them. */
    const val STATE_IDLE = -1
    const val STATE_STOPPED = 0
    const val STATE_PLAYING = 1
    const val STATE_PAUSED = 2
    const val STATE_LOADING = 3

    /**
     * Messages to the lounge as the form it takes: count, ofs (the running number of the first one)
     * and each as req<i>__sc=<command> with req<i>_<key>=<value>.
     */
    fun form(ofs: Int, msgs: List<Pair<String, Map<String, String>>>): String {
        val parts = mutableListOf("count=${msgs.size}", "ofs=$ofs")
        msgs.forEachIndexed { i, (cmd, args) ->
            parts += "req${i}__sc=${enc(cmd)}"
            args.forEach { (k, v) -> parts += "req${i}_${enc(k)}=${enc(v)}" }
        }
        return parts.joinToString("&")
    }

    fun nowPlaying(videoId: String, listId: String, index: Int, sec: Double, durationSec: Double, state: Int): Map<String, String> =
        if (videoId.isEmpty()) emptyMap() else mapOf(
            "videoId" to videoId, "listId" to listId, "currentIndex" to index.toString(),
            "currentTime" to secs(sec), "duration" to secs(durationSec), "loadedTime" to secs(sec),
            "seekableStartTime" to "0", "seekableEndTime" to secs(durationSec), "state" to state.toString(), "cpn" to "astra",
        )

    fun stateChange(sec: Double, durationSec: Double, state: Int): Map<String, String> = mapOf(
        "currentTime" to secs(sec), "duration" to secs(durationSec), "loadedTime" to secs(sec),
        "seekableStartTime" to "0", "seekableEndTime" to secs(durationSec), "state" to state.toString(), "cpn" to "astra",
    )

    private fun secs(s: Double) = String.format(java.util.Locale.US, "%.3f", s.coerceAtLeast(0.0))

    /** A form body ("a=1&b=two") into its fields. */
    fun parseForm(body: String): Map<String, String> = body.split('&').mapNotNull { kv ->
        val eq = kv.indexOf('=')
        if (eq <= 0) null else dec(kv.substring(0, eq)) to dec(kv.substring(eq + 1))
    }.toMap()

    // --- DIAL: how the phone finds this screen --------------------------------------------------

    /** An SSDP search the phone sends that this screen answers (DIAL, or everything). */
    fun answersSearch(packet: String): Boolean {
        if (!packet.startsWith("M-SEARCH", ignoreCase = true)) return false
        val st = packet.lineSequence().firstOrNull { it.startsWith("ST:", ignoreCase = true) }?.substringAfter(':')?.trim() ?: return false
        return st.equals(DIAL_ST, ignoreCase = true) || st.equals("ssdp:all", ignoreCase = true)
    }

    fun ssdpReply(location: String, uuid: String): String =
        "HTTP/1.1 200 OK\r\n" +
            "CACHE-CONTROL: max-age=1800\r\n" +
            "EXT:\r\n" +
            "LOCATION: $location\r\n" +
            "SERVER: Android UPnP/1.1 Astra/1.0\r\n" +
            "ST: $DIAL_ST\r\n" +
            "USN: uuid:$uuid::$DIAL_ST\r\n" +
            "BOOTID.UPNP.ORG: 1\r\n" +
            "CONFIGID.UPNP.ORG: 1\r\n\r\n"

    fun deviceDescription(name: String, uuid: String): String = """
        <?xml version="1.0" encoding="utf-8"?>
        <root xmlns="urn:schemas-upnp-org:device-1-0">
          <specVersion><major>1</major><minor>0</minor></specVersion>
          <device>
            <deviceType>urn:dial-multiscreen-org:device:dial:1</deviceType>
            <friendlyName>${xml(name)}</friendlyName>
            <manufacturer>Astra</manufacturer>
            <modelName>Astra Head Unit</modelName>
            <UDN>uuid:$uuid</UDN>
            <serviceList><service>
              <serviceType>urn:dial-multiscreen-org:service:dial:1</serviceType>
              <serviceId>urn:dial-multiscreen-org:serviceId:dial</serviceId>
              <controlURL>/ssdp/notfound</controlURL><eventSubURL>/ssdp/notfound</eventSubURL><SCPDURL>/ssdp/notfound</SCPDURL>
            </service></serviceList>
          </device>
        </root>
    """.trimIndent()

    fun appStatus(running: Boolean, screenId: String, deviceId: String, loungeToken: String): String = """
        <?xml version="1.0" encoding="UTF-8"?>
        <service xmlns="urn:dial-multiscreen-org:schemas:dial" dialVer="2.1">
          <name>YouTube</name>
          <options allowStop="true"/>
          <state>${if (running) "running" else "stopped"}</state>
          ${if (running) "<link rel=\"run\" href=\"run\"/>" else ""}
          <additionalData>
            <screenId>${xml(screenId)}</screenId>
            <theme>cl</theme>
            <deviceId>${xml(deviceId)}</deviceId>
            <loungeToken>${xml(loungeToken)}</loungeToken>
            <loungeTokenRefreshIntervalMs>1209600000</loungeTokenRefreshIntervalMs>
          </additionalData>
        </service>
    """.trimIndent()

    /** The lounge's batch answer: this screen's lounge token, or null. */
    fun loungeToken(json: String, screenId: String): String? = runCatching {
        val screens = JSONObject(json).getJSONArray("screens")
        (0 until screens.length()).map { screens.getJSONObject(it) }
            .firstOrNull { it.optString("screenId") == screenId }?.optString("loungeToken")?.takeIf { it.isNotEmpty() }
    }.getOrNull()

    /** A TV code as people type it: 1234 5678 9012. */
    fun prettyCode(code: String): String = code.filter { it.isDigit() }.chunked(3).joinToString(" ")

    private fun xml(s: String) = s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;")
    fun enc(s: String): String = URLEncoder.encode(s, "UTF-8")
    private fun dec(s: String): String = runCatching { URLDecoder.decode(s, "UTF-8") }.getOrDefault(s)
}
