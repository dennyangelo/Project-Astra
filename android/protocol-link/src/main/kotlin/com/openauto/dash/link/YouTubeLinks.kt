package com.openauto.dash.link

import java.net.URI
import java.net.URLDecoder

data class ParsedYouTubeLink(
    val videoId: String,
    val url: String,
    val isYtMusic: Boolean,
    val startMs: Long = 0L
)

/**
 * Extracts a canonical YouTube / YouTube Music watch URL and start timestamp
 * from shared URLs (`youtu.be/...`, `youtube.com/watch?v=...`, `youtube.com/shorts/...`,
 * `music.youtube.com/watch?v=...`) or raw video IDs.
 */
object YouTubeLinks {
    private val URL_IN_TEXT = Regex("https?://\\S+", RegexOption.IGNORE_CASE)
    private val VIDEO_ID = Regex("[A-Za-z0-9_-]{11}")
    private val HMS = Regex("(?:(\\d+)h)?(?:(\\d+)m)?(?:(\\d+)s?)?", RegexOption.IGNORE_CASE)

    fun parse(text: String): ParsedYouTubeLink? {
        val raw = text.trim()
        if (raw.isEmpty()) return null
        val candidate = URL_IN_TEXT.find(raw)?.value?.trimEnd('.', ',', ';', ')', ']') ?: raw
        if (!candidate.startsWith("http://", ignoreCase = true) && !candidate.startsWith("https://", ignoreCase = true)) {
            return null
        }
        val uri = runCatching { URI(candidate) }.getOrNull() ?: return null
        val host = uri.host?.lowercase().orEmpty()
        val isYtMusic = host == "music.youtube.com"
        val isYoutube = isYtMusic || host == "youtu.be" || host == "youtube.com" || host.endsWith(".youtube.com") || host == "youtube-nocookie.com"
        if (!isYoutube) return null

        val params = uri.rawQuery.orEmpty().split('&').mapNotNull { part ->
            val eq = part.indexOf('=')
            if (eq <= 0) null
            else part.substring(0, eq) to runCatching { URLDecoder.decode(part.substring(eq + 1), "UTF-8") }.getOrDefault("")
        }.toMap()

        val pathSegments = uri.path.orEmpty().trim('/').split('/').filter { it.isNotEmpty() }
        val videoId = when {
            host == "youtu.be" -> pathSegments.firstOrNull()
            params["v"] != null -> params["v"]
            pathSegments.firstOrNull() in setOf("shorts", "live", "embed", "v") -> pathSegments.getOrNull(1)
            else -> null
        }?.takeIf { VIDEO_ID.matches(it) } ?: return null

        val startMs = parseTimestampMs(params["t"] ?: params["start"])
        val canonical = if (isYtMusic) {
            "https://music.youtube.com/watch?v=$videoId"
        } else {
            "https://www.youtube.com/watch?v=$videoId"
        }
        return ParsedYouTubeLink(videoId = videoId, url = canonical, isYtMusic = isYtMusic, startMs = startMs)
    }

    internal fun parseTimestampMs(raw: String?): Long {
        val t = raw?.trim().orEmpty()
        if (t.isEmpty()) return 0L
        t.toLongOrNull()?.let { return (it * 1_000L).coerceAtLeast(0L) }
        val match = HMS.matchEntire(t) ?: return 0L
        val h = match.groupValues[1].toLongOrNull() ?: 0L
        val m = match.groupValues[2].toLongOrNull() ?: 0L
        val s = match.groupValues[3].toLongOrNull() ?: 0L
        val total = h * 3600L + m * 60L + s
        return (total * 1_000L).coerceAtLeast(0L)
    }
}
