package com.openauto.dash.companion

import com.openauto.dash.link.TrafficKind
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class HeadlessTrafficEngineTest {
    @Test
    fun smartPollScalesWithVehicleSpeed() {
        assertEquals(30_000L, HeadlessTrafficEngine.smartPollMs(28f)) // ~100 km/h highway
        assertEquals(60_000L, HeadlessTrafficEngine.smartPollMs(12f)) // ~43 km/h city
        assertEquals(90_000L, HeadlessTrafficEngine.smartPollMs(0.5f)) // stationary
    }

    @Test
    fun boundingBoxCoversTwoAndHalfKilometers() {
        val box = HeadlessTrafficEngine.boundingBox(52.0907, 5.1214, 2_500.0)
        val latSpan = HeadlessTrafficEngine.haversineMeters(box.south, 5.1214, box.north, 5.1214)
        val lngSpan = HeadlessTrafficEngine.haversineMeters(52.0907, box.west, 52.0907, box.east)
        assertTrue(latSpan in 4_900.0..5_100.0)
        assertTrue(lngSpan in 4_900.0..5_100.0)
    }

    @Test
    fun deduplicatesAndCorroboratesWazeAndFlitsmeisterWithin150m() {
        val first = HeadlessTrafficEngine.mergeIncomingReport(
            source = "com.waze",
            kind = TrafficKind.POLICE,
            text = "Politie verderop",
            lat = 52.0907,
            lng = 5.1214,
            bearing = 90f
        )
        assertEquals("com.waze", first.first)

        // ~65 meters ahead in the same enforcement bucket -> corroborates!
        val merged = HeadlessTrafficEngine.mergeIncomingReport(
            source = "nl.flitsmeister",
            kind = TrafficKind.MOBILE_CAMERA,
            text = "Mobiele flitser A2",
            lat = 52.0912,
            lng = 5.1219,
            bearing = 90f
        )
        assertEquals("Waze + Flitsmeister", merged.first)
        assertEquals(TrafficKind.MOBILE_CAMERA, merged.second)
    }
}

