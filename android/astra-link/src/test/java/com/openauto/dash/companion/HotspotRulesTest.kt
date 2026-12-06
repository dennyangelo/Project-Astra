package com.openauto.dash.companion

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class HotspotRulesTest {
    @Test
    fun theHotspotWaitsUntilTheCarIsThereWithoutALink() {
        // Connected over Bluetooth for a moment: the car may still be dialling.
        assertFalse(HotspotRules.wanted(inCar = true, linked = false, nearForMs = 10_000, lastTriedMs = 0, nowMs = 10_000))
        // A minute in the car with no link: worth switching on.
        assertTrue(HotspotRules.wanted(inCar = true, linked = false, nearForMs = 60_000, lastTriedMs = 0, nowMs = 60_000))
    }

    @Test
    fun nothingIsDoneWhenTheCarIsNotThereOrAlreadyLinked() {
        assertFalse(HotspotRules.wanted(inCar = false, linked = false, nearForMs = 600_000, lastTriedMs = 0, nowMs = 600_000))
        assertFalse(HotspotRules.wanted(inCar = true, linked = true, nearForMs = 600_000, lastTriedMs = 0, nowMs = 600_000))
    }

    @Test
    fun aTryIsNotRepeatedEveryFewSeconds() {
        val tried = 100_000L
        assertFalse(HotspotRules.wanted(inCar = true, linked = false, nearForMs = 500_000, lastTriedMs = tried, nowMs = tried + 60_000))
        assertTrue(HotspotRules.wanted(inCar = true, linked = false, nearForMs = 500_000, lastTriedMs = tried, nowMs = tried + 300_000))
    }
}
