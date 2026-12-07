package com.openauto.dash

import android.location.Location
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.sin

/**
 * Whether a report (a speed camera, a closure, an accident) lies on the road the car is going to
 * drive. With a route that is the rest of the route; without one, the road straight ahead.
 * A report beside the route, on a crossing street or on the other carriageway behind the car is not
 * shown, not beeped and not said.
 */
internal object RouteCorridor {
    /** How far from the route line a report may be and still be on it (GPS, carriageway width). */
    private const val ON_ROUTE_M = 35.0

    private var decodedFor: String? = null
    private var line: List<DoubleArray> = emptyList()

    /** True when the car will pass ([lat], [lng]); also true when that cannot be told (no position). */
    fun onMyWay(lat: Double?, lng: Double?): Boolean {
        if (lat == null || lng == null) return true
        val car = LocationFeed.location.value
        val geometry = InAppNav.guidance.value?.takeIf { !it.arrived }?.route?.geometry
        if (!geometry.isNullOrEmpty()) {
            val pts = points(geometry)
            if (pts.size >= 2) return onRoute(pts, lat, lng, car)
        }
        return aheadOnThisRoad(car, lat, lng)
    }

    internal fun onRoute(pts: List<DoubleArray>, lat: Double, lng: Double, car: Location?): Boolean {
        // from the segment the car is on: what is behind it is not "going to pass"
        val from = car?.let { nearestSegment(pts, it.latitude, it.longitude) } ?: 0
        for (i in maxOf(1, from) until pts.size) {
            if (distanceToSegmentM(lat, lng, pts[i - 1], pts[i]) <= ON_ROUTE_M) return true
        }
        return false
    }

    /** No route: on the car's course (within a road's width of the line ahead), or right where it is. */
    internal fun aheadOnThisRoad(car: Location?, lat: Double, lng: Double): Boolean {
        if (car == null || !car.hasBearing()) return true
        val d = FloatArray(2)
        Location.distanceBetween(car.latitude, car.longitude, lat, lng, d)
        if (d[0] < 60f) return true
        val diff = abs(((d[1] - car.bearing + 540f) % 360f) - 180f)
        if (diff > 60f) return false
        val lateral = d[0] * sin(Math.toRadians(diff.toDouble()))
        return lateral <= 40.0
    }

    private fun points(geometry: String): List<DoubleArray> {
        if (geometry != decodedFor) {
            line = decodePolyline6(geometry)
            decodedFor = geometry
        }
        return line
    }

    private fun nearestSegment(pts: List<DoubleArray>, lat: Double, lng: Double): Int {
        var best = Double.MAX_VALUE
        var at = 1
        for (i in 1 until pts.size) {
            val d = distanceToSegmentM(lat, lng, pts[i - 1], pts[i])
            if (d < best) { best = d; at = i }
        }
        return at
    }

    /** Metres from a point to the segment a-b ([lat, lng] pairs); flat, fine over a few km. */
    internal fun distanceToSegmentM(lat: Double, lng: Double, a: DoubleArray, b: DoubleArray): Double {
        val k = cos(Math.toRadians(lat)) * 111_320.0
        val ax = (a[1] - lng) * k; val ay = (a[0] - lat) * 110_540.0
        val bx = (b[1] - lng) * k; val by = (b[0] - lat) * 110_540.0
        val dx = bx - ax; val dy = by - ay
        val len2 = dx * dx + dy * dy
        val t = if (len2 == 0.0) 0.0 else (-(ax * dx + ay * dy) / len2).coerceIn(0.0, 1.0)
        return hypot(ax + dx * t, ay + dy * t)
    }

    /** A Google encoded polyline at precision 6 (the routes' geometry) as [lat, lng] pairs. */
    internal fun decodePolyline6(s: String): List<DoubleArray> {
        val out = ArrayList<DoubleArray>()
        var i = 0; var lat = 0L; var lng = 0L
        while (i < s.length) {
            for (axis in 0..1) {
                var shift = 0; var result = 0L
                while (true) {
                    if (i >= s.length) return out
                    val b = s[i++].code - 63
                    result = result or ((b and 0x1f).toLong() shl shift)
                    shift += 5
                    if (b < 0x20) break
                }
                val delta = if (result and 1L != 0L) (result shr 1).inv() else result shr 1
                if (axis == 0) lat += delta else lng += delta
            }
            out += doubleArrayOf(lat / 1e6, lng / 1e6)
        }
        return out
    }
}
