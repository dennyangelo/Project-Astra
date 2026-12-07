package com.openauto.dash

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.SurfaceTexture
import android.net.Uri
import android.os.Build
import android.os.SystemClock
import android.util.Log
import android.view.MotionEvent
import android.view.Surface
import android.view.TextureView
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSize
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.Map
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.SkipNext
import androidx.compose.material.icons.filled.SkipPrevious
import androidx.compose.material.icons.filled.ZoomIn
import androidx.compose.material.icons.filled.ZoomOut
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Vehicle
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import org.maplibre.android.MapLibre
import org.maplibre.android.camera.CameraUpdateFactory
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.location.LocationComponentActivationOptions
import org.maplibre.android.location.LocationComponentOptions
import org.maplibre.android.location.modes.CameraMode
import org.maplibre.android.location.modes.RenderMode
import org.maplibre.android.maps.MapLibreMap
import org.maplibre.android.maps.MapLibreMapOptions
import org.maplibre.android.maps.MapView
import org.maplibre.android.maps.Style
import org.maplibre.navigation.android.navigation.ui.v5.route.NavigationMapRoute
import kotlin.math.PI
import kotlin.math.roundToInt
import kotlin.math.sin

private const val VD_WIDTH = 768
private const val VD_HEIGHT = 1024
private const val VD_DPI = 160
private const val ALERT_EXPAND_HOLD_MS = 6_000L
private const val ALERT_GRACE_AFTER_DISMISS_MS = 1_500L
private const val YT_FS_POLL_MS = 450L

/**
 * Fullscreen 3-Mode Media & Navigation Stage:
 * 1. FULLSCREEN_VIDEO: YouTube hosted cleanly on a 1280x720 VirtualDisplay, cropped/zoomed (default 2.7x)
 *    edge-to-edge without Android PiP or portrait comments; QuickController bubble automatically hidden.
 * 2. VIDEO_GTA_MINIMAP: Fullscreen zoomed YouTube + draggable circular GTA-style Astra MapLibre minimap
 *    with heading-up tracking, speed-adaptive zoom, route polyline, alerts, and red blinker/turn arcs.
 * 3. MAP_MINI_VISUALIZER: Fullscreen Astra MapLibre map (with left/right red blinker & turn glow edge bars)
 *    + compact draggable Mini Visualizer / Media card; QuickController bubble visible again.
 *
 * Holding the white bottom pill triggers [ACTION_CYCLE_MEDIA_MAP_MODE] across all 3 modes.
 * Whenever a live traffic/speed-camera alert fires ([TrafficReports.shown]), the stage smoothly expands
 * back to the full Map for several seconds and returns to the previous video mode automatically.
 */
object MediaMapStage {
    private const val TAG = "MediaMapStage"
    private const val PREFS = "media_map_stage"
    private const val KEY_YT_THEATER = "yt_theater"
    private const val KEY_VIDEO_ZOOM = "video_zoom"

    const val ACTION_CYCLE_MEDIA_MAP_MODE = "com.astra.dash.ACTION_CYCLE_MEDIA_MAP_MODE"
    const val ACTION_SET_QC_BALL_HIDDEN = "com.astra.quickcontroller.ACTION_SET_BALL_HIDDEN"
    const val QC_PACKAGE = "com.astra.quickcontroller"

    const val DEFAULT_VIDEO_ZOOM = 2.7f
    private const val MIN_ZOOM = 1.0f
    private const val MAX_ZOOM = 3.2f

    enum class StageMode(val label: String) {
        FULLSCREEN_VIDEO("YouTube FS"),
        VIDEO_GTA_MINIMAP("GTA Minimap"),
        MAP_MINI_VISUALIZER("Kaart + Mini")
    }

    private val _active = MutableStateFlow(false)
    val active: StateFlow<Boolean> = _active.asStateFlow()

    private val _mode = MutableStateFlow(StageMode.FULLSCREEN_VIDEO)
    val mode: StateFlow<StageMode> = _mode.asStateFlow()

    private val _videoZoom = MutableStateFlow(DEFAULT_VIDEO_ZOOM)
    val videoZoom: StateFlow<Float> = _videoZoom.asStateFlow()

    private val _nowTitle = MutableStateFlow("")
    val nowTitle: StateFlow<String> = _nowTitle.asStateFlow()

    private val _preferYouTube = MutableStateFlow(false)
    val preferYouTube: StateFlow<Boolean> = _preferYouTube.asStateFlow()

    private val _alertExpanded = MutableStateFlow(false)
    val alertExpanded: StateFlow<Boolean> = _alertExpanded.asStateFlow()

    private val _ytFullscreenDetected = MutableStateFlow(false)
    val ytFullscreenDetected: StateFlow<Boolean> = _ytFullscreenDetected.asStateFlow()

    private var lastQcHiddenSent: Boolean? = null

    fun youtubeTheaterEnabled(context: Context): Boolean =
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getBoolean(KEY_YT_THEATER, true)

    fun setYoutubeTheaterEnabled(context: Context, on: Boolean) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(KEY_YT_THEATER, on).apply()
    }

    fun loadSavedZoom(context: Context): Float {
        val z = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getFloat(KEY_VIDEO_ZOOM, DEFAULT_VIDEO_ZOOM)
            .coerceIn(MIN_ZOOM, MAX_ZOOM)
        _videoZoom.value = z
        return z
    }

    fun setVideoZoom(context: Context, zoom: Float) {
        val clamped = zoom.coerceIn(MIN_ZOOM, MAX_ZOOM)
        _videoZoom.value = clamped
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putFloat(KEY_VIDEO_ZOOM, clamped).apply()
    }

    fun openYouTube(context: Context, url: String = "", query: String = "", title: String = "") {
        loadSavedZoom(context)
        if (title.isNotBlank()) _nowTitle.value = title
        val ytIntent = when {
            url.isNotBlank() -> Intent(Intent.ACTION_VIEW, Uri.parse(url))
            query.isNotBlank() -> Intent(Intent.ACTION_SEARCH).putExtra(android.app.SearchManager.QUERY, query)
            else -> context.packageManager.getLaunchIntentForPackage(EmbeddedApp.YOUTUBE_PACKAGE)
                ?: Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        }.apply {
            setPackage(EmbeddedApp.YOUTUBE_PACKAGE)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        EmbeddedApp.host(context, EmbeddedApp.YOUTUBE_PACKAGE).queueIntent(ytIntent)
        _preferYouTube.value = true
        _mode.value = StageMode.FULLSCREEN_VIDEO
        _alertExpanded.value = false
        _active.value = true
        syncQuickControllerVisibility(context)
        runCatching {
            context.startActivity(
                Intent(context, MainActivity::class.java).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                }
            )
        }
        Log.i(TAG, "Opened YouTube in 3-mode stage (zoom=${_videoZoom.value}x, url=${url.take(64)})")
    }

    fun launchTheater(context: Context) = openYouTube(context)

    /**
     * Opens the media backdrop in GTA minimap mode: embedded YouTube video when YouTube is active
     * (cropped for widescreen playback) or fullscreen album cover otherwise.
     */
    fun openMediaStage(context: Context) {
        loadSavedZoom(context)
        val pkg = CarMediaController.shared(context).mediaState.value.packageName
        val useYt = pkg == EmbeddedApp.YOUTUBE_PACKAGE || EmbeddedApp.holds(EmbeddedApp.YOUTUBE_PACKAGE)
        _preferYouTube.value = useYt
        if (useYt && !EmbeddedApp.holds(EmbeddedApp.YOUTUBE_PACKAGE)) {
            context.packageManager.getLaunchIntentForPackage(EmbeddedApp.YOUTUBE_PACKAGE)?.let { ytIntent ->
                ytIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                EmbeddedApp.host(context, EmbeddedApp.YOUTUBE_PACKAGE).queueIntent(ytIntent)
            }
        }
        _mode.value = StageMode.VIDEO_GTA_MINIMAP
        _alertExpanded.value = false
        _active.value = true
        syncQuickControllerVisibility(context)
        Log.i(TAG, "Opened MediaStage in VIDEO_GTA_MINIMAP (youtube=$useYt, pkg=$pkg)")
    }

    fun cycleMode(context: Context) {
        loadSavedZoom(context)
        if (!_active.value) {
            _active.value = true
            _mode.value = if (EmbeddedApp.holds(EmbeddedApp.YOUTUBE_PACKAGE)) {
                StageMode.VIDEO_GTA_MINIMAP
            } else {
                StageMode.MAP_MINI_VISUALIZER
            }
            if (_mode.value == StageMode.VIDEO_GTA_MINIMAP) {
                EmbeddedApp.host(context, EmbeddedApp.YOUTUBE_PACKAGE)
            }
            runCatching {
                context.startActivity(
                    Intent(context, MainActivity::class.java).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    }
                )
            }
        } else {
            _alertExpanded.value = false
            _mode.value = nextStageMode(_mode.value)
        }
        syncQuickControllerVisibility(context)
        Log.i(TAG, "Cycled stage mode -> ${_mode.value}")
    }

    /**
     * The three screens one swipe up apart (from the middle of the screen): Home, the GTA map
     * (the cover or video with the round map), the album cover (or video) on its own, and back Home.
     * The full map stays one tap on the round map away.
     */
    /** The app the music plays in, in front (a tap on the track's title). */
    fun openMusicApp(context: Context, pkg: String) {
        if (pkg.isBlank()) return
        val launch = context.packageManager.getLaunchIntentForPackage(pkg) ?: return
        runCatching {
            context.startActivity(launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED))
        }.onFailure { Log.w(TAG, "openMusicApp($pkg): ${it.message}") }
    }

    fun cycleHome(context: Context) {
        when {
            !_active.value -> openMediaStage(context)
            _mode.value == StageMode.VIDEO_GTA_MINIMAP -> setMode(context, StageMode.FULLSCREEN_VIDEO)
            else -> close(context)
        }
        Log.i(TAG, "Swipe up -> ${if (_active.value) _mode.value.name else "HOME"}")
    }

    fun setMode(context: Context, mode: StageMode) {
        _alertExpanded.value = false
        _mode.value = mode
        syncQuickControllerVisibility(context)
    }

    fun close(context: Context) {
        _active.value = false
        _alertExpanded.value = false
        syncQuickControllerVisibility(context)
    }

    internal fun setAlertExpanded(expanded: Boolean, context: Context? = null) {
        _alertExpanded.value = expanded
        if (context != null) syncQuickControllerVisibility(context)
    }

    fun syncQuickControllerVisibility(context: Context) {
        val hide = shouldHideQuickController(_active.value, _mode.value, _alertExpanded.value)
        if (lastQcHiddenSent == hide) return
        lastQcHiddenSent = hide
        runCatching {
            context.sendBroadcast(
                Intent(ACTION_SET_QC_BALL_HIDDEN).apply {
                    setPackage(QC_PACKAGE)
                    putExtra("hidden", hide)
                    putExtra("reason", "youtube_fullscreen")
                }
            )
        }
    }

    internal fun nextStageMode(current: StageMode): StageMode = when (current) {
        StageMode.FULLSCREEN_VIDEO -> StageMode.VIDEO_GTA_MINIMAP
        StageMode.VIDEO_GTA_MINIMAP -> StageMode.MAP_MINI_VISUALIZER
        StageMode.MAP_MINI_VISUALIZER -> StageMode.FULLSCREEN_VIDEO
    }

    internal fun shouldHideQuickController(active: Boolean, mode: StageMode, alertExpanded: Boolean): Boolean =
        active && !alertExpanded && mode != StageMode.MAP_MINI_VISUALIZER

    /**
     * Parses `dumpsys window windows` output for [packageName] and returns true when its window
     * sets `SYSTEM_UI_FLAG_FULLSCREEN` (bit 0x4 in `mSystemUiVisibility`) — i.e., YouTube's
     * true video fullscreen player rather than its browse/watch menu.
     */
    internal fun parsePackageSystemUiFullscreen(dumpsysOutput: String, packageName: String): Boolean {
        var inPkgWindow = false
        for (rawLine in dumpsysOutput.lineSequence()) {
            val line = rawLine.trim()
            if (line.startsWith("Window #")) {
                inPkgWindow = packageName in line
                continue
            }
            if (!inPkgWindow) continue
            if ("package=" in line) {
                inPkgWindow = "package=$packageName" in line
            }
            val idx = line.indexOf("mSystemUiVisibility=0x")
            if (idx >= 0) {
                val hex = line.substring(idx + "mSystemUiVisibility=0x".length)
                    .takeWhile { it in '0'..'9' || it in 'a'..'f' || it in 'A'..'F' }
                val flags = hex.toIntOrNull(16) ?: 0
                if ((flags and 0x4) != 0) return true
            }
        }
        return false
    }

    internal fun effectiveVideoScale(ytFullscreen: Boolean, targetZoom: Float): Float =
        if (ytFullscreen) targetZoom.coerceIn(MIN_ZOOM, MAX_ZOOM) else 1.0f

    internal fun setYtFullscreenDetected(fullscreen: Boolean) {
        _ytFullscreenDetected.value = fullscreen
    }

    /** Dynamic GTA minimap zoom curve: tight in town, wider view at highway speeds. */
    internal fun gtaZoomForSpeedMps(speedMps: Float?): Double {
        val kmh = ((speedMps ?: 0f) * 3.6f).coerceIn(0f, 140f)
        val t = ((kmh - 20f) / 90f).coerceIn(0f, 1f)
        return 17.2 - (2.6 * t)
    }
}

@Composable
internal fun MediaMapStageOverlay(modifier: Modifier = Modifier) {
    val active by MediaMapStage.active.collectAsState()
    // in and out with a soft rise and fade (a swipe up moves between Home and the stage): no cut
    AnimatedVisibility(
        visible = active,
        enter = fadeIn(tween(320)) + slideInVertically(tween(380, easing = FastOutSlowInEasing)) { it / 10 },
        exit = fadeOut(tween(260)) + slideOutVertically(tween(300, easing = FastOutSlowInEasing)) { -it / 12 },
        modifier = modifier,
    ) {
        StageContent(Modifier.fillMaxSize())
    }
}

@Composable
private fun StageContent(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val active = true

    val mode by MediaMapStage.mode.collectAsState()
    val videoZoom by MediaMapStage.videoZoom.collectAsState()
    val alertShown by TrafficReports.shown.collectAsState()
    val alertExpanded by MediaMapStage.alertExpanded.collectAsState()

    // Auto-expand gracefully to full map whenever an alert fires during video playback.
    LaunchedEffect(active, mode, alertShown?.id) {
        if (!active) {
            MediaMapStage.setAlertExpanded(false, context)
            return@LaunchedEffect
        }
        val currentAlert = alertShown
        if (currentAlert != null && mode != MediaMapStage.StageMode.MAP_MINI_VISUALIZER) {
            MediaMapStage.setAlertExpanded(true, context)
            delay(ALERT_EXPAND_HOLD_MS)
            while (TrafficReports.shown.value?.id == currentAlert.id) {
                delay(400L)
            }
            delay(ALERT_GRACE_AFTER_DISMISS_MS)
            MediaMapStage.setAlertExpanded(false, context)
        } else if (currentAlert == null && alertExpanded) {
            delay(ALERT_GRACE_AFTER_DISMISS_MS)
            if (TrafficReports.shown.value == null) {
                MediaMapStage.setAlertExpanded(false, context)
            }
        }
    }

    LaunchedEffect(active, mode, alertExpanded) {
        MediaMapStage.syncQuickControllerVisibility(context)
    }

    val showFullMap = alertExpanded || mode == MediaMapStage.StageMode.MAP_MINI_VISUALIZER
    val ytFullscreen by MediaMapStage.ytFullscreenDetected.collectAsState()
    val preferYouTube by MediaMapStage.preferYouTube.collectAsState()
    val mediaController = remember { CarMediaController.shared(context) }
    val media by mediaController.mediaState.collectAsState()
    val stageTitle by MediaMapStage.nowTitle.collectAsState()
    val showYouTubeVideo = preferYouTube ||
        media.packageName == EmbeddedApp.YOUTUBE_PACKAGE ||
        EmbeddedApp.holds(EmbeddedApp.YOUTUBE_PACKAGE)
    var zoomOverride by remember { mutableStateOf<Boolean?>(null) }
    val shouldZoom = zoomOverride ?: ytFullscreen

    // Poll YouTube's VirtualDisplay window flags so 2.7x zoom applies strictly when YouTube
    // is in its fullscreen video player (leaving menus/browse at 1:1 native 768x1024).
    LaunchedEffect(active, showFullMap) {
        if (!active || showFullMap) return@LaunchedEffect
        while (true) {
            val out = runCatching {
                DockShell.shell(context, "dumpsys window windows | grep -E 'Window #|package=|mSystemUiVisibility='", 3L)
            }.getOrNull().orEmpty()
            MediaMapStage.setYtFullscreenDetected(
                MediaMapStage.parsePackageSystemUiFullscreen(out, EmbeddedApp.YOUTUBE_PACKAGE)
            )
            delay(YT_FS_POLL_MS)
        }
    }

    val appliedZoom by animateFloatAsState(
        targetValue = MediaMapStage.effectiveVideoScale(shouldZoom, videoZoom),
        animationSpec = tween(durationMillis = 280, easing = FastOutSlowInEasing),
        label = "ytFullscreenZoom"
    )
    val mapReveal by animateFloatAsState(
        targetValue = if (showFullMap) 1f else 0f,
        animationSpec = tween(durationMillis = 420, easing = FastOutSlowInEasing),
        label = "mediaMapTransition"
    )

    var controlsVisible by remember { mutableStateOf(false) }
    LaunchedEffect(mode) {
        controlsVisible = true
        delay(2_200L)
        controlsVisible = false
    }
    LaunchedEffect(controlsVisible) {
        if (controlsVisible) {
            delay(3_200L)
            controlsVisible = false
        }
    }

    Box(modifier = modifier.fillMaxSize().background(Color.Black)) {
        val mediaRevealAlpha = (1f - mapReveal).coerceIn(0f, 1f)
        if (showYouTubeVideo) {
            // Keep the YouTube VirtualDisplay texture mounted whenever the stage is active
            // so video playback continues seamlessly across Mode 1 -> 2 -> 3 and alerts.
            EmbeddedYouTubeViewport(
                zoom = appliedZoom,
                visible = mapReveal < 0.99f,
                onUserTap = { },
                modifier = Modifier
                    .fillMaxSize()
                    .alpha(mediaRevealAlpha)
            )
        } else {
            FullscreenAlbumArtworkBackdrop(
                media = media,
                fallbackTitle = stageTitle,
                modifier = Modifier
                    .fillMaxSize()
                    .alpha(mediaRevealAlpha)
            )
        }

        // Fullscreen Astra Map layer (Mode 3 & Alert Auto-Expand): uses 3D Astra Drive when enabled.
        if (mapReveal > 0.01f) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .graphicsLayer {
                        alpha = mapReveal
                        val s = 0.94f + 0.06f * mapReveal
                        scaleX = s
                        scaleY = s
                    }
            ) {
                AstraDrivePanel(modifier = Modifier.fillMaxSize())
            }
        }

        val guidance by InAppNav.guidance.collectAsState()

        // Over the video or the album cover (no map on screen): where to go next, always in view
        val nav by NavDirections.state.collectAsState()
        AnimatedVisibility(
            visible = nav.active && mapReveal < 0.5f && mode != MediaMapStage.StageMode.MAP_MINI_VISUALIZER,
            enter = fadeIn(tween(260)),
            exit = fadeOut(tween(200)),
            modifier = Modifier.align(Alignment.TopEnd).padding(top = 16.dp, end = 18.dp)
        ) {
            StageNextTurn(nav, onOpen = { MediaMapStage.setMode(context, MediaMapStage.StageMode.MAP_MINI_VISUALIZER) })
        }

        // the full-screen video: the speed allowed here, bottom left
        if (mode == MediaMapStage.StageMode.FULLSCREEN_VIDEO && !showFullMap) {
            SpeedLimitSign(Modifier.align(Alignment.BottomStart).padding(start = 18.dp, bottom = 36.dp))
        }
        // Mode 2: GTA-style Circular Astra Minimap + "Waarheen?" destination pill over fullscreen video/album.
        AnimatedVisibility(
            visible = mode == MediaMapStage.StageMode.VIDEO_GTA_MINIMAP && !alertExpanded,
            enter = fadeIn(tween(260)),
            exit = fadeOut(tween(200)),
            modifier = Modifier.fillMaxSize()
        ) {
            Box(Modifier.fillMaxSize()) {
                val whereLabel = guidance?.name?.takeIf { it.isNotBlank() }
                    ?: stringResource(R.string.info_map_where_to)
                val remaining = guidance?.remaining?.takeIf { it.isNotBlank() }
                Surface(
                    onClick = { MediaMapStage.setMode(context, MediaMapStage.StageMode.MAP_MINI_VISUALIZER) },
                    color = Color(0xDC08080C),
                    shape = DashShape.Pill,
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(start = 18.dp, top = 16.dp)
                        .border(1.dp, Color(0x88FF1A12), DashShape.Pill)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(
                            Icons.Filled.Map,
                            contentDescription = null,
                            tint = Color(0xFFFF1A12),
                            modifier = Modifier.size(18.dp)
                        )
                        Column {
                            Text(
                                text = whereLabel,
                                color = Color.White,
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            if (remaining != null) {
                                Text(
                                    text = remaining,
                                    color = Color(0xCCFFFFFF),
                                    style = MaterialTheme.typography.labelSmall,
                                    maxLines = 1
                                )
                            }
                        }
                    }
                }

                GtaCircleMinimap(
                    onTapOpenFullMap = { MediaMapStage.setMode(context, MediaMapStage.StageMode.MAP_MINI_VISUALIZER) },
                    modifier = Modifier.align(Alignment.BottomStart).padding(start = 18.dp, bottom = 36.dp)
                )
            }
        }

        // Mode 3: Compact Horizontal Mini Visualizer & Media Player aligned bottom-left alongside right status strip.
        val miniBottom = if (guidance != null) 144.dp else 36.dp
        AnimatedVisibility(
            visible = mode == MediaMapStage.StageMode.MAP_MINI_VISUALIZER || alertExpanded,
            enter = fadeIn(tween(260)),
            exit = fadeOut(tween(200)),
            modifier = Modifier.fillMaxSize()
        ) {
            Box(Modifier.fillMaxSize()) {
                MiniVisualizerWidget(
                    onBackToVideo = {
                        MediaMapStage.setAlertExpanded(false, context)
                        MediaMapStage.setMode(context, MediaMapStage.StageMode.VIDEO_GTA_MINIMAP)
                    },
                    modifier = Modifier.align(Alignment.BottomStart).padding(start = 12.dp, bottom = miniBottom)
                )
            }
        }

        // Unobtrusive top-right pill tab to reveal stage controls (Zoom/Mode/Close) without blocking YT top bar.
        if (!controlsVisible) {
            Surface(
                onClick = { controlsVisible = true },
                color = Color(0x8808080B),
                shape = DashShape.Pill,
                // top centre: top right is the map's own search button
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .padding(top = 10.dp)
                    .border(1.dp, Color(0x44FF1A12), DashShape.Pill)
            ) {
                Text(
                    text = if (shouldZoom) "%.1fx".format(appliedZoom) else mode.label,
                    color = Color.White.copy(alpha = 0.85f),
                    style = MaterialTheme.typography.labelSmall,
                    modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp)
                )
            }
        }

        // Transient HUD for zoom/mode/close when revealed.
        AnimatedVisibility(
            visible = controlsVisible,
            enter = fadeIn(tween(180)),
            exit = fadeOut(tween(260)),
            modifier = Modifier.align(Alignment.TopCenter).padding(top = 12.dp)
        ) {
            StageQuickControls(
                mode = mode,
                zoom = videoZoom,
                isZoomed = shouldZoom,
                isAuto = zoomOverride == null,
                onCycleMode = { MediaMapStage.cycleMode(context) },
                onToggleZoomLock = {
                    zoomOverride = when (zoomOverride) {
                        null -> true
                        true -> false
                        false -> null
                    }
                },
                onAdjustZoom = {
                    zoomOverride = true
                    MediaMapStage.setVideoZoom(context, it)
                },
                onClose = { MediaMapStage.close(context) }
            )
        }
    }
}

@Composable
private fun FullscreenAlbumArtworkBackdrop(
    media: MediaState,
    fallbackTitle: String,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val art = media.artwork
    val title = media.title.ifBlank { fallbackTitle.ifBlank { "Muziek" } }
    val artist = media.artist.ifBlank { media.station }
    // a track with a video (YouTube, YouTube Music): the video fills the screen; else the small cover
    val videoId = remember(media.title, media.mediaId, media.packageName) { AlbumVideo.videoIdFor(media) }
    Box(
        modifier = modifier
            .fillMaxSize()
            .background(
                Brush.radialGradient(
                    colors = listOf(Color(0xFF280607), Color(0xFF0A0A0D), Color.Black)
                )
            ),
        contentAlignment = Alignment.Center
    ) {
        if (videoId != null) {
            // the dimmed cover until the video is there (it fades in over it)
            if (art != null) Image(
                bitmap = art.asImageBitmap(), contentDescription = null, contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize().alpha(0.32f)
            )
            AlbumVideoLayer(media, Modifier.fillMaxSize())
            Box(
                Modifier.fillMaxSize().background(
                    Brush.verticalGradient(listOf(Color.Transparent, Color.Transparent, Color(0xCC040406)))
                )
            )
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(4.dp),
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .padding(start = 240.dp, end = 36.dp, bottom = 40.dp)
                    .clickable { MediaMapStage.openMusicApp(context, media.packageName) }
            ) {
                Text(title, color = Color.White, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold,
                    maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (artist.isNotBlank()) Text(artist, color = Color(0xCCFFFFFF), style = MaterialTheme.typography.bodyMedium,
                    maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            return@Box
        }
        if (art != null) {
            Image(
                bitmap = art.asImageBitmap(),
                contentDescription = null,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxSize()
                    .alpha(0.32f)
            )
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(
                        Brush.verticalGradient(
                            colors = listOf(Color(0xAA060608), Color(0x55060608), Color(0xDD040406))
                        )
                    )
            )
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(14.dp),
                modifier = Modifier.padding(horizontal = 36.dp)
            ) {
                Box(
                    Modifier
                        .size(280.dp)
                        .clip(RoundedCornerShape(24.dp))
                        .border(1.5.dp, Color(0xAAFF1A12), RoundedCornerShape(24.dp))
                ) {
                    Image(
                        bitmap = art.asImageBitmap(),
                        contentDescription = title,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize()
                    )
                    // the track's video in the cover's place, where there is one
                    AlbumVideoLayer(media, Modifier.fillMaxSize())
                }
                Text(
                    text = title,
                    modifier = Modifier.clickable { MediaMapStage.openMusicApp(context, media.packageName) },
                    color = Color.White,
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                if (artist.isNotBlank()) {
                    Text(
                        text = artist,
                        color = Color(0xCCFFFFFF),
                        style = MaterialTheme.typography.bodyLarge,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        } else {
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(160.dp)
                        .clip(RoundedCornerShape(28.dp))
                        .background(Color(0x28FF1A12))
                        .border(1.5.dp, Color(0x88FF1A12), RoundedCornerShape(28.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Filled.MusicNote,
                        contentDescription = null,
                        tint = Color(0xFFFF1A12),
                        modifier = Modifier.size(72.dp)
                    )
                }
                Text(
                    text = title,
                    modifier = Modifier.clickable { MediaMapStage.openMusicApp(context, media.packageName) },
                    color = Color.White,
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                if (artist.isNotBlank()) {
                    Text(
                        text = artist,
                        color = Color(0xCCFFFFFF),
                        style = MaterialTheme.typography.bodyLarge,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}

@SuppressLint("ClickableViewAccessibility")
@Composable
private fun EmbeddedYouTubeViewport(
    zoom: Float,
    visible: Boolean,
    onUserTap: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val host = remember { EmbeddedApp.host(context, EmbeddedApp.YOUTUBE_PACKAGE) }
    val status by host.status.collectAsState()
    val tile = remember { Any() }

    DisposableEffect(host, tile) {
        onDispose { host.forget(tile) }
    }
    LaunchedEffect(host, tile, visible) {
        host.onScreen(tile, visible)
    }

    Box(
        modifier = modifier.fillMaxSize().clipToBounds().background(Color.Black),
        contentAlignment = Alignment.Center
    ) {
        AndroidView(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    scaleX = zoom
                    scaleY = zoom
                    transformOrigin = TransformOrigin.Center
                },
            factory = { ctx ->
                TextureView(ctx).apply {
                    var surface: Surface? = null
                    surfaceTextureListener = object : TextureView.SurfaceTextureListener {
                        override fun onSurfaceTextureAvailable(texture: SurfaceTexture, width: Int, height: Int) {
                            texture.setDefaultBufferSize(VD_WIDTH, VD_HEIGHT)
                            val s = Surface(texture).also { surface = it }
                            EmbeddedApp.tileShown(host.packageName, this@apply)
                            host.attach(tile, s, VD_WIDTH, VD_HEIGHT, VD_DPI) { null }
                        }

                        override fun onSurfaceTextureSizeChanged(texture: SurfaceTexture, width: Int, height: Int) {
                            texture.setDefaultBufferSize(VD_WIDTH, VD_HEIGHT)
                        }

                        override fun onSurfaceTextureDestroyed(texture: SurfaceTexture): Boolean {
                            EmbeddedApp.tileGone(host.packageName, this@apply)
                            host.detach(tile)
                            surface?.release()
                            surface = null
                            return true
                        }

                        override fun onSurfaceTextureUpdated(texture: SurfaceTexture) {
                            EmbeddedApp.tileFrames.merge(host.packageName, 1L, Long::plus)
                        }
                    }

                    setOnTouchListener { v, event ->
                        v.parent?.requestDisallowInterceptTouchEvent(true)
                        if (event.actionMasked == MotionEvent.ACTION_DOWN) onUserTap()
                        val vw = v.width.coerceAtLeast(1).toFloat()
                        val vh = v.height.coerceAtLeast(1).toFloat()
                        val sx = VD_WIDTH / vw
                        val sy = VD_HEIGHT / vh
                        val scaled = MotionEvent.obtain(event).apply {
                            setLocation(event.x * sx, event.y * sy)
                        }
                        try {
                            host.touch(scaled)
                        } finally {
                            scaled.recycle()
                        }
                        true
                    }
                }
            }
        )

        if (status != EmbeddedApp.Status.SHOWN) {
            Surface(
                color = Color(0xCC0A0A0D),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.border(1.dp, Color(0x66FF1A12), RoundedCornerShape(16.dp))
            ) {
                Text(
                    text = when (status) {
                        EmbeddedApp.Status.STARTING -> "YouTube Fullscreen starten…"
                        EmbeddedApp.Status.MISSING -> "YouTube niet geïnstalleerd"
                        EmbeddedApp.Status.BLOCKED -> "YouTube kon niet worden ingebed"
                        EmbeddedApp.Status.SHOWN -> ""
                    },
                    color = Color.White,
                    style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp)
                )
            }
        }
    }
}

/** The next turn over the video or album cover: the arrow, how far, onto which street. Tap = the map. */
@Composable
private fun StageNextTurn(nav: NavState, onOpen: () -> Unit) {
    Surface(
        onClick = onOpen,
        color = Color(0xE008080C),
        shape = RoundedCornerShape(22.dp),
        modifier = Modifier.widthIn(max = 340.dp).border(1.dp, Color(0x99FF1A12), RoundedCornerShape(22.dp))
    ) {
        Row(
            modifier = Modifier.padding(start = 10.dp, end = 18.dp, top = 10.dp, bottom = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            ManeuverIcon(nav, 58.dp)
            Column {
                Text(
                    text = nav.distance.ifBlank { "–" },
                    color = Color.White,
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1
                )
                if (nav.instruction.isNotBlank()) {
                    Text(
                        text = nav.instruction,
                        color = Color(0xCCFFFFFF),
                        style = MaterialTheme.typography.bodyMedium,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}

@Composable
private fun GtaCircleMinimap(
    onTapOpenFullMap: () -> Unit,
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    var offsetX by remember { mutableFloatStateOf(0f) }
    var offsetY by remember { mutableFloatStateOf(0f) }
    val loc by LocationFeed.location.collectAsState()
    val signals = rememberMapEdgeSignals()
    val ringTick = if (signals.any) rememberWallClock(90L).value else 0L
    val ringAlpha = if (signals.any && (ringTick / 450L) % 2L == 0L) 1f else 0.35f

    Box(
        modifier = modifier
            .offset { IntOffset(offsetX.roundToInt(), offsetY.roundToInt()) }
            .size(300.dp)
            .clip(CircleShape)
            .background(Color(0xFF050505))
    ) {
        // The one map: Astra Drive, the same 3D car, route and reports as the full map, seen from
        // higher up. It is the same WebView as the home tile (AstraDrive hands it over), so there
        // is never a second, different map next to it.
        AstraDrivePanel(modifier = Modifier.fillMaxSize(), frame = "minimap")

        // Crisp circular GTA radar bezel + left/right blinker arc glow.
        Canvas(modifier = Modifier.fillMaxSize()) {
            val strokePx = with(density) { 4.dp.toPx() }
            drawCircle(
                color = Color(0xCCFF1A12),
                radius = size.minDimension / 2f - strokePx / 2f,
                style = Stroke(width = strokePx)
            )
            if (signals.left) {
                drawArc(
                    color = Color(0xFFFF1A12).copy(alpha = ringAlpha),
                    startAngle = 125f,
                    sweepAngle = 110f,
                    useCenter = false,
                    style = Stroke(width = with(density) { 9.dp.toPx() }, cap = StrokeCap.Round)
                )
            }
            if (signals.right) {
                drawArc(
                    color = Color(0xFFFF1A12).copy(alpha = ringAlpha),
                    startAngle = -55f,
                    sweepAngle = 110f,
                    useCenter = false,
                    style = Stroke(width = with(density) { 9.dp.toPx() }, cap = StrokeCap.Round)
                )
            }
        }

        // the speed allowed here, at the top inside the circle (the circle clips its corners)
        SpeedLimitSign(Modifier.align(Alignment.TopCenter).padding(top = 14.dp), size = 38.dp)
        // Speed badge in the lower lip of the GTA radar circle.
        val kmh = ((loc?.takeIf { it.hasSpeed() }?.speed ?: 0f) * 3.6f).roundToInt()
        Surface(
            color = Color(0xE0070709),
            shape = DashShape.Pill,
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .padding(bottom = 10.dp)
                .border(1.dp, Color(0x88FF1A12), DashShape.Pill)
        ) {
            Text(
                text = if (kmh > 0) "$kmh km/u" else "ROUTE",
                color = Color.White,
                style = MaterialTheme.typography.labelSmall,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
            )
        }

        // On top of the map: the map itself takes no touches here. Tap = the full map, drag = move the circle.
        Box(
            Modifier
                .fillMaxSize()
                .pointerInput(Unit) {
                    detectDragGestures { change, drag ->
                        change.consume()
                        offsetX += drag.x
                        offsetY += drag.y
                    }
                }
                .clickable { onTapOpenFullMap() }
        )
    }
}

@Composable
private fun MiniVisualizerWidget(
    onBackToVideo: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val mediaController = remember { CarMediaController.shared(context) }
    val media by mediaController.mediaState.collectAsState()
    val stageTitle by MediaMapStage.nowTitle.collectAsState()

    var offsetX by remember { mutableFloatStateOf(0f) }
    var offsetY by remember { mutableFloatStateOf(0f) }

    val animTick by rememberWallClock(if (media.isPlaying) 70L else 500L)
    val bars = 12

    Surface(
        color = Color(0xED070709),
        shape = RoundedCornerShape(18.dp),
        modifier = modifier
            .offset { IntOffset(offsetX.roundToInt(), offsetY.roundToInt()) }
            .width(360.dp)
            .height(74.dp)
            .border(1.dp, Color(0x99FF1A12), RoundedCornerShape(18.dp))
            .pointerInput(Unit) {
                detectDragGestures { change, drag ->
                    change.consume()
                    offsetX += drag.x
                    offsetY += drag.y
                }
            }
    ) {
        Row(
            modifier = Modifier.fillMaxSize().padding(horizontal = 10.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            val art: Bitmap? = media.artwork
            if (art != null) {
                Image(
                    bitmap = art.asImageBitmap(),
                    contentDescription = null,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(48.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .border(1.dp, Color(0x88FF1A12), RoundedCornerShape(10.dp))
                        .clickable { onBackToVideo() }
                )
            } else {
                Box(
                    modifier = Modifier
                        .size(48.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(Color(0x33FF1A12))
                        .border(1.dp, Color(0x88FF1A12), RoundedCornerShape(10.dp))
                        .clickable { onBackToVideo() },
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.Filled.MusicNote, contentDescription = null, tint = Color(0xFFFF1A12), modifier = Modifier.size(22.dp))
                }
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = media.title.ifBlank { stageTitle.ifBlank { "YouTube Theater" } },
                    modifier = Modifier.clickable { MediaMapStage.openMusicApp(context, media.packageName) },
                    color = Color.White,
                    style = MaterialTheme.typography.labelMedium,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Canvas(modifier = Modifier.fillMaxWidth().height(18.dp)) {
                    val w = size.width
                    val h = size.height
                    val gap = 2.5f * density
                    val barW = ((w - gap * (bars - 1)) / bars).coerceAtLeast(3f)
                    val phase = animTick / 260f
                    for (i in 0 until bars) {
                        val wave = if (media.isPlaying) {
                            (0.25f + 0.75f * kotlin.math.abs(sin((phase + i * 0.45f).toDouble())).toFloat())
                        } else 0.18f
                        val bh = (h * wave).coerceIn(3f * density, h)
                        val x = i * (barW + gap)
                        drawRoundRect(
                            color = Color(0xFFFF1A12).copy(alpha = if (media.isPlaying) 0.92f else 0.45f),
                            topLeft = Offset(x, h - bh),
                            size = Size(barW, bh),
                            cornerRadius = CornerRadius(barW / 2f)
                        )
                    }
                }
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                IconButton(onClick = { mediaController.previous() }, modifier = Modifier.size(30.dp)) {
                    Icon(Icons.Filled.SkipPrevious, contentDescription = "Vorige", tint = Color.White, modifier = Modifier.size(18.dp))
                }
                IconButton(onClick = { mediaController.playPause() }, modifier = Modifier.size(34.dp)) {
                    Icon(
                        if (media.isPlaying) Icons.Filled.Pause else Icons.Filled.PlayArrow,
                        contentDescription = "Afspelen/Pauzeren",
                        tint = Color(0xFFFF1A12),
                        modifier = Modifier.size(22.dp)
                    )
                }
                IconButton(onClick = { mediaController.next() }, modifier = Modifier.size(30.dp)) {
                    Icon(Icons.Filled.SkipNext, contentDescription = "Volgende", tint = Color.White, modifier = Modifier.size(18.dp))
                }
                IconButton(onClick = onBackToVideo, modifier = Modifier.size(30.dp)) {
                    Icon(Icons.Filled.Fullscreen, contentDescription = "Naar YouTube FS", tint = Color(0xFFFF1A12), modifier = Modifier.size(19.dp))
                }
            }
        }
    }
}

@Composable
private fun StageQuickControls(
    mode: MediaMapStage.StageMode,
    zoom: Float,
    isZoomed: Boolean,
    isAuto: Boolean,
    onCycleMode: () -> Unit,
    onToggleZoomLock: () -> Unit,
    onAdjustZoom: (Float) -> Unit,
    onClose: () -> Unit
) {
    Surface(
        color = Color(0xE008080B),
        shape = DashShape.Pill,
        modifier = Modifier.border(1.dp, Color(0x66FF1A12), DashShape.Pill)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            IconButton(onClick = { onAdjustZoom(zoom - 0.15f) }, modifier = Modifier.size(28.dp)) {
                Icon(Icons.Filled.ZoomOut, contentDescription = "Zoom uit", tint = Color.White, modifier = Modifier.size(16.dp))
            }
            Text(
                text = when {
                    isAuto && !isZoomed -> "Auto 1x"
                    isAuto -> "Auto %.1fx".format(zoom)
                    isZoomed -> "%.1fx".format(zoom)
                    else -> "1.0x"
                },
                color = if (isZoomed) Color(0xFFFF1A12) else Color.White,
                style = MaterialTheme.typography.labelSmall,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.clickable { onToggleZoomLock() }.padding(horizontal = 4.dp)
            )
            IconButton(onClick = { onAdjustZoom(zoom + 0.15f) }, modifier = Modifier.size(28.dp)) {
                Icon(Icons.Filled.ZoomIn, contentDescription = "Zoom in", tint = Color.White, modifier = Modifier.size(16.dp))
            }
            Surface(
                onClick = onCycleMode,
                color = Color(0xFF1E1E24),
                shape = DashShape.Pill
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Icon(Icons.Filled.Map, contentDescription = null, tint = Color(0xFFFF1A12), modifier = Modifier.size(14.dp))
                    Text(mode.label, color = Color.White, style = MaterialTheme.typography.labelSmall)
                }
            }
            IconButton(onClick = onClose, modifier = Modifier.size(28.dp)) {
                Icon(Icons.Filled.Close, contentDescription = "Sluiten", tint = Color(0xFFB4B4BC), modifier = Modifier.size(16.dp))
            }
        }
    }
}
