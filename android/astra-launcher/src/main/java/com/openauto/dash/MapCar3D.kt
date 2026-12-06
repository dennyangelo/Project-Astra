package com.openauto.dash

import android.content.Context
import android.graphics.BitmapFactory
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.ColorMatrix
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.location.modes.CameraMode
import org.maplibre.android.maps.MapLibreMap
import kotlin.math.roundToInt

/**
 * The driver's own black Astra J standing on the map in 3D, in place of a flat
 * arrow: 36 headings of the Three.js model of the 3D door modals (Project
 * Astra 08_3D_Scenes, buildAstraStation), rendered at the map's two tilts
 * (45° on the dash, 60° as wallpaper) into assets/mapcar, 6 × 6 cells of
 * [CELL] px, heading 0 nose up and turning clockwise.
 *
 * MapLibre draws its puck flat in the map's plane, which would squash a car
 * seen from the side, so the puck is only a red glow on the road
 * (map_car_glow) and this sprite stands on it, drawn in the draw phase: a
 * camera frame repaints it without recomposing anything.
 */
internal object MapCar3D {
    private const val N = 36
    private const val COLS = 6
    private const val CELL = 144

    private val sheets = HashMap<Int, Array<ImageBitmap>>()

    /** The headings for a map at [tilt] degrees, cut from their atlas once and kept. */
    suspend fun frames(context: Context, tilt: Int): Array<ImageBitmap>? {
        synchronized(sheets) { sheets[tilt]?.let { return it } }
        val cut = withContext(Dispatchers.IO) {
            runCatching {
                val atlas = context.assets.open("mapcar/astra_j_t$tilt.webp").use { BitmapFactory.decodeStream(it) } ?: return@runCatching null
                Array(N) { i ->
                    android.graphics.Bitmap.createBitmap(atlas, (i % COLS) * CELL, (i / COLS) * CELL, CELL, CELL).asImageBitmap()
                }.also { atlas.recycle() }
            }.getOrNull()
        } ?: return null
        synchronized(sheets) { sheets[tilt] = cut }
        return cut
    }

    /** The cell for a car pointing [headingDeg] clockwise from the top of the screen. */
    fun index(headingDeg: Float): Int {
        val h = ((headingDeg % 360f) + 360f) % 360f
        return (h / (360f / N)).roundToInt() % N
    }
}

/**
 * The 3D car over [map], where the location puck is: the camera's own target
 * while it follows the car (the puck sits there, animated with it frame by
 * frame), else the last fix. The render is the one nearest the map's tilt (45° or 60°).
 */
// Neutral luminance trim so glossy highlights tame gently without shifting the black Opel Astra red.
private val MAP_NIGHT_CAR_FILTER = ColorFilter.colorMatrix(
    ColorMatrix(
        floatArrayOf(
            0.84f, 0f, 0f, 0f, 0f,
            0f, 0.84f, 0f, 0f, 0f,
            0f, 0f, 0.84f, 0f, 0f,
            0f, 0f, 0f, 1f, 0f
        )
    )
)

@Composable
internal fun MapCar3DOverlay(map: MapLibreMap?, wallpaper: Boolean, carSize: Dp = 82.dp) {
    if (map == null) return
    val context = LocalContext.current
    var at by remember { mutableStateOf<Offset?>(null) }
    var heading by remember { mutableFloatStateOf(0f) }
    var pitch by remember { mutableFloatStateOf(if (wallpaper) 60f else 55f) }
    // The render nearest the map's tilt: changes only when the camera crosses the middle.
    val tilt by remember { derivedStateOf { if (pitch < 52f) 45 else 60 } }
    val frames by produceState<Array<ImageBitmap>?>(null, tilt) { value = MapCar3D.frames(context, tilt) }

    fun place() {
        runCatching {
            val lc = map.locationComponent
            if (!lc.isLocationComponentActivated || !lc.isLocationComponentEnabled) { at = null; return }
            val fix = lc.lastKnownLocation ?: run { at = null; return }
            val cam = map.cameraPosition
            val where = if (lc.cameraMode != CameraMode.NONE) cam.target else null
            val p = map.projection.toScreenLocation(where ?: LatLng(fix.latitude, fix.longitude))
            at = Offset(p.x, p.y)
            heading = fix.bearing - cam.bearing.toFloat()
            pitch = cam.tilt.toFloat()
        }.onFailure { at = null }
    }

    DisposableEffect(map) {
        val move = MapLibreMap.OnCameraMoveListener { place() }
        val idle = MapLibreMap.OnCameraIdleListener { place() }
        map.addOnCameraMoveListener(move)
        map.addOnCameraIdleListener(idle)
        place()
        onDispose {
            map.removeOnCameraMoveListener(move)
            map.removeOnCameraIdleListener(idle)
        }
    }
    // A fix while the camera is free (browsing the map) moves no camera: placed again here.
    LaunchedEffect(map) { LocationFeed.location.collect { place() } }

    Canvas(Modifier.fillMaxSize()) {
        val sprites = frames ?: return@Canvas
        val p = at ?: return@Canvas
        val px = carSize.toPx().roundToInt()
        // The renders look at the car's middle, half a metre above the road: lifted
        // by that much so its wheels stand on the glow rather than its roof.
        val lift = px * 0.08f
        // Ground contact shadow + dark crimson reflection under the tyres so the car sits in the night scene.
        val shadowW = px * 0.72f
        val shadowH = px * 0.42f
        val glowW = px * 1.15f
        val glowH = px * 0.68f
        drawOval(
            brush = Brush.radialGradient(
                listOf(Color(0x22FF1A12), Color.Transparent),
                center = Offset(p.x, p.y + shadowH * 0.1f),
                radius = glowW * 0.55f
            ),
            topLeft = Offset(p.x - glowW / 2f, p.y - glowH / 2f + shadowH * 0.1f),
            size = Size(glowW, glowH)
        )
        drawOval(
            brush = Brush.radialGradient(
                listOf(Color.Black.copy(alpha = 0.90f), Color.Black.copy(alpha = 0.55f), Color.Transparent),
                center = Offset(p.x, p.y + shadowH * 0.08f),
                radius = shadowW * 0.55f
            ),
            topLeft = Offset(p.x - shadowW / 2f, p.y - shadowH / 2f + shadowH * 0.08f),
            size = Size(shadowW, shadowH)
        )
        drawImage(
            sprites[MapCar3D.index(heading)],
            srcOffset = IntOffset.Zero,
            srcSize = IntSize(sprites[0].width, sprites[0].height),
            dstOffset = IntOffset((p.x - px / 2f).roundToInt(), (p.y - px / 2f - lift).roundToInt()),
            dstSize = IntSize(px, px),
            filterQuality = FilterQuality.Medium,
            colorFilter = MAP_NIGHT_CAR_FILTER
        )
    }
}
