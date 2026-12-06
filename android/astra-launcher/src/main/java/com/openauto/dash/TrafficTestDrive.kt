package com.openauto.dash

import android.content.Context
import android.location.Location
import android.location.LocationManager
import android.os.SystemClock
import android.util.Log
import com.openauto.dash.link.TrafficReport
import com.openauto.dash.vehicle.Indicators
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Source
import com.openauto.dash.vehicle.SourceKind
import com.openauto.dash.vehicle.Vehicle
import kotlin.math.abs
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.maplibre.geojson.Point
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.sin
import kotlin.random.Random

/**
 * 1-tap simulated test drive on a random nearby road (Valhalla route when online,
 * or synthetic loop offline) so the driver can safely verify Waze, Flitsmeister,
 * `W + FM` corroboration badges, OSM cameras, NDW closures, spoken prompts,
 * `"Nog daar / Weg"` popups, and `TrafficDetour` bypass suggestions while parked.
 */
internal object TrafficTestDrive {
    private const val TAG = "TrafficTestDrive"
    private const val TICK_MS = 250L
    private const val STEP_M = 5.5 // ~79 km/h (22 m/s) across 250 ms ticks -> exercises highway smart polling too.
    private const val DEMO_SPEED_KMH = 79.0

    internal data class Sample(val lat: Double, val lng: Double, val headingDeg: Float)

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val bus = Vehicle.bus.register(Source("test_drive", SourceKind.DEMO, "Testrit"))

    private val _active = MutableStateFlow(false)
    val active: StateFlow<Boolean> = _active.asStateFlow()
    val isRunning: Boolean get() = _active.value

    private var job: Job? = null
    private var savedLoc: Location? = null
    private var savedTrip: TripState = TripState()
    private var savedHeading: Float? = null

    fun toggle(context: Context) {
        if (isRunning) stop() else start(context)
    }

    fun start(context: Context) {
        if (isRunning) return
        val app = context.applicationContext
        savedLoc = LocationFeed.location.value
        savedTrip = LocationFeed.trip.value
        savedHeading = LocationFeed.headingDeg.value
        _active.value = true
        bus.up(true)

        job = scope.launch {
            try {
                val baseLat = savedLoc?.latitude ?: LastMapCamera.load(app)?.latitude ?: 51.5650
                val baseLng = savedLoc?.longitude ?: LastMapCamera.load(app)?.longitude ?: 5.0650
                val randomBearing = Random.nextDouble(0.0, 360.0)
                val destLatLng = offsetLatLng(baseLat, baseLng, randomBearing, 2_600.0)
                val origin = Point.fromLngLat(baseLng, baseLat)
                val dest = Point.fromLngLat(destLatLng.second, destLatLng.first)

                val valhalla = withContext(Dispatchers.IO) {
                    runCatching { valhallaRoute(origin, dest, InAppNav.locale(app).language) }.getOrNull()
                }
                val route = valhalla?.routes?.firstOrNull()
                val rawPts = route?.geometry?.let { g -> runCatching { Polyline.decode(g, 6) }.getOrNull() }
                    ?.takeIf { it.size >= 2 }
                    ?: syntheticLoop(baseLat, baseLng, randomBearing)

                if (route != null) {
                    InAppNav.start(app, route, dest, "Testrit · random weg")
                }
                val path = resamplePath(rawPts, STEP_M)
                if (path.size < 20) {
                    stop()
                    return@launch
                }

                // Trigger timed real-pipeline events along the driven road (~36s total trip at 250ms ticks).
                val fired = HashSet<Int>()
                var idx = 0
                var currentKmh = 32.0
                while (isActive && idx < path.size) {
                    val s = path[idx]
                    val lookIdx = minOf(idx + 8, path.lastIndex)
                    val deltaYaw = ((path[lookIdx].headingDeg - s.headingDeg + 540f) % 360f) - 180f
                    val absCurve = abs(deltaYaw)
                    val targetKmh = when {
                        absCurve >= 40f -> 38.0
                        absCurve >= 18f -> 52.0
                        else -> DEMO_SPEED_KMH
                    }
                    val prevKmh = currentKmh
                    currentKmh += (targetKmh - currentKmh).coerceIn(-6.5, 4.5)
                    val braking = (targetKmh < prevKmh - 4.0) || (absCurve >= 28f && currentKmh > targetKmh + 2.0)

                    val fix = Location(LocationManager.GPS_PROVIDER).apply {
                        latitude = s.lat
                        longitude = s.lng
                        speed = (currentKmh / 3.6).toFloat()
                        bearing = s.headingDeg
                        accuracy = 4f
                        time = System.currentTimeMillis()
                        elapsedRealtimeNanos = SystemClock.elapsedRealtimeNanos()
                    }
                    LocationFeed.demoWrite(fix, savedTrip, s.headingDeg)
                    bus.put(K.GPS_SPEED, currentKmh)
                    bus.put(K.VEHICLE_SPEED, currentKmh, ttlMs = 3_000)
                    bus.put(K.BRAKE, braking)
                    if (absCurve >= 18f) {
                        bus.put(K.INDICATORS, Indicators(left = deltaYaw < 0f, right = deltaYaw > 0f))
                    } else {
                        bus.put(K.INDICATORS, Indicators(left = false, right = false))
                    }

                    // Scenario 1 (t ~ 2s): Waze Police ahead
                    if (idx == 8 && fired.add(1)) {
                        val ahead = path[minOf(idx + 80, path.lastIndex)]
                        TrafficReports.fromPhone(
                            app,
                            TrafficReport(
                                source = "com.waze",
                                kind = "POLICE",
                                text = "Politie verderop · Testrit",
                                distanceM = 450,
                                lat = ahead.lat,
                                lng = ahead.lng,
                                bearing = ahead.headingDeg,
                                at = System.currentTimeMillis()
                            )
                        )
                    }
                    // Scenario 2 (t ~ 4.5s): Flitsmeister Mobile Camera at SAME stretch -> merges into "Waze + Flitsmeister"
                    if (idx == 18 && fired.add(2)) {
                        val ahead = path[minOf(idx + 70, path.lastIndex)]
                        TrafficReports.fromPhone(
                            app,
                            TrafficReport(
                                source = "nl.flitsmeister",
                                kind = "MOBILE_CAMERA",
                                text = "Mobiele flitser · Testrit",
                                distanceM = 380,
                                lat = ahead.lat,
                                lng = ahead.lng,
                                bearing = ahead.headingDeg,
                                at = System.currentTimeMillis(),
                                reportKey = "test:fm1",
                                canConfirm = true
                            )
                        )
                    }
                    // Scenario 3 (t ~ 11s): OpenStreetMap fixed camera 80 km/h
                    if (idx == 44 && fired.add(3)) {
                        val ahead = path[minOf(idx + 60, path.lastIndex)]
                        TrafficReports.camera(
                            app,
                            CameraAhead(SpeedCamera(ahead.lat, ahead.lng, limitKmh = 80), 350)
                        )
                    }
                    // Scenario 3b (t ~ 14s): Flitsmeister Emergency vehicle approaching -> Astra Drive emergency lane guide
                    if (idx == 56 && fired.add(6)) {
                        val ahead = path[minOf(idx + 50, path.lastIndex)]
                        TrafficReports.fromPhone(
                            app,
                            TrafficReport(
                                source = "nl.flitsmeister",
                                kind = "EMERGENCY",
                                text = "Hulpdienst nadert (Ambulance) · Testrit",
                                distanceM = 280,
                                lat = ahead.lat,
                                lng = ahead.lng,
                                bearing = ahead.headingDeg,
                                at = System.currentTimeMillis()
                            )
                        )
                    }
                    // Scenario 4 (t ~ 17.5s): Waze Accident popup
                    if (idx == 70 && fired.add(4)) {
                        val ahead = path[minOf(idx + 80, path.lastIndex)]
                        TrafficReports.fromPhone(
                            app,
                            TrafficReport(
                                source = "com.waze",
                                kind = "ACCIDENT",
                                text = "Ongeval rechterstrook · Testrit",
                                distanceM = 450,
                                lat = ahead.lat,
                                lng = ahead.lng,
                                bearing = ahead.headingDeg,
                                at = System.currentTimeMillis()
                            )
                        )
                    }
                    // Scenario 5 (t ~ 23.5s): NDW Live closure on remaining route ahead -> triggers TrafficDetour bypass offer
                    if (idx == 94 && fired.add(5)) {
                        val blocker = path[minOf(idx + 120, path.lastIndex)]
                        val spot = TrafficSpot(
                            id = 999_002L,
                            kind = com.openauto.dash.link.TrafficKind.CLOSURE,
                            text = "Weg afgesloten · Testrit",
                            source = "NDW Live",
                            lat = blocker.lat,
                            lng = blocker.lng,
                            distanceM = 650,
                            at = System.currentTimeMillis()
                        )
                        TrafficReports.fromLiveFeed(app, spot)
                    }

                    idx++
                    delay(TICK_MS)
                }
            } catch (e: Exception) {
                Log.w(TAG, "test drive aborted: ${e.message}")
            } finally {
                cleanup()
            }
        }
    }

    fun stop() {
        job?.cancel()
        job = null
        cleanup()
    }

    private fun cleanup() {
        if (!_active.value) return
        _active.value = false
        bus.clear()
        bus.up(false)
        InAppNav.stop()
        TrafficDetour.dismiss()
        TrafficReports.dismiss()
        LocationFeed.demoWrite(savedLoc, savedTrip, savedHeading)
    }

    internal fun offsetLatLng(lat: Double, lng: Double, bearingDeg: Double, distanceM: Double): Pair<Double, Double> {
        val r = 6_371_000.0
        val br = Math.toRadians(bearingDeg)
        val la1 = Math.toRadians(lat)
        val lo1 = Math.toRadians(lng)
        val ad = distanceM / r
        val la2 = kotlin.math.asin(sin(la1) * cos(ad) + cos(la1) * sin(ad) * cos(br))
        val lo2 = lo1 + atan2(sin(br) * sin(ad) * cos(la1), cos(ad) - sin(la1) * sin(la2))
        return Math.toDegrees(la2) to Math.toDegrees(lo2)
    }

    internal fun syntheticLoop(lat: Double, lng: Double, headingDeg: Double): List<Pair<Double, Double>> {
        val p0 = lat to lng
        val p1 = offsetLatLng(p0.first, p0.second, headingDeg, 700.0)
        val p2 = offsetLatLng(p1.first, p1.second, (headingDeg + 90.0) % 360.0, 500.0)
        val p3 = offsetLatLng(p2.first, p2.second, (headingDeg + 180.0) % 360.0, 700.0)
        val p4 = p0
        return listOf(p0, p1, p2, p3, p4)
    }

    internal fun resamplePath(pts: List<Pair<Double, Double>>, stepM: Double): List<Sample> {
        if (pts.size < 2) return emptyList()
        val out = ArrayList<Sample>(256)
        for (i in 0 until pts.lastIndex) {
            val a = pts[i]
            val b = pts[i + 1]
            val dist = metresBetween(a.first, a.second, b.first, b.second)
            if (dist < 0.5) continue
            val hd = bearingDeg(a.first, a.second, b.first, b.second)
            val steps = max(1, (dist / stepM).toInt())
            for (s in 0 until steps) {
                val f = s.toDouble() / steps
                out += Sample(a.first + (b.first - a.first) * f, a.second + (b.second - a.second) * f, hd)
            }
        }
        val last = pts.last()
        val prev = pts[pts.lastIndex - 1]
        out += Sample(last.first, last.second, bearingDeg(prev.first, prev.second, last.first, last.second))
        return out
    }

    private fun bearingDeg(lat1: Double, lng1: Double, lat2: Double, lng2: Double): Float {
        val p1 = Math.toRadians(lat1)
        val p2 = Math.toRadians(lat2)
        val dl = Math.toRadians(lng2 - lng1)
        val y = sin(dl) * cos(p2)
        val x = cos(p1) * sin(p2) - sin(p1) * cos(p2) * cos(dl)
        return ((Math.toDegrees(atan2(y, x)) + 360.0) % 360.0).toFloat()
    }
}
