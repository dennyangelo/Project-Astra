package com.openauto.dash

import android.content.Context
import android.graphics.Bitmap
import android.location.Location
import android.media.AudioManager
import android.media.ToneGenerator
import android.util.Log
import android.view.Gravity
import androidx.annotation.StringRes
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Block
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.CarCrash
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Construction
import androidx.compose.material.icons.filled.Dangerous
import androidx.compose.material.icons.filled.DirectionsCar
import androidx.compose.material.icons.filled.LocalPolice
import androidx.compose.material.icons.filled.MedicalServices
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.Speed
import androidx.compose.material.icons.filled.ThumbUp
import androidx.compose.material.icons.filled.Traffic
import androidx.compose.material.icons.filled.Videocam
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.graphics.drawscope.CanvasDrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.VectorPainter
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.openauto.dash.link.TrafficFeedback
import com.openauto.dash.link.TrafficKind
import com.openauto.dash.link.TrafficReport
import com.openauto.dash.link.TrafficText
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import org.maplibre.android.maps.Style
import org.maplibre.android.style.expressions.Expression
import org.maplibre.android.style.layers.LineLayer
import org.maplibre.android.style.layers.Property
import org.maplibre.android.style.layers.PropertyFactory
import org.maplibre.android.style.layers.SymbolLayer
import org.maplibre.android.style.sources.GeoJsonSource
import org.maplibre.geojson.Feature
import org.maplibre.geojson.FeatureCollection
import org.maplibre.geojson.LineString
import org.maplibre.geojson.Point

/** One report on the map: where, what, from which app, and when (wall clock). */
internal data class TrafficSpot(
    val id: Long,
    val kind: TrafficKind,
    val text: String,
    val source: String,
    val lat: Double?,
    val lng: Double?,
    val distanceM: Int?,
    val at: Long,
    /** A fixed camera from OpenStreetMap: its limit, when tagged. */
    val limitKmh: Int? = null,
    /** Key & action capability for forwarding "Nog daar / Weg" feedback back to the phone app. */
    val reportKey: String = "",
    val canConfirm: Boolean = false
)

/**
 * Road reports: Flitsmeister's and Waze's (on the phone, sent by Astra Link
 * as [TrafficReport]; Waze on the unit, read from its notification and its
 * screen) and the fixed cameras close ahead ([SpeedCameras]). Each shows as a
 * glowing card over everything for a few seconds (a tap sends it away), is
 * said out loud when [SpokenEvent.TRAFFIC] is on, and stays on the map
 * ([TrafficMap]) until it is old or behind the car.
 */
internal object TrafficReports {
    private const val TAG = "TrafficReports"
    private const val SHOW_MS = 9_000L
    private const val KEEP_MS = 20 * 60_000L
    private const val SAME_MS = 90_000L
    private const val SAME_M = 550.0
    private const val SUPPRESS_MS = 10 * 60_000L
    private const val MAX = 60

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var nextId = 1L
    private var hideJob: Job? = null
    private var window: AlertWindow? = null
    private var tones: ToneGenerator? = null
    private var started = false
    private val suppressed = HashMap<String, Long>()

    private val _spots = MutableStateFlow<List<TrafficSpot>>(emptyList())
    /** What the map shows: the reports of the last [KEEP_MS]. */
    val spots: StateFlow<List<TrafficSpot>> = _spots

    private val _shown = MutableStateFlow<TrafficSpot?>(null)
    /** The report on screen now. */
    val shown: StateFlow<TrafficSpot?> = _shown

    /** The overlay follows [shown]; called once at start ([MainActivity]). */
    fun start(context: Context) {
        if (started) return
        started = true
        val app = AppLanguage.wrap(context.applicationContext)
        scope.launch {
            shown.collect { spot ->
                val w = window ?: AlertWindow(app, "traffic", Gravity.TOP or Gravity.CENTER_HORIZONTAL, rank = 1).also { window = it }
                if (spot != null && w.canShow()) w.show(AlertStyle.CARD) { TrafficCardContent() } else window?.hide()
            }
        }
    }

    /** From the phone (Astra Link), on the link's thread. */
    fun fromPhone(context: Context, r: TrafficReport) {
        val kind = TrafficKind.of(r.kind) ?: return
        scope.launch { add(context, kind, r.text, sourceName(r.source), r.distanceM, r.lat, r.lng, r.bearing, reportKey = r.reportKey, canConfirm = r.canConfirm) }
    }

    /** From background live traffic feed (NDW): shows modal & speaks when driving directly ahead. */
    fun fromLiveFeed(context: Context, spot: TrafficSpot) {
        scope.launch { add(context, spot.kind, spot.text, spot.source, spot.distanceM, spot.lat, spot.lng, null) }
    }

    /** A notification of a reporting app on the unit itself (Waze, or Flitsmeister when it is installed there). */
    fun fromNotification(context: Context, packageName: String, title: String, text: String) {
        if (!TrafficText.isSource(packageName)) return
        val hit = TrafficText.read("$title $text".trim()) ?: return
        scope.launch { add(context, hit.kind, listOf(title, text).filter { it.isNotBlank() }.joinToString(" · "), sourceName(packageName), hit.distanceM, null, null, null) }
    }

    /** The text on a reporting app's screen on the unit ([WazeScreen]): its report popup. Main thread. */
    fun fromScreen(context: Context, packageName: String, texts: List<String>) {
        for (t in texts) {
            val hit = TrafficText.read(t, strict = true) ?: continue
            add(context, hit.kind, t, sourceName(packageName), hit.distanceM, null, null, null)
            return
        }
    }

    /** A fixed camera close ahead ([SpeedCameras]): the card only; it says it itself when the driver wants. */
    fun camera(context: Context, ahead: CameraAhead) {
        scope.launch {
            val c = ahead.camera
            if (!RouteCorridor.onMyWay(c.lat, c.lng)) return@launch
            val spot = TrafficSpot(nextId++, TrafficKind.FIXED_CAMERA, "", "OpenStreetMap", c.lat, c.lng, ahead.distanceM, System.currentTimeMillis(), c.limitKmh)
            show(spot)
            beep(TrafficKind.FIXED_CAMERA)
        }
    }

    /** Sends the card away (a tap on it). */
    fun dismiss() {
        hideJob?.cancel()
        _shown.value = null
    }

    /** Driver confirms the hazard/camera is still there: refreshes keep-alive, forwards feedback to phone app, and closes card. */
    fun confirmSpot(id: Long) {
        val now = System.currentTimeMillis()
        val spot = _spots.value.firstOrNull { it.id == id } ?: _shown.value?.takeIf { it.id == id }
        if (spot != null && spot.reportKey.isNotBlank()) {
            PhoneLink.send(TrafficFeedback(spot.reportKey, stillThere = true))
        }
        _spots.value = _spots.value.map { if (it.id == id) it.copy(at = now) else it }
        dismiss()
    }

    /** Driver marks the hazard/camera as gone: forwards feedback to phone app, removes from map, and suppresses repeats. */
    fun removeSpot(id: Long) {
        val spot = _spots.value.firstOrNull { it.id == id } ?: _shown.value?.takeIf { it.id == id }
        if (spot != null) {
            if (spot.reportKey.isNotBlank()) {
                PhoneLink.send(TrafficFeedback(spot.reportKey, stillThere = false))
            }
            suppressed[suppressKey(spot.kind, spot.lat, spot.lng)] = System.currentTimeMillis()
        }
        _spots.value = _spots.value.filterNot { it.id == id }
        if (_shown.value?.id == id) dismiss()
    }

    private fun suppressKey(kind: TrafficKind, lat: Double?, lng: Double?): String {
        val latBucket = lat?.let { (it * 200).toInt() } ?: 0
        val lngBucket = lng?.let { (it * 200).toInt() } ?: 0
        return "${kind.group.name}:$latBucket:$lngBucket"
    }

    /** "Try it" in Settings: a mobile camera 600 m ahead, shown and said. */
    fun preview(context: Context) {
        scope.launch { add(context, TrafficKind.MOBILE_CAMERA, "Mobiele flitser", "Flitsmeister", 600, null, null, null, force = true) }
    }

    private fun add(
        context: Context, kind: TrafficKind, text: String, source: String, distanceM: Int?,
        lat: Double?, lng: Double?, bearing: Float?, force: Boolean = false,
        reportKey: String = "", canConfirm: Boolean = false
    ) {
        val now = System.currentTimeMillis()
        val where = place(lat, lng, bearing, distanceM)
        // not on the road the car is going to drive (the route, or straight ahead): no card, no
        // beep, no voice, and not on the map
        if (!force && !RouteCorridor.onMyWay(where?.first, where?.second)) {
            Log.i(TAG, "${kind.name} from $source off the route: skipped")
            return
        }
        if (!force) {
            suppressed.entries.removeIf { now - it.value >= SUPPRESS_MS }
            val sKey = suppressKey(kind, where?.first, where?.second)
            if (suppressed[sKey]?.let { now - it < SUPPRESS_MS } == true) return
        }
        val incoming = TrafficSpot(nextId++, kind, text, source, where?.first, where?.second, distanceM, now, reportKey = reportKey, canConfirm = canConfirm)
        val merged = TrafficFusion.merge(_spots.value, incoming, now, KEEP_MS, SAME_MS, SAME_M, force)
        _spots.value = merged.spots.takeLast(MAX)
        val effective = merged.resultingSpot
        if (merged.deduplicated) {
            if (_shown.value?.id == effective.id) _shown.value = effective
            return
        }
        Log.i(TAG, "${effective.kind.name} from ${effective.source} at ${effective.distanceM ?: "?"} m: ${effective.text}")
        show(effective)
        beep(effective.kind)
        if (force || SpokenEvents.isOn(context, SpokenEvent.TRAFFIC)) {
            val app = AppLanguage.wrap(context.applicationContext)
            val what = app.getString(effective.kind.label)
            val line = effective.distanceM?.let { app.getString(R.string.traffic_say_in, what, Units.current.value.shortDistance(it.toDouble())) }
                ?: app.getString(R.string.traffic_say_ahead, what)
            CarVoice.announce(line, InAppNav.locale(context), urgent = effective.kind == TrafficKind.WRONG_WAY)
        }
    }

    private fun show(spot: TrafficSpot) {
        _shown.value = spot
        hideJob?.cancel()
        hideJob = scope.launch {
            delay(if (spot.kind == TrafficKind.WRONG_WAY) SHOW_MS * 2 else SHOW_MS)
            if (_shown.value?.id == spot.id) _shown.value = null
        }
    }

    /**
     * Where the report is: [distanceM] ahead of where the phone was (its
     * [lat]/[lng] and course), else ahead of the car; null with no position.
     */
    private fun place(lat: Double?, lng: Double?, bearing: Float?, distanceM: Int?): Pair<Double, Double>? {
        val car = LocationFeed.location.value
        val fromLat = lat ?: car?.latitude ?: return null
        val fromLng = lng ?: car?.longitude ?: return null
        val course = bearing ?: car?.takeIf { it.hasBearing() }?.bearing
        val d = distanceM ?: 0
        if (course == null || d <= 0) return fromLat to fromLng
        val r = 6_371_000.0
        val br = Math.toRadians(course.toDouble())
        val la1 = Math.toRadians(fromLat)
        val lo1 = Math.toRadians(fromLng)
        val ad = d / r
        val la2 = Math.asin(Math.sin(la1) * Math.cos(ad) + Math.cos(la1) * Math.sin(ad) * Math.cos(br))
        val lo2 = lo1 + Math.atan2(Math.sin(br) * Math.sin(ad) * Math.cos(la1), Math.cos(ad) - Math.sin(la1) * Math.sin(la2))
        return Math.toDegrees(la2) to Math.toDegrees(lo2)
    }

    /** A short tone with the card: two for the cameras and the police, a long one for a wrong-way driver. */
    private fun beep(kind: TrafficKind) {
        val t = tones ?: runCatching { ToneGenerator(AudioManager.STREAM_MUSIC, 80) }.getOrNull()?.also { tones = it } ?: return
        runCatching {
            when {
                kind == TrafficKind.WRONG_WAY -> t.startTone(ToneGenerator.TONE_CDMA_EMERGENCY_RINGBACK, 900)
                kind.enforcement -> t.startTone(ToneGenerator.TONE_PROP_BEEP2, 260)
                else -> t.startTone(ToneGenerator.TONE_PROP_ACK, 200)
            }
        }
    }

    fun sourceName(packageName: String): String = when {
        packageName == "com.waze" -> "Waze"
        "flitsmeister" in packageName.lowercase() -> "Flitsmeister"
        "blitzer" in packageName.lowercase() -> "Blitzer.de"
        "coyote" in packageName.lowercase() -> "Coyote"
        "radarbot" in packageName.lowercase() -> "Radarbot"
        else -> packageName
    }
}

@get:StringRes
internal val TrafficKind.label: Int
    get() = when (this) {
        TrafficKind.SECTION -> R.string.traffic_section
        TrafficKind.MOBILE_CAMERA -> R.string.traffic_mobile_camera
        TrafficKind.RED_LIGHT -> R.string.traffic_red_light
        TrafficKind.FIXED_CAMERA -> R.string.traffic_fixed_camera
        TrafficKind.POLICE -> R.string.traffic_police
        TrafficKind.WRONG_WAY -> R.string.traffic_wrong_way
        TrafficKind.EMERGENCY -> R.string.traffic_emergency
        TrafficKind.ACCIDENT -> R.string.traffic_accident
        TrafficKind.HAZARD -> R.string.traffic_hazard
        TrafficKind.ROADWORKS -> R.string.traffic_roadworks
        TrafficKind.CLOSURE -> R.string.traffic_closure
        TrafficKind.JAM -> R.string.traffic_jam
    }

internal val TrafficKind.icon: ImageVector
    get() = when (this) {
        TrafficKind.SECTION -> Icons.Filled.Speed
        TrafficKind.MOBILE_CAMERA -> Icons.Filled.Videocam
        TrafficKind.RED_LIGHT -> Icons.Filled.Traffic
        TrafficKind.FIXED_CAMERA -> Icons.Filled.PhotoCamera
        TrafficKind.POLICE -> Icons.Filled.LocalPolice
        TrafficKind.WRONG_WAY -> Icons.Filled.Dangerous
        TrafficKind.EMERGENCY -> Icons.Filled.MedicalServices
        TrafficKind.ACCIDENT -> Icons.Filled.CarCrash
        TrafficKind.HAZARD -> Icons.Filled.Warning
        TrafficKind.ROADWORKS -> Icons.Filled.Construction
        TrafficKind.CLOSURE -> Icons.Filled.Block
        TrafficKind.JAM -> Icons.Filled.DirectionsCar
    }

/** The report card: black, Astra red rim and glow, its icon pulsing in a red disc. A tap sends it away. */
@Composable
private fun TrafficCardContent() {
    val live by TrafficReports.shown.collectAsState()
    val spot = rememberLast(live) ?: return
    val units by Units.current.collectAsState()
    val shape = RoundedCornerShape(26.dp)
    val pulse by rememberInfiniteTransition(label = "traffic").animateFloat(
        0.35f, 1f, infiniteRepeatable(tween(700, easing = LinearEasing), RepeatMode.Reverse), label = "pulse"
    )
    Row(
        Modifier
            .padding(top = 18.dp)
            .widthIn(min = 360.dp, max = 620.dp)
            .ledGlow(shape)
            .background(Brush.verticalGradient(listOf(Color(0xFF160403), Color(0xFF000000))), shape)
            .border(1.5.dp, AstraRed.copy(alpha = 0.55f + 0.35f * pulse), shape)
            .clickable(remember { MutableInteractionSource() }, indication = null) { TrafficReports.dismiss() }
            .padding(horizontal = 22.dp, vertical = 16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier.size(64.dp).drawBehind {
                drawCircle(Brush.radialGradient(listOf(AstraRed.copy(alpha = 0.55f * pulse), Color.Transparent)), radius = size.minDimension * 0.75f)
            }.background(AstraRed, CircleShape),
            contentAlignment = Alignment.Center
        ) {
            Icon(spot.kind.icon, contentDescription = null, tint = Color.White, modifier = Modifier.size(36.dp))
        }
        Spacer(Modifier.width(18.dp))
        Column(Modifier.weight(1f, fill = false)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(
                    stringResource(spot.kind.label), color = Color.White, fontWeight = FontWeight.Black,
                    style = MaterialTheme.typography.headlineSmall, maxLines = 1, overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f, fill = false)
                )
                SourceMiniBadge(spot.source)
            }
            val sub = listOfNotNull(
                spot.limitKmh?.let { "${units.speed(it)} ${units.speedUnit}" },
                spot.source,
                spot.text.takeIf { it.isNotBlank() && it.length < 60 }
            ).joinToString("  ·  ")
            Text(sub, color = Color(0xFFBDBDBD), style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        spot.distanceM?.let {
            Spacer(Modifier.width(18.dp))
            Text(
                units.shortDistance(it.toDouble()), color = AstraRed, fontWeight = FontWeight.Black,
                style = MaterialTheme.typography.headlineMedium
            )
        }
        Spacer(Modifier.width(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier
                    .background(Color(0xFF1E3A24), CircleShape)
                    .border(1.dp, Color(0xFF34A853), CircleShape)
                    .clickable { TrafficReports.confirmSpot(spot.id) }
                    .padding(horizontal = 12.dp, vertical = 9.dp)
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(5.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Filled.ThumbUp, contentDescription = "Nog daar", tint = Color(0xFF6DD58C), modifier = Modifier.size(16.dp))
                    Text("Nog daar", color = Color.White, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.SemiBold)
                }
            }
            Box(
                Modifier
                    .background(Color(0xFF281010), CircleShape)
                    .border(1.dp, Color(0x55FF1A12), CircleShape)
                    .clickable { TrafficReports.removeSpot(spot.id) }
                    .padding(horizontal = 11.dp, vertical = 9.dp)
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(4.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Filled.Close, contentDescription = "Weg", tint = Color(0xFFFF8A80), modifier = Modifier.size(16.dp))
                    Text("Weg", color = Color.White, style = MaterialTheme.typography.labelMedium)
                }
            }
        }
    }
}

/**
 * Pure multi-source fusion & deduplication engine:
 * - Flitsmeister takes priority for speed cameras, average-speed zones, and police ([TrafficGroup.ENFORCEMENT]).
 * - Waze serves as the primary base for incidents, hazards, jams, roadworks, and closures.
 * - Cross-app duplicates on the same stretch of road within [sameMs] and [sameM] merge silently, while
 *   complementary groups (e.g. a Flitsmeister camera near a Waze jam/accident) both stay on the map.
 */
internal object TrafficFusion {
    data class Result(val spots: List<TrafficSpot>, val resultingSpot: TrafficSpot, val deduplicated: Boolean)

    fun merge(
        existing: List<TrafficSpot>,
        incoming: TrafficSpot,
        nowMs: Long,
        keepMs: Long = 20 * 60_000L,
        sameMs: Long = 90_000L,
        sameM: Double = 550.0,
        force: Boolean = false
    ): Result {
        val active = existing.filter { nowMs - it.at < keepMs }
        if (force) return Result(active + incoming, incoming, deduplicated = false)

        val inGroup = incoming.kind.group
        val same = active.firstOrNull { prev ->
            prev.kind.group == inGroup &&
                nowMs - prev.at < sameMs &&
                sameStretch(prev, incoming, sameM)
        } ?: return Result(active + incoming, incoming, deduplicated = false)

        val prevRank = TrafficKind.sourcePriority(same.source, same.kind)
        val inRank = TrafficKind.sourcePriority(incoming.source, incoming.kind)
        val combinedSource = TrafficKind.combineSources(same.source, incoming.source)
        val upgraded = if (inRank > prevRank) {
            same.copy(
                kind = incoming.kind,
                source = combinedSource,
                text = incoming.text.ifBlank { same.text },
                distanceM = incoming.distanceM ?: same.distanceM,
                lat = incoming.lat ?: same.lat,
                lng = incoming.lng ?: same.lng,
                at = maxOf(same.at, incoming.at),
                reportKey = incoming.reportKey.ifBlank { same.reportKey },
                canConfirm = incoming.canConfirm || same.canConfirm
            )
        } else {
            same.copy(
                source = combinedSource,
                distanceM = incoming.distanceM ?: same.distanceM,
                text = same.text.ifBlank { incoming.text },
                lat = same.lat ?: incoming.lat,
                lng = same.lng ?: incoming.lng,
                at = maxOf(same.at, incoming.at),
                reportKey = incoming.reportKey.ifBlank { same.reportKey },
                canConfirm = incoming.canConfirm || same.canConfirm
            )
        }
        return Result(active.map { if (it.id == same.id) upgraded else it }, upgraded, deduplicated = true)
    }

    private fun sameStretch(a: TrafficSpot, b: TrafficSpot, sameM: Double): Boolean {
        if (a.lat != null && a.lng != null && b.lat != null && b.lng != null) {
            return metresBetween(a.lat, a.lng, b.lat, b.lng) <= sameM
        }
        val da = a.distanceM
        val db = b.distanceM
        return da == null || db == null || kotlin.math.abs(da - db) <= 350
    }
}

/** Compact colored app-source indicator badge (W = Waze, FM = Flitsmeister, W + FM = corroborated, NDW, OSM). */
@Composable
private fun SourceMiniBadge(source: String) {
    val s = source.lowercase()
    val isWaze = "waze" in s
    val isFlits = "flitsmeister" in s
    Row(horizontalArrangement = Arrangement.spacedBy(4.dp), verticalAlignment = Alignment.CenterVertically) {
        if (isWaze) AppTagChip("W", Color(0xFF19B5FE))
        if (isFlits) AppTagChip("FM", Color(0xFF007BFF))
        if (!isWaze && !isFlits) {
            val (tag, tint) = when {
                "ndw" in s -> "NDW" to Color(0xFFFFA000)
                "osm" in s || "openstreetmap" in s -> "OSM" to AstraRed
                else -> source.take(4).uppercase() to Color(0xFF6E737D)
            }
            AppTagChip(tag, tint)
        }
    }
}

@Composable
private fun AppTagChip(tag: String, tint: Color) {
    Box(
        Modifier
            .background(tint.copy(alpha = 0.22f), CircleShape)
            .border(1.dp, tint.copy(alpha = 0.85f), CircleShape)
            .padding(horizontal = 7.dp, vertical = 2.dp)
    ) {
        Text(tag, color = Color.White, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.ExtraBold)
    }
}

/**
 * The reports and the fixed cameras on the map: a glowing red disc with the
 * report's icon each, drawn above the roads and the car's route.
 */
internal object TrafficMap {
    private const val SOURCE = "astra-traffic"
    private const val LAYER = "astra-traffic-layer"
    private const val LINES_SOURCE = "astra-traffic-lines"
    private const val LINES_LAYER = "astra-traffic-lines-layer"
    private const val OSM = "OSM"

    /** The marker bitmaps, one per kind and one for a fixed OSM camera, drawn from the icons. */
    @Composable
    fun rememberMarkers(): Map<String, Bitmap> {
        val density = LocalDensity.current
        val painters = TrafficKind.entries.map { it.name to rememberVectorPainter(it.icon) } + (OSM to rememberVectorPainter(Icons.Filled.CameraAlt))
        return remember(density) {
            val px = with(density) { 46.dp.roundToPx() }
            painters.associate { (name, painter) -> name to marker(painter, density, px, name == OSM) }
        }
    }

    private fun marker(painter: VectorPainter, density: androidx.compose.ui.unit.Density, px: Int, osm: Boolean): Bitmap {
        val img = ImageBitmap(px, px)
        val canvas = androidx.compose.ui.graphics.Canvas(img)
        CanvasDrawScope().draw(density, LayoutDirection.Ltr, canvas, Size(px.toFloat(), px.toFloat())) {
            val c = Offset(size.width / 2, size.height / 2)
            val r = size.minDimension / 2
            drawCircle(Brush.radialGradient(listOf(AstraRed.copy(alpha = 0.6f), Color.Transparent), c, r), r, c)
            val disc = r * 0.62f
            drawCircle(if (osm) Color(0xFF0A0202) else AstraRed, disc, c)
            drawCircle(if (osm) AstraRed else Color.White.copy(alpha = 0.85f), disc, c, style = Stroke(r * 0.07f))
            val g = disc * 1.15f
            translate(c.x - g / 2, c.y - g / 2) {
                with(painter) { draw(Size(g, g), colorFilter = ColorFilter.tint(Color.White)) }
            }
        }
        return img.asAndroidBitmap()
    }

    /** Adds the images, the source and the layer to a style just loaded. */
    fun install(style: Style, markers: Map<String, Bitmap>) {
        runCatching {
            if (style.getSource(LINES_SOURCE) == null) style.addSource(GeoJsonSource(LINES_SOURCE))
            if (style.getLayer(LINES_LAYER) == null) {
                style.addLayer(
                    LineLayer(LINES_LAYER, LINES_SOURCE).withProperties(
                        PropertyFactory.lineCap(Property.LINE_CAP_ROUND),
                        PropertyFactory.lineJoin(Property.LINE_JOIN_ROUND),
                        PropertyFactory.lineColor(
                            Expression.match(
                                Expression.get("kind"),
                                Expression.color(android.graphics.Color.parseColor("#FF1A12")),
                                Expression.stop("JAM", Expression.color(android.graphics.Color.parseColor("#FFA000"))),
                                Expression.stop("ROADWORKS", Expression.color(android.graphics.Color.parseColor("#FF5500"))),
                                Expression.stop("CLOSURE", Expression.color(android.graphics.Color.parseColor("#FF1A12"))),
                                Expression.stop("ACCIDENT", Expression.color(android.graphics.Color.parseColor("#FF1A12")))
                            )
                        ),
                        PropertyFactory.lineWidth(
                            Expression.interpolate(
                                Expression.linear(), Expression.zoom(),
                                Expression.stop(9, 2.5f), Expression.stop(14, 5.0f), Expression.stop(18, 8.0f)
                            )
                        ),
                        PropertyFactory.lineOpacity(0.85f)
                    )
                )
            }
            markers.forEach { (name, bmp) -> style.addImage("traffic-$name", bmp) }
            if (style.getSource(SOURCE) == null) style.addSource(GeoJsonSource(SOURCE))
            if (style.getLayer(LAYER) == null) {
                style.addLayer(
                    SymbolLayer(LAYER, SOURCE).withProperties(
                        PropertyFactory.iconImage(Expression.concat(Expression.literal("traffic-"), Expression.get("icon"))),
                        PropertyFactory.iconAllowOverlap(true),
                        PropertyFactory.iconIgnorePlacement(true),
                        PropertyFactory.iconSize(
                            Expression.interpolate(Expression.linear(), Expression.zoom(),
                                Expression.stop(8, 0.45f), Expression.stop(13, 0.8f), Expression.stop(17, 1.1f))
                        )
                    )
                )
            }
            update(style, TrafficReports.spots.value, SpeedCameras.nearby.value, LiveTrafficFeed.incidents.value, LiveTrafficFeed.lines.value)
        }.onFailure { Log.w("TrafficMap", "not drawn: ${it.message}") }
    }

    /** The reports, live incidents, traffic lines, and fixed cameras as they are now. */
    fun update(
        style: Style,
        spots: List<TrafficSpot>,
        cameras: List<SpeedCamera>,
        liveIncidents: List<TrafficSpot> = emptyList(),
        liveLines: List<LiveTrafficLine> = emptyList()
    ) {
        val lineSrc = style.getSourceAs<GeoJsonSource>(LINES_SOURCE)
        if (lineSrc != null) {
            val lineFeatures = liveLines.mapNotNull { line ->
                if (line.points.size < 2) null
                else Feature.fromGeometry(
                    LineString.fromLngLats(line.points.map { Point.fromLngLat(it.second, it.first) })
                ).apply { addStringProperty("kind", line.kind.name) }
            }
            runCatching { lineSrc.setGeoJson(FeatureCollection.fromFeatures(lineFeatures)) }
        }
        val src = style.getSourceAs<GeoJsonSource>(SOURCE) ?: return
        val features = ArrayList<Feature>(spots.size + cameras.size + liveIncidents.size)
        cameras.forEach { c ->
            features += Feature.fromGeometry(Point.fromLngLat(c.lng, c.lat)).apply { addStringProperty("icon", OSM) }
        }
        val car = LocationFeed.location.value
        (spots + liveIncidents).forEach { s ->
            if (s.lat == null || s.lng == null || s.source == "OpenStreetMap") return@forEach
            if (car != null && car.passed(s)) return@forEach
            features += Feature.fromGeometry(Point.fromLngLat(s.lng, s.lat)).apply { addStringProperty("icon", s.kind.name) }
        }
        runCatching { src.setGeoJson(FeatureCollection.fromFeatures(features)) }
    }
}

/** Whether the car at this fix has passed [spot]: it is behind, and off the map. */
internal fun Location.passed(spot: TrafficSpot): Boolean {
    val lat = spot.lat ?: return false
    val lng = spot.lng ?: return false
    if (!hasBearing()) return false
    val to = Location("spot").apply { latitude = lat; longitude = lng }
    val diff = Math.abs(((bearingTo(to) - bearing + 540) % 360) - 180)
    return diff > 100 && distanceTo(to) > 300
}
