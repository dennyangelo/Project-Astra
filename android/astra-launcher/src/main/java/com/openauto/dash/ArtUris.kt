package com.openauto.dash

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.util.LruCache
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Album covers that a media session only names by URI (content://, https://, file://).
 * Loaded off the main thread, at most [MAX_PX] on a side, and kept for the last few tracks;
 * a URI that failed is not asked again for a minute.
 */
internal object ArtUris {
    private const val MAX_PX = 512
    private val cache = LruCache<String, Bitmap>(12)
    private val failedAt = HashMap<String, Long>()
    private val loading = HashSet<String>()
    private val pool = Executors.newSingleThreadExecutor { Thread(it, "art-uris").apply { isDaemon = true } }

    /** The cover now when it is loaded; else null, and [onLoaded] runs once it is. */
    @Synchronized
    fun get(context: Context, uri: String, onLoaded: () -> Unit): Bitmap? {
        cache.get(uri)?.let { return it }
        val failed = failedAt[uri]
        if (failed != null && System.currentTimeMillis() - failed < 60_000) return null
        if (!loading.add(uri)) return null
        val app = context.applicationContext
        pool.execute {
            val bmp = runCatching { load(app, uri) }.getOrNull()
            synchronized(this) {
                loading.remove(uri)
                if (bmp != null) cache.put(uri, bmp) else failedAt[uri] = System.currentTimeMillis()
            }
            if (bmp != null) onLoaded()
        }
        return null
    }

    private fun load(context: Context, uri: String): Bitmap? {
        val bytes: ByteArray = when {
            uri.startsWith("http://") || uri.startsWith("https://") -> {
                val c = URL(uri).openConnection() as HttpURLConnection
                c.connectTimeout = 5_000; c.readTimeout = 8_000
                try { if (c.responseCode == 200) c.inputStream.use { it.readBytes() } else return null } finally { c.disconnect() }
            }
            else -> context.contentResolver.openInputStream(Uri.parse(uri))?.use { it.readBytes() } ?: return null
        }
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, bounds)
        var sample = 1
        while (bounds.outWidth / (sample * 2) >= MAX_PX && bounds.outHeight / (sample * 2) >= MAX_PX) sample *= 2
        return BitmapFactory.decodeByteArray(bytes, 0, bytes.size, BitmapFactory.Options().apply { inSampleSize = sample })
    }
}
