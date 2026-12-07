package com.openauto.dash

import android.annotation.SuppressLint
import android.graphics.Color as AColor
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import com.openauto.dash.link.YouTubeLinks
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

/**
 * The album cover plays the track's video, where there is one (YouTube, YouTube Music): muted
 * (the sound is the player's own), in step with the player, over the cover it fades in on.
 *
 * YouTube's own embedded player chooses its stream by the size it is shown at: a small cover gets a
 * small stream (144p/240p), the full-screen one a sharp one. Below [MIN_DP] there is no video at all,
 * the cover is too small to see it and it would only cost.
 */
internal object AlbumVideo {
    /** Smaller than this (either side) stays a still cover. */
    const val MIN_DP = 72
    private val ID = Regex("[A-Za-z0-9_-]{11}")

    /** The video the phone cast last: (title, id). Set by [CarSyncConfig] for each cast. */
    private val _cast = MutableStateFlow<Pair<String, String>?>(null)
    val cast: StateFlow<Pair<String, String>?> = _cast

    fun castOpened(title: String, url: String) {
        val id = YouTubeLinks.parse(url)?.videoId ?: return
        _cast.value = title.trim() to id
    }

    /** The video for what [media] shows, or null: the player's own media id, the cast, or what the phone said. */
    fun videoIdFor(media: MediaState): String? {
        if (!media.hasMedia || media.title.isBlank()) return null
        val own = media.mediaId.trim()
        if (media.packageName in YOUTUBE_APPS && ID.matches(own)) return own
        _cast.value?.let { (t, id) -> if (sameTitle(t, media.title)) return id }
        HeadUnitMedia.phone?.let { p -> if (p.videoId.isNotBlank() && sameTitle(p.title, media.title)) return p.videoId }
        return null
    }

    private val YOUTUBE_APPS = setOf(MediaChoice.YOUTUBE, MediaChoice.YT_MUSIC)

    private fun sameTitle(a: String, b: String): Boolean {
        val x = a.trim().lowercase()
        val y = b.trim().lowercase()
        return x.isNotEmpty() && (x == y || x.startsWith(y) || y.startsWith(x))
    }

    /** The page: YouTube's IFrame player, muted, no controls, filling the view; it tells Kotlin when it really plays. */
    fun page(id: String, startSec: Long): String = """
        <!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
        <style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#p{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}</style></head>
        <body><div id="p"></div>
        <script src="https://www.youtube.com/iframe_api"></script>
        <script>
          var player, ready = false;
          // the video covers the cover, cropped (a square cover, a 16:9 video): no black bars
          function fit() {
            var W = innerWidth, H = innerHeight, w = Math.max(W, H * 16 / 9), h = w * 9 / 16;
            if (h < H) { h = H; w = h * 16 / 9; }
            var f = document.getElementById('p');
            f.style.width = w + 'px'; f.style.height = h + 'px'; f.style.left = ((W - w) / 2) + 'px'; f.style.top = ((H - h) / 2) + 'px';
          }
          addEventListener('resize', fit);
          function onYouTubeIframeAPIReady() {
            player = new YT.Player('p', { videoId: '$id', width: '100%', height: '100%',
              playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, start: $startSec, rel: 0, iv_load_policy: 3, disablekb: 1, fs: 0, modestbranding: 1, loop: 1, playlist: '$id' },
              events: {
                onReady: function (e) { ready = true; fit(); e.target.mute(); e.target.playVideo(); },
                onStateChange: function (e) { Astra.state(e.data); },
                onError: function (e) { Astra.failed(e.data); }
              } });
          }
          function sync(sec, playing) {
            if (!ready) return;
            var cur = player.getCurrentTime();
            if (Math.abs(cur - sec) > 2.5) player.seekTo(sec, true);
            if (playing && player.getPlayerState() !== 1) player.playVideo();
            if (!playing && player.getPlayerState() === 1) player.pauseVideo();
          }
        </script></body></html>
    """.trimIndent()
}

/**
 * The track's video over its cover, when there is one; nothing (the cover shows) otherwise.
 * Put it over the cover [Image], same size and clip.
 */
@SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
@Composable
internal fun AlbumVideoLayer(media: MediaState, modifier: Modifier = Modifier) {
    val id = remember(media.title, media.mediaId, media.packageName) { AlbumVideo.videoIdFor(media) } ?: return
    BoxWithConstraints(modifier) {
        if (maxWidth < AlbumVideo.MIN_DP.dp || maxHeight < AlbumVideo.MIN_DP.dp) return@BoxWithConstraints
        val context = LocalContext.current
        val controller = remember { CarMediaController.shared(context) }
        var showing by remember(id) { mutableStateOf(false) }
        var failed by remember(id) { mutableStateOf(false) }
        val alpha by animateFloatAsState(if (showing && !failed) 1f else 0f, tween(600), label = "albumVideo")
        val web = remember(id) {
            WebView(context).apply {
                setBackgroundColor(AColor.BLACK)
                isVerticalScrollBarEnabled = false
                isHorizontalScrollBarEnabled = false
                importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
                settings.javaScriptEnabled = true
                settings.mediaPlaybackRequiresUserGesture = false
                settings.domStorageEnabled = true
                webChromeClient = WebChromeClient()
                webViewClient = WebViewClient()
                addJavascriptInterface(object {
                    @JavascriptInterface fun state(s: Int) { post { showing = s == 1 || (showing && s != 0 && s != -1) } }
                    @JavascriptInterface fun failed(@Suppress("UNUSED_PARAMETER") code: Int) { post { failed = true } }
                }, "Astra")
                // a base address of our own: YouTube's embed refuses a page without a referrer
                val startSec = (controller.positionMsFor(media.packageName) / 1000L).coerceAtLeast(0L)
                loadDataWithBaseURL("https://astra.local/", AlbumVideo.page(id, startSec), "text/html", "utf-8", null)
            }
        }
        DisposableEffect(web) {
            onDispose { runCatching { web.stopLoading(); web.loadUrl("about:blank"); web.destroy() } }
        }
        // in step with the player: its position and whether it plays
        LaunchedEffect(web) {
            while (true) {
                delay(2_000L)
                val st = controller.mediaState.value
                val sec = controller.positionMsFor(st.packageName) / 1000.0
                web.evaluateJavascript("sync($sec, ${st.isPlaying})", null)
            }
        }
        if (!failed) AndroidView(factory = { web }, modifier = Modifier.fillMaxSize().alpha(alpha))
    }
}
