package com.openauto.dash

import com.openauto.dash.vehicle.Gear
import com.openauto.dash.vehicle.Indicators
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Source
import com.openauto.dash.vehicle.SourceKind
import com.openauto.dash.vehicle.Vehicle
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

/**
 * The car simulator (Settings → Car simulator): a whole car on the vehicle bus, at the demo's
 * rank, so it beats what the real car says and every part of Astra reacts as to the car itself
 * (Astra Drive, the door / belt / park modals, the tiles). Off, it withdraws every value and the
 * real car is back at once. It switches itself off after [AUTO_OFF_MS], so a forgotten simulation
 * never rides along on a real drive.
 */
object CarSim {
    enum class Lamps(val label: String) { OFF("Off"), DRL("Day / side"), LOW("Dipped"), HIGH("Main beam") }
    enum class Turn(val label: String) { OFF("Off"), LEFT("Left"), RIGHT("Right"), HAZARD("Hazard") }
    enum class Shift(val label: String) { P("P"), R("R"), N("N"), D("D") }

    data class State(
        val on: Boolean = false,
        val ignition: Boolean = true,
        val lamps: Lamps = Lamps.OFF,
        val frontFog: Boolean = false,
        val rearFog: Boolean = false,
        val turn: Turn = Turn.OFF,
        val brake: Boolean = false,
        val handbrake: Boolean = false,
        val gear: Shift = Shift.P,
        val speedKmh: Float = 0f,
        /** Steering wheel degrees, right positive (as the car app says it). */
        val steeringDeg: Float = 0f,
        val doors: McuReader.DoorState = McuReader.DoorState(),
        val beltOpen: Boolean = false,
        /** Rear parking sensors: 0 = nothing, 1 = closest .. 10 = far. */
        val pdcRear: Int = 0,
        val acOn: Boolean = true,
        val tempC: Float = 21f,
        val fan: Int = 3,
    )

    private const val AUTO_OFF_MS = 20 * 60_000L
    private val publisher = Vehicle.bus.register(Source("astra.sim", SourceKind.DEMO, "Car simulator"))
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private var ticker: Job? = null
    private var onSince = 0L

    private val _state = MutableStateFlow(State())
    val state: StateFlow<State> = _state

    fun update(change: (State) -> State) {
        val before = _state.value
        val next = change(before)
        _state.value = next
        if (next.on && !before.on) start() else if (!next.on && before.on) stop() else if (next.on) publish(next)
    }

    private fun start() {
        onSince = System.currentTimeMillis()
        publish(_state.value)
        ticker?.cancel()
        // the measurements (speed, steering) live a few seconds on the bus: said again every second
        ticker = scope.launch {
            while (isActive) {
                delay(1_000)
                if (System.currentTimeMillis() - onSince > AUTO_OFF_MS) { update { it.copy(on = false) }; break }
                publish(_state.value)
            }
        }
    }

    private fun stop() {
        ticker?.cancel()
        ticker = null
        publisher.clear()
    }

    private fun publish(s: State) {
        val lights = buildList {
            if (s.lamps != Lamps.OFF) add(CarLight.SIDELIGHTS)
            if (s.lamps == Lamps.LOW || s.lamps == Lamps.HIGH) add(CarLight.DIPPED)
            if (s.lamps == Lamps.HIGH) add(CarLight.MAIN_BEAM)
            if (s.frontFog) add(CarLight.FRONT_FOG)
            if (s.rearFog) add(CarLight.REAR_FOG)
            if (s.turn == Turn.HAZARD) add(CarLight.HAZARD)
        }
        publisher.put(K.IGNITION, s.ignition)
        publisher.put(K.ENGINE_RUNNING, s.ignition)
        publisher.put(K.HEADLIGHTS, s.lamps != Lamps.OFF)
        publisher.put(K.LIGHTS, lights)
        publisher.put(K.INDICATORS, Indicators(s.turn == Turn.LEFT || s.turn == Turn.HAZARD, s.turn == Turn.RIGHT || s.turn == Turn.HAZARD))
        publisher.put(K.HANDBRAKE, s.handbrake)
        publisher.put(K.GEAR, when (s.gear) { Shift.P -> Gear.Park; Shift.R -> Gear.Reverse; Shift.N -> Gear.Neutral; Shift.D -> Gear.Drive })
        publisher.put(K.REVERSE, s.gear == Shift.R)
        publisher.put(K.VEHICLE_SPEED, s.speedKmh.toDouble(), ttlMs = 3_000)
        publisher.put(K.STEERING_ANGLE, s.steeringDeg.toDouble(), ttlMs = 3_000)
        publisher.put(K.DOORS, s.doors)
        publisher.put(K.DRIVER_BELT, s.beltOpen)
        val rear = List(6) { i -> if (i in 1..4) s.pdcRear.coerceIn(0, 10) else null }
        publisher.put(K.RADAR, Radar(front = List(6) { null }, rear = rear, left = emptyList(), right = emptyList()))
        publisher.put(
            K.CLIMATE,
            Climate(
                power = true, ac = s.acOn, auto = false, recirculation = false, dual = false, frontDefrost = false,
                rearDefrost = false, acMax = false, fan = s.fan, airUp = false, airFace = true, airDown = false,
                left = ClimateTemp.Degrees(s.tempC), right = ClimateTemp.Degrees(s.tempC), seatHeatLeft = 0, seatHeatRight = 0,
            )
        )
        publisher.put(K.BRAKE, s.brake)
    }
}
