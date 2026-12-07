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

    @Test
    fun stepSpeedAcceleratesAndDeceleratesSmoothlyToTarget() {
        var speed = 32.0
        repeat(30) {
            speed = TrafficTestDrive.stepSpeed(speed, 120.0)
        }
        assertEquals(120.0, speed, 0.01)

        var mid = TrafficTestDrive.stepSpeed(0.0, 100.0)
        assertTrue(mid > 0.0 && mid < 10.0)

        repeat(20) {
            speed = TrafficTestDrive.stepSpeed(speed, 0.0)
        }
        assertEquals(0.0, speed, 0.01)
    }

    @Test
    fun setTargetSpeedClampsToValidRange() {
        TrafficTestDrive.setTargetSpeed(999f)
        assertEquals(TrafficTestDrive.MAX_TARGET_KMH, TrafficTestDrive.targetSpeedKmh.value, 0.01f)

        TrafficTestDrive.setTargetSpeed(-10f)
        assertEquals(0f, TrafficTestDrive.targetSpeedKmh.value, 0.01f)

        TrafficTestDrive.setTargetSpeed(TrafficTestDrive.DEFAULT_TARGET_KMH, manual = false)
    }
}
