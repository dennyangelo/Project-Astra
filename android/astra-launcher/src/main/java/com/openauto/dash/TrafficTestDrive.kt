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
import kotlin.math.roundToInt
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
    private const val STEP_M = 2.0
    const val DEFAULT_TARGET_KMH = 79f
    const val MAX_TARGET_KMH = 160f

    internal data class Sample(val lat: Double, val lng: Double, val headingDeg: Float)

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val bus = Vehicle.bus.register(Source("test_drive", SourceKind.DEMO, "Testrit"))

    private val _active = MutableStateFlow(false)
    val active: StateFlow<Boolean> = _active.asStateFlow()
    val isRunning: Boolean get() = _active.value

    private val _targetSpeedKmh = MutableStateFlow(DEFAULT_TARGET_KMH)
    val targetSpeedKmh: StateFlow<Float> = _targetSpeedKmh.asStateFlow()

    private val _currentSpeedKmh = MutableStateFlow(0f)
    val currentSpeedKmh: StateFlow<Float> = _currentSpeedKmh.asStateFlow()

    @Volatile private var manualSpeed = false

    /**
     * Where the test drive starts and where it goes, as typed in the settings (an address, a town,
     * a place's name): blank = from where the car is, to a random road 2.6 km away.
     */
    private const val PREFS = "astra_test_drive"
    fun startText(context: Context): String = prefs(context).getString("from", "").orEmpty()
    fun goalText(context: Context): String = prefs(context).getString("to", "").orEmpty()
    fun setFrom(context: Context, v: String) = prefs(context).edit().putString("from", v.take(120)).apply()
    fun setTo(context: Context, v: String) = prefs(context).edit().putString("to", v.take(120)).apply()
    private fun prefs(context: Context) = context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    private val _note = MutableStateFlow("")
    /** What the last start made of the typed places ("Van Utrecht Centraal naar ..." or why not). */
    val note: StateFlow<String> = _note.asStateFlow()

    private var job: Job? = null
    private var savedLoc: Location? = null
    private var savedTrip: TripState = TripState()
    private var savedHeading: Float? = null

    fun setTargetSpeed(kmh: Float, manual: Boolean = true) {
        val clamped = kmh.coerceIn(0f, MAX_TARGET_KMH)
        if (manual) manualSpeed = true
        _targetSpeedKmh.value = clamped
    }

    internal fun stepSpeed(currentKmh: Double, targetKmh: Double): Double {
        val clampedTarget = targetKmh.coerceIn(0.0, MAX_TARGET_KMH.toDouble())
        return (currentKmh + (clampedTarget - currentKmh).coerceIn(-6.5, 4.0))
            .coerceIn(0.0, MAX_TARGET_KMH.toDouble())
    }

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
        if (kotlin.math.abs(_targetSpeedKmh.value - DEFAULT_TARGET_KMH) > 0.4f) {
            manualSpeed = true
        }
        bus.up(true)

        job = scope.launch {
            try {
                var baseLat = savedLoc?.latitude ?: LastMapCamera.load(app)?.latitude ?: 51.5650
                var baseLng = savedLoc?.longitude ?: LastMapCamera.load(app)?.longitude ?: 5.0650
                // the places typed in the settings, looked up (OpenStreetMap); one not found: as blank
                val fromText = startText(app).trim()
                val toText = goalText(app).trim()
                val fromPlace = if (fromText.isEmpty()) null else withContext(Dispatchers.IO) {
                    runCatching { PlaceSearch.find(fromText, baseLat, baseLng) }.getOrNull()
                }
                if (fromPlace != null) { baseLat = fromPlace.lat; baseLng = fromPlace.lng }
                val toPlace = if (toText.isEmpty()) null else withContext(Dispatchers.IO) {
                    runCatching { PlaceSearch.find(toText, baseLat, baseLng) }.getOrNull()
                }
                _note.value = buildString {
                    append(if (fromPlace != null) "Van ${fromPlace.name}" else if (fromText.isNotEmpty()) "\"$fromText\" niet gevonden: van de auto" else "Van de auto")
                    append(if (toPlace != null) " naar ${toPlace.name}" else if (toText.isNotEmpty()) ", \"$toText\" niet gevonden: willekeurige weg" else " naar een willekeurige weg")
                }
                val randomBearing = Random.nextDouble(0.0, 360.0)
                val destLatLng = toPlace?.let { it.lat to it.lng } ?: offsetLatLng(baseLat, baseLng, randomBearing, 2_600.0)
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
                    InAppNav.start(app, route, dest, "Testrit · " + (toPlace?.name ?: "random weg"))
                }
                val path = resamplePath(rawPts, STEP_M)
                if (path.size < 20) {
                    stop()
                    return@launch
                }
                val cumDist = cumulativeDistances(path)
                val totalDistanceM = cumDist.last()
                if (totalDistanceM <= 1.0) {
                    stop()
                    return@launch
                }

                // Trigger timed real-pipeline events along the driven road.
                val fired = HashSet<Int>()
                var distanceM = 0.0
                var idx = 0
                var currentKmh = minOf(32.0, _targetSpeedKmh.value.toDouble())
                _currentSpeedKmh.value = currentKmh.roundToInt().toFloat()
                while (isActive && distanceM < totalDistanceM) {
                    while (idx + 1 < cumDist.size && cumDist[idx + 1] <= distanceM) idx++
                    val s = path[idx]
                    val next = path[minOf(idx + 1, path.lastIndex)]
                    val segLen = cumDist[minOf(idx + 1, cumDist.lastIndex)] - cumDist[idx]
                    val frac = if (segLen > 1e-3) ((distanceM - cumDist[idx]) / segLen).coerceIn(0.0, 1.0) else 0.0
                    val lat = s.lat + (next.lat - s.lat) * frac
                    val lng = s.lng + (next.lng - s.lng) * frac

                    val lookAhead = sampleAtDistance(path, cumDist, distanceM + 44.0)
                    val deltaYaw = ((lookAhead.headingDeg - s.headingDeg + 540f) % 360f) - 180f
                    val absCurve = abs(deltaYaw)
                    val desiredKmh = _targetSpeedKmh.value.toDouble()
                    val targetKmh = if (manualSpeed) {
                        desiredKmh
                    } else {
                        when {
                            absCurve >= 40f -> minOf(desiredKmh, 38.0)
                            absCurve >= 18f -> minOf(desiredKmh, 52.0)
                            else -> desiredKmh
                        }
                    }
                    val prevKmh = currentKmh
                    currentKmh = stepSpeed(currentKmh, targetKmh)
                    _currentSpeedKmh.value = currentKmh.roundToInt().toFloat()
                    val braking = (currentKmh > targetKmh + 2.5) ||
                        (!manualSpeed && (targetKmh < prevKmh - 4.0 || (absCurve >= 28f && currentKmh > targetKmh + 2.0)))

                    val fix = Location(LocationManager.GPS_PROVIDER).apply {
                        latitude = lat
                        longitude = lng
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

                    // Scenario 1 (~44 m): Waze Police ahead
                    if (distanceM >= 44.0 && fired.add(1)) {
                        val ahead = sampleAtDistance(path, cumDist, distanceM + 440.0)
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
                    // Scenario 2 (~99 m): Flitsmeister Mobile Camera at SAME stretch -> merges into "Waze + Flitsmeister"
                    if (distanceM >= 99.0 && fired.add(2)) {
                        val ahead = sampleAtDistance(path, cumDist, distanceM + 385.0)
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
                    // Scenario 3 (~242 m): OpenStreetMap fixed camera 80 km/h
                    if (distanceM >= 242.0 && fired.add(3)) {
                        val ahead = sampleAtDistance(path, cumDist, distanceM + 330.0)
                        TrafficReports.camera(
                            app,
                            CameraAhead(SpeedCamera(ahead.lat, ahead.lng, limitKmh = 80), 350)
                        )
                    }
                    // Scenario 3b (~308 m): Flitsmeister Emergency vehicle approaching -> Astra Drive emergency lane guide
                    if (distanceM >= 308.0 && fired.add(6)) {
                        val ahead = sampleAtDistance(path, cumDist, distanceM + 275.0)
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
                    // Scenario 4 (~385 m): Waze Accident popup
                    if (distanceM >= 385.0 && fired.add(4)) {
                        val ahead = sampleAtDistance(path, cumDist, distanceM + 440.0)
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
                    // Scenario 5 (~517 m): NDW Live closure on remaining route ahead -> triggers TrafficDetour bypass offer
                    if (distanceM >= 517.0 && fired.add(5)) {
                        val blocker = sampleAtDistance(path, cumDist, distanceM + 660.0)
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

                    distanceM += (currentKmh / 3.6) * (TICK_MS / 1000.0)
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
        _currentSpeedKmh.value = 0f
        manualSpeed = false
        if (!_active.value) return
        _active.value = false
        bus.clear()
        bus.up(false)
        InAppNav.stop()
        TrafficDetour.dismiss()
        TrafficReports.dismiss()
        LocationFeed.demoWrite(savedLoc, savedTrip, savedHeading)
    }

    private fun cumulativeDistances(path: List<Sample>): DoubleArray {
        val out = DoubleArray(path.size)
        for (i in 1 until path.size) {
            out[i] = out[i - 1] + metresBetween(path[i - 1].lat, path[i - 1].lng, path[i].lat, path[i].lng)
        }
        return out
    }

    private fun sampleAtDistance(path: List<Sample>, cumDist: DoubleArray, targetM: Double): Sample {
        if (targetM <= 0.0) return path.first()
        if (targetM >= cumDist.last()) return path.last()
        val found = cumDist.binarySearch(targetM)
        val idx = if (found >= 0) found else (-found - 2).coerceIn(0, path.lastIndex)
        return path[idx]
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
