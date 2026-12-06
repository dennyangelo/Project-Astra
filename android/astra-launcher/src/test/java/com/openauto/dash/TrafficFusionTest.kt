package com.openauto.dash

import com.openauto.dash.link.TrafficKind
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class TrafficFusionTest {

    @Test
    fun flitsmeisterTakesPriorityAndCorroboratesWithWazeOnEnforcement() {
        val t0 = 1_000_000L
        val wazePolice = TrafficSpot(
            id = 1L, kind = TrafficKind.POLICE, text = "Politie verderop", source = "Waze",
            lat = 51.5600, lng = 5.0900, distanceM = 600, at = t0
        )
        val flitsCamera = TrafficSpot(
            id = 2L, kind = TrafficKind.MOBILE_CAMERA, text = "Mobiele flitser", source = "Flitsmeister",
            lat = 51.5608, lng = 5.0905, distanceM = 550, at = t0 + 4_000L,
            reportKey = "nl.flitsmeister:k1", canConfirm = true
        )

        val res = TrafficFusion.merge(listOf(wazePolice), flitsCamera, nowMs = t0 + 4_000L)
        assertTrue(res.deduplicated)
        assertEquals(1, res.spots.size)
        assertEquals("Waze + Flitsmeister", res.resultingSpot.source)
        assertEquals(TrafficKind.MOBILE_CAMERA, res.resultingSpot.kind)
        assertEquals("nl.flitsmeister:k1", res.resultingSpot.reportKey)
        assertTrue(res.resultingSpot.canConfirm)
    }

    @Test
    fun wazeRemainsBaseAndCorroboratesOnIncidentsAndFlows() {
        val t0 = 1_000_000L
        val flitsJam = TrafficSpot(
            id = 1L, kind = TrafficKind.JAM, text = "File A58", source = "Flitsmeister",
            lat = 51.5600, lng = 5.0900, distanceM = 800, at = t0
        )
        val wazeJam = TrafficSpot(
            id = 2L, kind = TrafficKind.JAM, text = "Stilstaand verkeer A58", source = "Waze",
            lat = 51.5610, lng = 5.0910, distanceM = 700, at = t0 + 5_000L
        )

        val res = TrafficFusion.merge(listOf(flitsJam), wazeJam, nowMs = t0 + 5_000L)
        assertTrue(res.deduplicated)
        assertEquals(1, res.spots.size)
        assertEquals("Waze + Flitsmeister", res.resultingSpot.source)
        assertEquals("Stilstaand verkeer A58", res.resultingSpot.text)
        assertEquals(700, res.resultingSpot.distanceM)
    }

    @Test
    fun enforcementAndFlowComplementEachOtherAtSameSpot() {
        val t0 = 1_000_000L
        val flitsCamera = TrafficSpot(
            id = 1L, kind = TrafficKind.FIXED_CAMERA, text = "Flitspaal 80", source = "Flitsmeister",
            lat = 51.5600, lng = 5.0900, distanceM = 500, at = t0
        )
        val wazeJam = TrafficSpot(
            id = 2L, kind = TrafficKind.JAM, text = "File", source = "Waze",
            lat = 51.5602, lng = 5.0902, distanceM = 480, at = t0 + 3_000L
        )

        val res = TrafficFusion.merge(listOf(flitsCamera), wazeJam, nowMs = t0 + 3_000L)
        assertFalse(res.deduplicated)
        assertEquals(2, res.spots.size)
    }
}
