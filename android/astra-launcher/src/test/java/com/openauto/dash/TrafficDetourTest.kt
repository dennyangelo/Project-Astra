package com.openauto.dash

import com.openauto.dash.link.TrafficKind
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class TrafficDetourTest {

    private val route = listOf(
        51.5600 to 5.0500,
        51.5650 to 5.0500,
        51.5700 to 5.0500,
        51.5750 to 5.0500,
        51.5800 to 5.0500
    )

    @Test
    fun findsBlockerAheadAlongRouteAndIgnoresBehindOrOffCorridor() {
        val blockerAhead = TrafficSpot(
            id = 1L, kind = TrafficKind.CLOSURE, text = "Weg afgesloten", source = "NDW Live",
            lat = 51.5700, lng = 5.0503, distanceM = 1100, at = 1_000L
        )
        val blockerBehind = TrafficSpot(
            id = 2L, kind = TrafficKind.ACCIDENT, text = "Ongeluk", source = "Waze",
            lat = 51.5600, lng = 5.0500, distanceM = 500, at = 1_000L
        )
        val offRoute = TrafficSpot(
            id = 3L, kind = TrafficKind.JAM, text = "Andere weg", source = "NDW Live",
            lat = 51.5720, lng = 5.0700, distanceM = 1200, at = 1_000L
        )

        val found = TrafficDetour.findBlockerAhead(
            routePts = route,
            hereLat = 51.5645,
            hereLng = 5.0500,
            hazards = listOf(blockerBehind, offRoute, blockerAhead)
        )
        assertNotNull(found)
        assertEquals(blockerAhead.id, found?.id)

        val none = TrafficDetour.findBlockerAhead(
            routePts = route,
            hereLat = 51.5645,
            hereLng = 5.0500,
            hazards = listOf(blockerBehind, offRoute)
        )
        assertNull(none)
    }

    @Test
    fun checksWhetherAlternateRouteAvoidsBlockedPoint() {
        val bypass = listOf(
            51.5600 to 5.0500,
            51.5700 to 5.0560,
            51.5800 to 5.0500
        )
        assertTrue(TrafficDetour.routeAvoidsPoint(bypass, 51.5700, 5.0500))
        assertFalse(TrafficDetour.routeAvoidsPoint(route, 51.5700, 5.0503))
    }
}
