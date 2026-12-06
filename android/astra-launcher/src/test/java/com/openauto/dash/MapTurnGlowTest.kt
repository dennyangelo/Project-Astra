package com.openauto.dash

import com.openauto.dash.vehicle.Indicators
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class MapTurnGlowTest {
    @Test
    fun lightsUpLeftAndRightForIndicatorsAndHazard() {
        val leftInd = resolveMapEdgeSignals(null, null, Indicators(left = true, right = false), emptySet())
        assertTrue(leftInd.left && leftInd.indicatorLeft)
        assertFalse(leftInd.right)

        val hazard = resolveMapEdgeSignals(null, null, null, setOf(CarLight.HAZARD))
        assertTrue(hazard.left && hazard.right)
    }

    @Test
    fun lightsUpApproachingNavigationManeuverSideWithinThreshold() {
        val closeTurnRight = resolveMapEdgeSignals(
            NavState(active = true, instruction = "Turn right onto A2", distance = "200 m", maneuver = "RIGHT"),
            null,
            null,
            null
        )
        assertTrue(closeTurnRight.right)
        assertFalse(closeTurnRight.left)

        val farTurnLeft = resolveMapEdgeSignals(
            NavState(active = true, instruction = "Turn left", distance = "2.4 km", maneuver = "LEFT"),
            null,
            null,
            null
        )
        assertFalse(farTurnLeft.any)
    }
}
