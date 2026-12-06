package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TrafficTestDriveTest {

    @Test
    fun syntheticLoopAndResampleProduceSmoothRoute() {
        val loop = TrafficTestDrive.syntheticLoop(51.5650, 5.0650, 45.0)
        assertEquals(5, loop.size)
        assertEquals(loop.first(), loop.last())

        val samples = TrafficTestDrive.resamplePath(loop, stepM = 20.0)
        assertTrue(samples.size > 100)
        assertTrue(samples.all { it.headingDeg in 0f..360f })
    }
}
