package com.openauto.dash.link

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class TrafficTextTest {
    @Test
    fun readsTheAppsWords() {
        assertEquals(TrafficText.Hit(TrafficKind.MOBILE_CAMERA, 800), TrafficText.read("Mobiele flitser over 800 m"))
        assertEquals(TrafficKind.SECTION, TrafficText.read("Trajectcontrole A2 actief")?.kind)
        assertEquals(TrafficKind.FIXED_CAMERA, TrafficText.read("Flitspaal 1,2 km")?.kind)
        assertEquals(1200, TrafficText.read("Flitspaal 1,2 km")?.distanceM)
        assertEquals(TrafficKind.POLICE, TrafficText.read("Police reported ahead")?.kind)
        assertEquals(TrafficKind.RED_LIGHT, TrafficText.read("Red light camera")?.kind)
        assertEquals(TrafficKind.WRONG_WAY, TrafficText.read("Spookrijder gemeld op de A12")?.kind)
        assertEquals(TrafficKind.JAM, TrafficText.read("Stau in 2 km")?.kind)
    }

    @Test
    fun notTheAppsRunningNorStreetNames() {
        assertNull(TrafficText.read("Flitsmeister is actief"))
        assertNull(TrafficText.read("Waze · En cours d'exécution"))
        assertNull(TrafficText.read("Sla rechtsaf naar Politiestraat"))
        assertNull(TrafficText.read("Radarweg 300 m"))
    }

    @Test
    fun aScreenPieceMustSayItWasReported() {
        assertNull(TrafficText.read("Police", strict = true))
        assertEquals(TrafficKind.POLICE, TrafficText.read("Politie gemeld", strict = true)?.kind)
        assertEquals(TrafficKind.HAZARD, TrafficText.read("Object on road 300 m", strict = true)?.kind)
    }

    @Test
    fun theReportRoundTrips() {
        val r = TrafficReport("nl.flitsmeister", TrafficKind.MOBILE_CAMERA.name, "Mobiele flitser", 500, 52.1, 5.2, 90f, 1L)
        assertEquals(r, LinkCodec.decode(LinkCodec.encode(r)))
        assertTrue(TrafficText.isSource("nl.flitsmeister"))
        assertTrue(TrafficText.isSource("com.waze"))
    }
}
