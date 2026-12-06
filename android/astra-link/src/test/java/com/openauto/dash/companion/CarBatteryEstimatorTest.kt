package com.openauto.dash.companion

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class CarBatteryEstimatorTest {

    @Test
    fun alternatorVoltageOrRpmDetectsChargingState() {
        val byVolts = CarBatteryEstimator.estimate(CarBatteryInput(volts = 14.2, accOn = true))
        assertEquals(CarPowerState.CHARGING, byVolts.state)
        assertEquals(CarBatteryHealth.CHARGING, byVolts.health)
        assertNull(byVolts.safeStartMinutesRemaining)
        assertEquals(0.0, byVolts.estimatedLoadAmps, 0.01)

        val byRpm = CarBatteryEstimator.estimate(CarBatteryInput(volts = 13.1, rpm = 850, accOn = true))
        assertEquals(CarPowerState.CHARGING, byRpm.state)
    }

    @Test
    fun idleModeCompensatesLoadSagAndComputesRealisticRuntime() {
        // 12.45V under 3.2A load -> ~12.51V resting OCV -> ~86% SoC on 65Ah -> ~41% usable above 45% -> ~8.3h.
        val est = CarBatteryEstimator.estimate(CarBatteryInput(volts = 12.45, accOn = true))
        assertEquals(CarPowerState.IDLE_ACC, est.state)
        assertEquals(CarBatteryHealth.GOOD, est.health)
        assertTrue((est.stateOfChargePercent ?: 0) in 80..92)
        val safeMin = est.safeStartMinutesRemaining
        assertNotNull(safeMin)
        assertTrue("expected several hours in idle mode, got $safeMin", safeMin!! in 360L..660L)
    }

    @Test
    fun heavyAccessoryLoadDrainsMuchFasterThanIdle() {
        val idle = CarBatteryEstimator.estimate(
            CarBatteryInput(volts = 12.4, accOn = true, headlightsOn = false, acBlowerLevel = 0)
        )
        val heavy = CarBatteryEstimator.estimate(
            CarBatteryInput(volts = 12.4, accOn = true, headlightsOn = true, acBlowerLevel = 4)
        )
        assertEquals(CarPowerState.ACCESSORY_HEAVY, heavy.state)
        assertTrue(heavy.estimatedLoadAmps > idle.estimatedLoadAmps * 4.0)
        assertTrue((heavy.safeStartMinutesRemaining ?: 9999L) < (idle.safeStartMinutesRemaining ?: 0L) / 3)
    }

    @Test
    fun parkedSleepLastsDaysOnHealthyBattery() {
        val est = CarBatteryEstimator.estimate(CarBatteryInput(volts = 12.55, accOn = false))
        assertEquals(CarPowerState.PARKED_SLEEP, est.state)
        assertEquals(CarBatteryHealth.GOOD, est.health)
        val safeDays = (est.safeStartMinutesRemaining ?: 0L) / (60L * 24L)
        assertTrue("expected >= 15 days standby, got $safeDays", safeDays >= 15L)
    }

    @Test
    fun lowVoltageTriggersLowOrCriticalHealth() {
        val low = CarBatteryEstimator.estimate(CarBatteryInput(volts = 11.95, accOn = true))
        assertEquals(CarBatteryHealth.LOW, low.health)
        assertEquals(0L, low.safeStartMinutesRemaining)
        assertTrue((low.cutoffMinutesRemaining ?: 0L) > 0L)

        val critical = CarBatteryEstimator.estimate(CarBatteryInput(volts = 11.55, accOn = true))
        assertEquals(CarBatteryHealth.CRITICAL, critical.health)
    }

    @Test
    fun trackerMeasuresSteadyDropAndResetsOnCharging() {
        val tracker = CarBatteryTracker(windowMs = 15 * 60_000L, minSpanMs = 2 * 60_000L)
        tracker.record(0L, CarBatteryInput(volts = 12.50, accOn = true))
        val after5Min = tracker.record(5 * 60_000L, CarBatteryInput(volts = 12.40, accOn = true))
        assertNotNull(after5Min.observedDropVoltsPerHour)
        assertTrue((after5Min.observedDropVoltsPerHour ?: 0.0) > 1.0)
        assertTrue(after5Min.estimatedLoadAmps > 3.2)

        // Switching to charging resets previous discharge trend.
        val charging = tracker.record(6 * 60_000L, CarBatteryInput(volts = 14.30, rpm = 900, accOn = true))
        assertEquals(CarPowerState.CHARGING, charging.state)
        assertNull(charging.observedDropVoltsPerHour)
    }

    @Test
    fun fineEstimationDecreasesVoltageSmoothlyBetweenQuantizedMcuSteps() {
        val tracker = CarBatteryTracker()
        tracker.fineEstimationEnabled = true
        val start = tracker.record(0L, CarBatteryInput(volts = 12.30, accOn = true, headlightsOn = true))
        assertEquals(12.30, start.volts ?: 0.0, 0.001)

        // Same raw 0.1V quantized reading 2 minutes later under heavy load -> refined volts sag downward smoothly.
        val later = tracker.record(2 * 60_000L, CarBatteryInput(volts = 12.30, accOn = true, headlightsOn = true))
        assertTrue("expected refined volts < 12.30, got ${later.volts}", (later.volts ?: 12.30) < 12.30)
        assertEquals(12.30, later.rawVolts ?: 0.0, 0.001)
        assertTrue(later.fineEstimated)
        assertTrue((later.estimatedDropVoltsPerHour ?: 0.0) > 0.05)
    }

    @Test
    fun idleTestProducesSmoothlyDecreasingVoltage() {
        val tracker = CarBatteryTracker()
        tracker.startTest(BatteryTestMode.IDLE_DRAIN_TEST, nowMs = 1_000L, baseVolts = 12.40)
        val t0 = tracker.record(1_000L, CarBatteryInput(volts = null, accOn = true))
        val t10 = tracker.record(11_000L, CarBatteryInput(volts = null, accOn = true))
        assertEquals(BatteryTestMode.IDLE_DRAIN_TEST, t10.testMode)
        assertEquals(CarPowerState.IDLE_ACC, t10.state)
        assertTrue("expected voltage drop from ${t0.volts} to ${t10.volts}", (t10.volts ?: 99.0) < (t0.volts ?: 0.0))
    }

    @Test
    fun engineStartedTestProducesChargingVoltageAboveIdle() {
        val tracker = CarBatteryTracker()
        tracker.startTest(BatteryTestMode.ENGINE_STARTED_TEST, nowMs = 1_000L)
        val crank = tracker.record(1_500L, CarBatteryInput(volts = null))
        val running = tracker.record(7_000L, CarBatteryInput(volts = null))
        assertEquals(BatteryTestMode.ENGINE_STARTED_TEST, running.testMode)
        assertEquals(CarPowerState.CHARGING, running.state)
        assertTrue("expected cranking dip (${crank.volts}) < running alternator (${running.volts})", (crank.volts ?: 99.0) < 12.0 && (running.volts ?: 0.0) > 13.8)
    }
}
