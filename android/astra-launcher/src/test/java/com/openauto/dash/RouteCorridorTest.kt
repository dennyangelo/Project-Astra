package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.math.roundToLong

/** Reports only on the road the car will drive (RouteCorridor.kt). */
class RouteCorridorTest {

    /** The encoder the routing services use, precision 6, for the test's own line. */
    private fun encode(points: List<Pair<Double, Double>>): String {
        val sb = StringBuilder()
        var lastLat = 0L
        var lastLng = 0L
        fun put(v: Long) {
            var x = if (v < 0) (v shl 1).inv() else v shl 1
            while (x >= 0x20) { sb.append(((0x20 or (x and 0x1f).toInt()) + 63).toChar()); x = x shr 5 }
            sb.append((x + 63).toInt().toChar())
        }
        for ((lat, lng) in points) {
            val la = (lat * 1e6).roundToLong()
            val lo = (lng * 1e6).roundToLong()
            put(la - lastLat); put(lo - lastLng)
            lastLat = la; lastLng = lo
        }
        return sb.toString()
    }

    private val line = listOf(52.0 to 4.0, 52.0 to 4.01, 52.005 to 4.01)

    @Test
    fun decodesWhatWasEncoded() {
        val pts = RouteCorridor.decodePolyline6(encode(line))
        assertEquals(3, pts.size)
        assertEquals(52.005, pts[2][0], 1e-6)
        assertEquals(4.01, pts[2][1], 1e-6)
    }

    @Test
    fun aReportOnTheRouteCounts() {
        val pts = RouteCorridor.decodePolyline6(encode(line))
        // 11 m beside the first stretch, and on the second
        assertTrue(RouteCorridor.onRoute(pts, 52.0001, 4.005, null))
        assertTrue(RouteCorridor.onRoute(pts, 52.003, 4.0102, null))
    }

    @Test
    fun aReportOnAnotherStreetDoesNot() {
        val pts = RouteCorridor.decodePolyline6(encode(line))
        // a parallel street ~220 m north, and one well past the end
        assertFalse(RouteCorridor.onRoute(pts, 52.002, 4.005, null))
        assertFalse(RouteCorridor.onRoute(pts, 52.0, 4.03, null))
    }
}
