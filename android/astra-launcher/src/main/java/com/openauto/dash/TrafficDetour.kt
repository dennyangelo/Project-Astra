package com.openauto.dash

import android.content.Context
import android.os.SystemClock
import android.util.Log
import com.openauto.dash.link.TrafficKind
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.launch
import org.maplibre.geojson.Point
import org.maplibre.navigation.core.models.DirectionsRoute

/**
 * Lightweight background route-detour monitor: when [InAppNav] is guiding along a route
 * and a live closure, accident, or jam from [LiveTrafficFeed] or [TrafficReports] intersects
 * the remaining route ahead, requests a bypass route from Valhalla (`exclude_locations`) and
 * offers a one-tap detour on the map + short spoken alert.
 */
internal object TrafficDetour {
    private const val TAG = "TrafficDetour"
    private const val CHECK_COOLDOWN_MS = 90_000L

    data class Offer(
        val reason: TrafficSpot,
        val deltaMinutes: Int,
        val route: DirectionsRoute,
        val destination: Point,
        val destName: String?,
        val blockerKey: String
    )

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private var started = false
    private var job: Job? = null
    private var checking = false
    private val checkedAt = HashMap<String, Long>()
    private val dismissedKeys = HashSet<String>()

    private val _offer = MutableStateFlow<Offer?>(null)
    val offer: StateFlow<Offer?> = _offer.asStateFlow()

    fun start(context: Context) {
        if (started) return
        started = true
        val app = context.applicationContext
        job = scope.launch {
            combine(
                InAppNav.guidance,
                LocationFeed.location,
                LiveTrafficFeed.incidents,
                TrafficReports.spots
            ) { guidance, loc, ndw, reports ->
                Quad(guidance, loc, ndw, reports)
            }.collect { (guidance, loc, ndw, reports) ->
                if (guidance == null || guidance.arrived || loc == null) {
                    if (_offer.value != null) _offer.value = null
                    return@collect
                }
                val pts = runCatching {
                    guidance.route.geometry?.let { Polyline.decode(it, 6) }
                }.getOrNull().orEmpty()
                if (pts.size < 2) return@collect

                val blocker = findBlockerAhead(pts, loc.latitude, loc.longitude, ndw + reports) ?: return@collect
                val blockerLat = blocker.lat ?: return@collect
                val blockerLng = blocker.lng ?: return@collect
                val key = blockerKey(blocker)
                if (key in dismissedKeys) return@collect
                if (_offer.value?.blockerKey == key) return@collect

                val now = SystemClock.elapsedRealtime()
                val prevCheck = checkedAt[key]
                if (checking || (prevCheck != null && now - prevCheck < CHECK_COOLDOWN_MS)) return@collect
                checkedAt[key] = now
                checking = true

                scope.launch(Dispatchers.IO) {
                    try {
                        val origin = Point.fromLngLat(loc.longitude, loc.latitude)
                        val exclude = Point.fromLngLat(blockerLng, blockerLat)
                        val resp = valhallaRoute(
                            origin = origin,
                            dest = guidance.destination,
                            language = InAppNav.locale(app).language,
                            excludeLocations = listOf(exclude)
                        )
                        val alt = resp.routes.firstOrNull() ?: return@launch
                        val altPts = runCatching {
                            alt.geometry?.let { Polyline.decode(it, 6) }
                        }.getOrNull().orEmpty()
                        if (!routeAvoidsPoint(altPts, blockerLat, blockerLng)) return@launch

                        val oldDur = guidance.route.duration
                        val altDur = alt.duration
                        val deltaMin = if (oldDur > 0.0 && altDur > 0.0) {
                            ((altDur - oldDur) / 60.0).toInt()
                        } else 0
                        if (blocker.kind != TrafficKind.CLOSURE && deltaMin > 5) return@launch

                        val newOffer = Offer(
                            reason = blocker,
                            deltaMinutes = deltaMin,
                            route = alt,
                            destination = guidance.destination,
                            destName = guidance.name,
                            blockerKey = key
                        )
                        _offer.value = newOffer
                        val what = app.getString(blocker.kind.label)
                        CarVoice.announce(
                            "$what op de route, omleiding beschikbaar",
                            InAppNav.locale(app),
                            urgent = blocker.kind == TrafficKind.CLOSURE
                        )
                    } catch (e: Exception) {
                        Log.w(TAG, "detour route lookup failed: ${e.message}")
                    } finally {
                        checking = false
                    }
                }
            }
        }
    }

    fun accept(context: Context) {
        val cur = _offer.value ?: return
        dismissedKeys += cur.blockerKey
        _offer.value = null
        scope.launch(Dispatchers.Main) {
            InAppNav.start(context, cur.route, cur.destination, cur.destName)
        }
    }

    fun dismiss() {
        _offer.value?.let { dismissedKeys += it.blockerKey }
        _offer.value = null
    }

    internal fun findBlockerAhead(
        routePts: List<Pair<Double, Double>>,
        hereLat: Double,
        hereLng: Double,
        hazards: List<TrafficSpot>,
        minAheadM: Double = 250.0,
        maxAheadM: Double = 18_000.0,
        corridorM: Double = 120.0
    ): TrafficSpot? {
        if (routePts.size < 2 || hazards.isEmpty()) return null
        val progress = RouteProgress(routePts)
        val carIdx = nearestIndex(routePts, hereLat, hereLng)
        var best: TrafficSpot? = null
        var bestDist = Double.MAX_VALUE
        for (spot in hazards) {
            if (spot.kind != TrafficKind.CLOSURE && spot.kind != TrafficKind.ACCIDENT && spot.kind != TrafficKind.JAM) continue
            val slat = spot.lat ?: continue
            val slng = spot.lng ?: continue
            val distFromCar = metresBetween(hereLat, hereLng, slat, slng)
            if (distFromCar < minAheadM || distFromCar > maxAheadM) continue
            val hitIdx = nearestIndex(routePts, slat, slng)
            if (hitIdx <= carIdx) continue
            val off = metresBetween(routePts[hitIdx].first, routePts[hitIdx].second, slat, slng)
            if (off <= corridorM && distFromCar < bestDist) {
                bestDist = distFromCar
                best = spot
            }
        }
        return if (progress.lengthM > 0.0) best else null
    }

    internal fun routeAvoidsPoint(
        routePts: List<Pair<Double, Double>>,
        lat: Double,
        lng: Double,
        clearanceM: Double = 160.0
    ): Boolean {
        if (routePts.size < 2) return false
        val idx = nearestIndex(routePts, lat, lng)
        return metresBetween(routePts[idx].first, routePts[idx].second, lat, lng) > clearanceM
    }

    private fun nearestIndex(pts: List<Pair<Double, Double>>, lat: Double, lng: Double): Int {
        var bestIdx = 0
        var bestD = Double.MAX_VALUE
        for (i in pts.indices) {
            val d = metresBetween(pts[i].first, pts[i].second, lat, lng)
            if (d < bestD) {
                bestD = d
                bestIdx = i
            }
        }
        return bestIdx
    }

    private fun blockerKey(s: TrafficSpot): String =
        "${s.kind.name}:${((s.lat ?: 0.0) * 200).toInt()}:${((s.lng ?: 0.0) * 200).toInt()}"

    private data class Quad<A, B, C, D>(val a: A, val b: B, val c: C, val d: D)
}
