package com.openauto.dash

import android.content.Context
import android.util.Log
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Astra Drive's map, also without internet: every style, tile, font and icon the page asks the
 * map server for goes through here and is kept on disk (up to [MAX_BYTES], oldest out first).
 *
 * - Tiles: from disk first. The server puts its weekly build in the tile URL (`/planet/20251203_…/14/8410/5385.pbf`);
 *   the key here is only `z/x/y`, so a new map week does not throw the whole cache away. Older
 *   than [TILE_FRESH_MS] they are asked again when there is a connection, and kept when there is none.
 * - The style and its tile list: from the network first (short timeout), from disk when that fails.
 * - Nothing on disk and no network: a quick empty answer, so the map draws what it has instead of waiting.
 *
 * The page also asks for the tiles along a new route and around the car ahead of time
 * (drive.ts prefetchTiles): they come through here, so the road is there before the car is.
 */
internal object DriveTileCache {
    private const val TAG = "DriveTileCache"
    private val HOSTS = setOf("tiles.openfreemap.org")
    private const val MAX_BYTES = 600L * 1024 * 1024
    private const val TILE_FRESH_MS = 30L * 24 * 3600 * 1000
    private const val CONNECT_MS = 4_000
    private const val READ_MS = 8_000
    private val TILE = Regex("""/planet/[^/]+/(\d+)/(\d+)/(\d+)\.pbf$""")

    @Volatile private var dir: File? = null
    @Volatile private var trimmedAt = 0L

    fun intercept(context: Context, request: WebResourceRequest): WebResourceResponse? {
        if (request.method != "GET") return null
        val url = request.url ?: return null
        if (url.host !in HOSTS) return null
        val full = url.toString()
        val tile = TILE.find(url.path ?: "")
        val key = if (tile != null) "tile_${tile.groupValues[1]}_${tile.groupValues[2]}_${tile.groupValues[3]}" else "res_" + sha1(full)
        val file = File(cacheDir(context), key)
        val type = mime(full)

        if (tile != null && file.isFile && System.currentTimeMillis() - file.lastModified() < TILE_FRESH_MS) {
            return answer(file.readBytes(), type)
        }
        val fetched = runCatching { download(full) }.getOrNull()
        if (fetched != null) {
            if (fetched.first == 200) {
                runCatching {
                    val tmp = File(file.path + ".tmp")
                    tmp.writeBytes(fetched.second)
                    tmp.renameTo(file)
                }
                trimSometimes(context)
                return answer(fetched.second, type)
            }
            if (fetched.first == 404 || fetched.first == 204) return empty(fetched.first)
        }
        // no network (or the server failed): what we have, however old
        if (file.isFile) return answer(file.readBytes(), type)
        return empty(404)
    }

    private fun download(url: String): Pair<Int, ByteArray> {
        val c = URL(url).openConnection() as HttpURLConnection
        c.connectTimeout = CONNECT_MS
        c.readTimeout = READ_MS
        c.setRequestProperty("User-Agent", "AstraDrive")
        return try {
            val code = c.responseCode
            code to (if (code == 200) c.inputStream.use { it.readBytes() } else ByteArray(0))
        } finally {
            c.disconnect()
        }
    }

    private fun answer(bytes: ByteArray, type: String): WebResourceResponse =
        WebResourceResponse(type, null, 200, "OK", CORS, ByteArrayInputStream(bytes))

    private fun empty(code: Int): WebResourceResponse =
        WebResourceResponse("application/octet-stream", null, code, if (code == 204) "No Content" else "Not Found", CORS, ByteArrayInputStream(ByteArray(0)))

    /** The page is file:// and the server is https: the answer says the page may read it. */
    private val CORS = mapOf("Access-Control-Allow-Origin" to "*", "Cache-Control" to "no-store")

    private fun mime(url: String): String = when {
        url.endsWith(".pbf") -> "application/x-protobuf"
        url.endsWith(".png") -> "image/png"
        else -> "application/json"
    }

    private fun cacheDir(context: Context): File =
        dir ?: File(context.applicationContext.noBackupFilesDir, "drive_tiles").also { it.mkdirs(); dir = it }

    /** At most every few minutes: when over [MAX_BYTES], the least recently written files go. */
    private fun trimSometimes(context: Context) {
        val now = System.currentTimeMillis()
        if (now - trimmedAt < 5 * 60_000) return
        trimmedAt = now
        runCatching {
            val files = cacheDir(context).listFiles()?.filter { it.isFile } ?: return
            var total = files.sumOf { it.length() }
            if (total <= MAX_BYTES) return
            for (f in files.sortedBy { it.lastModified() }) {
                if (total <= MAX_BYTES * 8 / 10) break
                total -= f.length()
                f.delete()
            }
            Log.i(TAG, "trimmed to ${total / 1_048_576} MB")
        }
    }

    private fun sha1(s: String): String =
        MessageDigest.getInstance("SHA-1").digest(s.toByteArray()).joinToString("") { "%02x".format(it) }
}
