package com.openauto.dash.companion

import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/** Current operating mode of the vehicle's 12V electrical system. */
enum class CarPowerState {
    /** Engine running / alternator charging (>= 13.35V or RPM > 300). */
    CHARGING,
    /** Key on / head unit awake with extra heavy loads (headlights and/or HVAC blower). */
    ACCESSORY_HEAVY,
    /** Key on / ACC / head unit + car modules awake without engine running. */
    IDLE_ACC,
    /** Ignition off / parked deep sleep quiescent draw. */
    PARKED_SLEEP
}

enum class CarBatteryHealth {
    CHARGING,
    GOOD,
    WATCH,
    LOW,
    CRITICAL
}

/** Measurement / calibration mode selectable from Astra Link. */
enum class BatteryTestMode {
    /** Live vehicle measurement (MCU / OBD), optionally refined with sub-0.1V drift estimation. */
    LIVE,
    /** Accelerated downward idle-drain test curve starting from a realistic resting/ACC load voltage. */
    IDLE_DRAIN_TEST,
    /** Engine-started test curve: starter crank dip followed by alternator charging (~14.2 V). */
    ENGINE_STARTED_TEST
}

/**
 * Snapshot of vehicle telemetry used to estimate 12V battery state and runtime.
 *
 * @param volts Measured 12V bus voltage from the head unit MCU or CAN/OBD (e.g. 12.5).
 * @param rpm Engine speed if available; > 300 rpm indicates alternator charging.
 * @param accOn Whether ignition/ACC is awake (`null` treated as awake while link is live).
 * @param headlightsOn Whether dipped/main/sidelights are active.
 * @param acBlowerLevel Climate blower speed 0..8 when ACC is on without engine.
 * @param batteryCapacityAh Nominal 12V battery capacity (65 Ah typical for Astra J).
 * @param observedDropVoltsPerHour Optional measured resting/draining drop rate (positive V/h).
 * @param stale True when the voltage reading is cached from an earlier connection.
 */
data class CarBatteryInput(
    val volts: Double?,
    val rpm: Int? = null,
    val accOn: Boolean? = null,
    val headlightsOn: Boolean = false,
    val acBlowerLevel: Int = 0,
    val batteryCapacityAh: Double = DEFAULT_CAPACITY_AH,
    val observedDropVoltsPerHour: Double? = null,
    val stale: Boolean = false
) {
    companion object {
        const val DEFAULT_CAPACITY_AH = 65.0
    }
}

/**
 * Realistic estimation of the connected car's 12V battery state and remaining
 * safe runtime in the detected mode.
 */
data class CarBatteryEstimate(
    val volts: Double?,
    val compensatedOpenCircuitVolts: Double?,
    val state: CarPowerState,
    val health: CarBatteryHealth,
    val stateOfChargePercent: Int?,
    val estimatedLoadAmps: Double,
    /** Minutes remaining in current mode before dropping below the safe-cranking reserve (45% SoC). Null when charging or unknown. */
    val safeStartMinutesRemaining: Long?,
    /** Minutes remaining before deep discharge (~15% SoC / ~11.8V). Null when charging or unknown. */
    val cutoffMinutesRemaining: Long?,
    val observedDropVoltsPerHour: Double?,
    val stale: Boolean,
    /** Uninterpolated raw sensor reading from MCU/OBD (often quantized to 0.1 V on QF boards). */
    val rawVolts: Double? = volts,
    /** Expected or observed downward voltage slope (positive V/h) in non-charging modes. */
    val estimatedDropVoltsPerHour: Double? = observedDropVoltsPerHour,
    /** True when fine sub-0.1V interpolation refined a quantized sensor reading. */
    val fineEstimated: Boolean = false,
    /** Active test or live measurement mode. */
    val testMode: BatteryTestMode = BatteryTestMode.LIVE
)

/**
 * Physics-backed 12V automotive lead-acid / EFB estimator:
 * - Detects active mode (charging, idle/ACC, accessory heavy load, parked sleep).
 * - Compensates terminal voltage sag (`I * R_int`) to estimate open-circuit SoC.
 * - Estimates remaining runtime down to a safe engine-starting reserve (45% SoC).
 */
object CarBatteryEstimator {
    private const val INTERNAL_RESISTANCE_OHM = 0.018
    private const val SAFE_CRANK_SOC_PERCENT = 45.0
    private const val CUTOFF_SOC_PERCENT = 15.0

    private const val IDLE_HEADUNIT_AND_BUS_AMPS = 3.2
    private const val HEADLIGHTS_AMPS = 10.5
    private const val BLOWER_BASE_AMPS = 2.5
    private const val BLOWER_STEP_AMPS = 1.2
    private const val PARKED_SLEEP_AMPS = 0.045

    private const val CHARGING_VOLTS_THRESHOLD = 13.35
    private const val CRANKING_SAFE_VOLTS = 12.15
    private const val CRITICAL_VOLTS = 11.75

    // Typical 12V lead-acid / EFB open-circuit voltage curve at ~20C.
    private val ocvCurve = arrayOf(
        11.60 to 0.0,
        11.85 to 15.0,
        12.05 to 30.0,
        12.20 to 50.0,
        12.35 to 70.0,
        12.50 to 85.0,
        12.70 to 100.0
    )

    fun detectState(input: CarBatteryInput): CarPowerState {
        val v = input.volts
        if ((input.rpm != null && input.rpm > 300) || (v != null && v >= CHARGING_VOLTS_THRESHOLD)) {
            return CarPowerState.CHARGING
        }
        if (input.accOn == false) {
            return CarPowerState.PARKED_SLEEP
        }
        if (input.headlightsOn || input.acBlowerLevel > 0) {
            return CarPowerState.ACCESSORY_HEAVY
        }
        return CarPowerState.IDLE_ACC
    }

    fun baseLoadAmps(state: CarPowerState, input: CarBatteryInput): Double = when (state) {
        CarPowerState.CHARGING -> 0.0
        CarPowerState.PARKED_SLEEP -> PARKED_SLEEP_AMPS
        CarPowerState.IDLE_ACC -> IDLE_HEADUNIT_AND_BUS_AMPS
        CarPowerState.ACCESSORY_HEAVY -> {
            var amps = IDLE_HEADUNIT_AND_BUS_AMPS
            if (input.headlightsOn) amps += HEADLIGHTS_AMPS
            val blower = input.acBlowerLevel.coerceIn(0, 8)
            if (blower > 0) amps += BLOWER_BASE_AMPS + blower * BLOWER_STEP_AMPS
            amps
        }
    }

    /** Maps resting open-circuit voltage to 0..100% state of charge. */
    fun openCircuitVoltsToSoc(ocv: Double): Double {
        if (ocv <= ocvCurve.first().first) return 0.0
        if (ocv >= ocvCurve.last().first) return 100.0
        for (i in 0 until ocvCurve.size - 1) {
            val (v0, s0) = ocvCurve[i]
            val (v1, s1) = ocvCurve[i + 1]
            if (ocv <= v1) {
                val frac = (ocv - v0) / (v1 - v0)
                return s0 + frac * (s1 - s0)
            }
        }
        return 100.0
    }

    fun estimate(input: CarBatteryInput): CarBatteryEstimate {
        val state = detectState(input)
        val volts = input.volts
        val nominalAmps = baseLoadAmps(state, input)

        if (volts == null) {
            return CarBatteryEstimate(
                volts = null,
                compensatedOpenCircuitVolts = null,
                state = state,
                health = if (state == CarPowerState.CHARGING) CarBatteryHealth.CHARGING else CarBatteryHealth.WATCH,
                stateOfChargePercent = null,
                estimatedLoadAmps = nominalAmps,
                safeStartMinutesRemaining = null,
                cutoffMinutesRemaining = null,
                observedDropVoltsPerHour = input.observedDropVoltsPerHour,
                stale = input.stale
            )
        }

        val ocv = if (state == CarPowerState.CHARGING) {
            volts
        } else {
            volts + nominalAmps * INTERNAL_RESISTANCE_OHM
        }
        val soc = openCircuitVoltsToSoc(ocv)
        val socInt = soc.roundToInt().coerceIn(0, 100)

        if (state == CarPowerState.CHARGING) {
            return CarBatteryEstimate(
                volts = volts,
                compensatedOpenCircuitVolts = ocv,
                state = state,
                health = CarBatteryHealth.CHARGING,
                stateOfChargePercent = socInt,
                estimatedLoadAmps = 0.0,
                safeStartMinutesRemaining = null,
                cutoffMinutesRemaining = null,
                observedDropVoltsPerHour = null,
                stale = input.stale
            )
        }

        val capacity = max(20.0, input.batteryCapacityAh)
        // If live steady voltage drop is measured in non-sleep mode, blend it with the physics current model.
        val effectiveAmps = blendEffectiveAmps(nominalAmps, capacity, state, input.observedDropVoltsPerHour)

        val safeHours = max(0.0, (soc - SAFE_CRANK_SOC_PERCENT) / 100.0 * capacity) / effectiveAmps
        val cutoffHours = max(0.0, (soc - CUTOFF_SOC_PERCENT) / 100.0 * capacity) / effectiveAmps
        val safeMinutes = (safeHours * 60.0).roundToInt().toLong().coerceAtLeast(0L)
        val cutoffMinutes = (cutoffHours * 60.0).roundToInt().toLong().coerceAtLeast(0L)

        val health = when {
            ocv <= CRITICAL_VOLTS || soc <= 20.0 -> CarBatteryHealth.CRITICAL
            ocv < CRANKING_SAFE_VOLTS || soc <= SAFE_CRANK_SOC_PERCENT -> CarBatteryHealth.LOW
            soc < 65.0 || (safeMinutes in 1L..45L) -> CarBatteryHealth.WATCH
            else -> CarBatteryHealth.GOOD
        }

        return CarBatteryEstimate(
            volts = volts,
            compensatedOpenCircuitVolts = ocv,
            state = state,
            health = health,
            stateOfChargePercent = socInt,
            estimatedLoadAmps = effectiveAmps,
            safeStartMinutesRemaining = safeMinutes,
            cutoffMinutesRemaining = cutoffMinutes,
            observedDropVoltsPerHour = input.observedDropVoltsPerHour,
            stale = input.stale
        )
    }

    fun modelDropVoltsPerHour(effectiveAmps: Double, capacityAh: Double, state: CarPowerState): Double? {
        if (state == CarPowerState.CHARGING) return null
        val cap = max(20.0, capacityAh)
        // Terminal voltage decays along ~1.35 V/h per (1C) normalized C-rate under continuous ACC/auxiliary draw.
        return ((effectiveAmps / cap) * 1.35).coerceIn(0.004, 2.5)
    }

    private fun blendEffectiveAmps(
        nominalAmps: Double,
        capacityAh: Double,
        state: CarPowerState,
        observedDropVPerH: Double?
    ): Double {
        if (observedDropVPerH == null || observedDropVPerH <= 0.02 || state == CarPowerState.PARKED_SLEEP) {
            return max(0.02, nominalAmps)
        }
        // Across 12.7V..11.85V (~0.85V span = ~85% of capacity), ~0.01V drop corresponds to ~1% SoC.
        val trendImpliedAmps = (observedDropVPerH / 0.85) * (0.85 * capacityAh)
        val clamped = trendImpliedAmps.coerceIn(nominalAmps * 0.5, nominalAmps * 2.5)
        return max(0.1, nominalAmps * 0.65 + clamped * 0.35)
    }
}

/**
 * Stateful voltage sample tracker that measures real voltage drift over time
 * in the current steady non-charging state, provides fine sub-0.1V descending
 * interpolation between quantized QF MCU steps, and drives calibration tests
 * for Idle Drain and Engine Started modes.
 */
class CarBatteryTracker(
    private val windowMs: Long = 15 * 60_000L,
    private val minSpanMs: Long = 2 * 60_000L
) {
    private data class Sample(val atMs: Long, val volts: Double)

    private val samples = ArrayList<Sample>(32)
    private var lastState: CarPowerState? = null
    private var lastVolts: Double? = null
    private var lastAtMs: Long = 0L
    private var anchorRawVolts: Double? = null
    private var anchorAtMs: Long = -1L

    @Volatile var fineEstimationEnabled: Boolean = true
    @Volatile var testMode: BatteryTestMode = BatteryTestMode.LIVE
    private var testStartedAtMs: Long = 0L
    private var testBaseVolts: Double = 12.38

    @Synchronized
    fun startTest(mode: BatteryTestMode, nowMs: Long = System.currentTimeMillis(), baseVolts: Double? = null) {
        testMode = mode
        testStartedAtMs = nowMs
        if (mode == BatteryTestMode.IDLE_DRAIN_TEST) {
            testBaseVolts = (baseVolts ?: lastVolts ?: 12.38).coerceIn(12.05, 12.68)
        }
    }

    @Synchronized
    fun record(nowMs: Long, input: CarBatteryInput): CarBatteryEstimate {
        if (testMode != BatteryTestMode.LIVE) {
            return buildTestEstimate(nowMs, input)
        }

        val state = CarBatteryEstimator.detectState(input)
        if (state != lastState || state == CarPowerState.CHARGING) {
            samples.clear()
            anchorRawVolts = null
            anchorAtMs = -1L
            lastState = state
        }
        val rawVolts = input.volts
        if (rawVolts != null && !input.stale) {
            val prev = samples.lastOrNull()
            if (prev != null && kotlin.math.abs(rawVolts - prev.volts) > 0.35) {
                samples.clear()
            }
            samples.add(Sample(nowMs, rawVolts))
            if (anchorRawVolts == null || kotlin.math.abs(rawVolts - anchorRawVolts!!) >= 0.04) {
                anchorRawVolts = rawVolts
                anchorAtMs = nowMs
            }
            lastVolts = rawVolts
            lastAtMs = nowMs
            while (samples.size > 2 && nowMs - samples.first().atMs > windowMs) {
                samples.removeAt(0)
            }
        }
        val observedDrop = computeDropVoltsPerHour()
        val effectiveVolts = when {
            rawVolts != null -> refineQuantizedVoltage(nowMs, rawVolts, input, state, observedDrop)
            else -> {
                val cached = lastVolts
                if (cached != null) refineQuantizedVoltage(nowMs, cached, input, state, observedDrop) else null
            }
        }
        val cachedAge = if (rawVolts == null && lastAtMs > 0L) nowMs - lastAtMs else 0L
        val effectiveInput = input.copy(
            volts = effectiveVolts,
            observedDropVoltsPerHour = observedDrop,
            stale = input.stale || (rawVolts == null && lastVolts != null && cachedAge > 30_000L)
        )
        val base = CarBatteryEstimator.estimate(effectiveInput)
        val dropRate = observedDrop ?: CarBatteryEstimator.modelDropVoltsPerHour(
            base.estimatedLoadAmps,
            input.batteryCapacityAh,
            base.state
        )
        val didRefine = fineEstimationEnabled && rawVolts != null && effectiveVolts != null && (rawVolts - effectiveVolts) >= 0.005
        return base.copy(
            rawVolts = rawVolts ?: lastVolts,
            estimatedDropVoltsPerHour = dropRate,
            fineEstimated = didRefine,
            testMode = BatteryTestMode.LIVE
        )
    }

    private fun refineQuantizedVoltage(
        nowMs: Long,
        rawVolts: Double,
        input: CarBatteryInput,
        state: CarPowerState,
        observedDrop: Double?
    ): Double {
        if (!fineEstimationEnabled || state == CarPowerState.CHARGING || anchorAtMs < 0L || nowMs <= anchorAtMs) {
            return rawVolts
        }
        val elapsedHours = ((nowMs - anchorAtMs) / 3_600_000.0).coerceAtLeast(0.0)
        val amps = CarBatteryEstimator.baseLoadAmps(state, input)
        val rateVPerH = observedDrop ?: CarBatteryEstimator.modelDropVoltsPerHour(amps, input.batteryCapacityAh, state) ?: 0.0
        // Interpolate smoothly downward up to 0.09V within the current 0.1V MCU quantization band.
        val drift = (elapsedHours * rateVPerH).coerceIn(0.0, 0.09)
        return ((rawVolts - drift) * 100.0).roundToInt() / 100.0
    }

    private fun buildTestEstimate(nowMs: Long, baseInput: CarBatteryInput): CarBatteryEstimate {
        if (testStartedAtMs <= 0L) testStartedAtMs = nowMs
        val elapsedSec = ((nowMs - testStartedAtMs).coerceAtLeast(0L)) / 1000.0
        return when (testMode) {
            BatteryTestMode.IDLE_DRAIN_TEST -> {
                // Smooth accelerated downward idle test (~0.015 V/s) across 60s loop so downward drop is clearly testable.
                val drop = ((elapsedSec * 0.015) % 0.85)
                val simVolts = (((testBaseVolts - drop).coerceAtLeast(11.55)) * 100.0).roundToInt() / 100.0
                val simInput = baseInput.copy(
                    volts = simVolts,
                    rpm = 0,
                    accOn = true,
                    observedDropVoltsPerHour = 0.54,
                    stale = false
                )
                CarBatteryEstimator.estimate(simInput).copy(
                    rawVolts = (simVolts * 10.0).roundToInt() / 10.0,
                    estimatedDropVoltsPerHour = 0.54,
                    fineEstimated = true,
                    testMode = BatteryTestMode.IDLE_DRAIN_TEST
                )
            }
            BatteryTestMode.ENGINE_STARTED_TEST -> {
                // 2s realistic starter cranking dip -> rapid alternator stabilization around 14.18..14.24 V.
                val simVolts = when {
                    elapsedSec < 2.0 -> 10.85
                    elapsedSec < 5.0 -> 13.45 + (elapsedSec - 2.0) * 0.24
                    else -> 14.22 - ((elapsedSec.toInt() % 3) * 0.02)
                }
                val rounded = (simVolts * 100.0).roundToInt() / 100.0
                val simInput = baseInput.copy(
                    volts = rounded,
                    rpm = if (elapsedSec < 2.0) 260 else 860,
                    accOn = true,
                    stale = false
                )
                CarBatteryEstimator.estimate(simInput).copy(
                    rawVolts = (rounded * 10.0).roundToInt() / 10.0,
                    estimatedDropVoltsPerHour = null,
                    fineEstimated = true,
                    testMode = BatteryTestMode.ENGINE_STARTED_TEST
                )
            }
            BatteryTestMode.LIVE -> CarBatteryEstimator.estimate(baseInput)
        }
    }

    @Synchronized
    fun reset() {
        samples.clear()
        lastState = null
        lastVolts = null
        lastAtMs = 0L
        anchorRawVolts = null
        anchorAtMs = -1L
        testMode = BatteryTestMode.LIVE
        testStartedAtMs = 0L
    }

    private fun computeDropVoltsPerHour(): Double? {
        if (samples.size < 2) return null
        val first = samples.first()
        val last = samples.last()
        val spanMs = last.atMs - first.atMs
        if (spanMs < minSpanMs) return null
        val drop = first.volts - last.volts
        if (drop <= 0.01) return null
        val hours = spanMs / 3_600_000.0
        return min(3.0, drop / hours)
    }
}
