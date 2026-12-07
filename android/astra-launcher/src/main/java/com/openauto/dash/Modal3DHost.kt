package com.openauto.dash

import android.content.Context
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

internal object Modal3DHost {
    private const val PREFS = "astra_3d_modal"
    private const val KEY_3D_DOORS = "use_3d_doors"
    private const val KEY_3D_BELT = "use_3d_belt"
    private const val KEY_3D_PDC = "use_3d_pdc"
    private const val KEY_TAP_DISMISS = "tap_to_dismiss"
    private const val KEY_BELT_PARKED = "show_belt_parked"

    internal data class RearcamTestState(
        val steeringDeg: Float = 24f,
        val viewIdx: Int = 1,
        val showBoot: Boolean = true,
        val radar: Radar = CarBox.sampleRadarAll(),
    )

    /** Non-null while testing the door modal; dismissed only when the user taps it. */
    val doorTestState = kotlinx.coroutines.flow.MutableStateFlow<McuReader.DoorState?>(null)

    /** null = not testing; 1 = unbuckled; 0 = buckled. Dismissed only when the user taps it. */
    val beltTestState = kotlinx.coroutines.flow.MutableStateFlow<Int?>(null)

    /** Five-seat test states (driver, passenger, rear-left, rear-mid, rear-right): 1 = unbuckled, 0 = buckled. */
    val beltTestSeats = kotlinx.coroutines.flow.MutableStateFlow<IntArray?>(null)

    /** Non-null while testing the 3D RearCam Guider modal; dismissed on tap. */
    val rearcamTestState = kotlinx.coroutines.flow.MutableStateFlow<RearcamTestState?>(null)

    fun startDoorTest(doors: McuReader.DoorState) {
        doorTestState.value = doors
    }

    fun stopDoorTest() {
        doorTestState.value = null
    }

    fun startBeltTest(seats: IntArray = intArrayOf(1, 0, 0, 0, 0)) {
        val normalized = IntArray(5) { idx -> if (idx < seats.size && seats[idx] != 0) 1 else 0 }
        beltTestSeats.value = normalized
        beltTestState.value = if (normalized.any { it != 0 }) 1 else 0
    }

    fun stopBeltTest() {
        beltTestSeats.value = null
        beltTestState.value = null
    }

    fun startRearcamTest(state: RearcamTestState = RearcamTestState()) {
        rearcamTestState.value = state
    }

    fun stopRearcamTest() {
        rearcamTestState.value = null
    }

    private fun prefs(context: Context) =
        context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun use3dDoors(context: Context): Boolean = prefs(context).getBoolean(KEY_3D_DOORS, true)
    fun setUse3dDoors(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean(KEY_3D_DOORS, on).apply()
    }

    fun use3dBelt(context: Context): Boolean = prefs(context).getBoolean(KEY_3D_BELT, true)
    fun setUse3dBelt(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean(KEY_3D_BELT, on).apply()
    }

    fun use3dPdc(context: Context): Boolean = prefs(context).getBoolean(KEY_3D_PDC, true)
    fun setUse3dPdc(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean(KEY_3D_PDC, on).apply()
    }

    fun tapToDismiss(context: Context): Boolean = prefs(context).getBoolean(KEY_TAP_DISMISS, true)
    fun setTapToDismiss(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean(KEY_TAP_DISMISS, on).apply()
    }

    fun showBeltParked(context: Context): Boolean = prefs(context).getBoolean(KEY_BELT_PARKED, true)
    fun setShowBeltParked(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean(KEY_BELT_PARKED, on).apply()
    }

    /** Maps up to 6-zone sensor arrays (`level` 1..10 closest..farthest) into (left, center, right) tiers `0..3`. */
    internal fun endToPdcTiers(zones: List<Int?>): Triple<Int, Int, Int> {
        fun tierForSlice(slice: List<Int?>): Int {
            val min = slice.filterNotNull().filter { it in 1..Radar.MAX_LEVEL }.minOrNull() ?: return 0
            return when {
                min <= 3 -> 3
                min <= 6 -> 2
                else -> 1
            }
        }
        if (zones.isEmpty()) return Triple(0, 0, 0)
        val n = zones.size
        val third = (n / 3).coerceAtLeast(1)
        val left = tierForSlice(zones.subList(0, third.coerceAtMost(n)))
        val rightStart = (n - third).coerceAtLeast(0)
        val right = tierForSlice(zones.subList(rightStart, n))
        val center = if (n >= 3 && rightStart > third) {
            tierForSlice(zones.subList(third, rightStart))
        } else {
            maxOf(left, right)
        }
        return Triple(left, center, right)
    }

    /** Returns `[frontL, frontC, frontR, rearL, rearC, rearR, sides]` (`0..3` tiers, `0|1` sides). */
    internal fun radarToPdcArgs(radar: Radar): IntArray {
        val (fL, fC, fR) = endToPdcTiers(radar.front)
        val (rL, rC, rR) = endToPdcTiers(radar.rear)
        val sidesActive = if (
            radar.left.any { it != null && it in 1..Radar.MAX_LEVEL } ||
            radar.right.any { it != null && it in 1..Radar.MAX_LEVEL }
        ) 1 else 0
        return intArrayOf(fL, fC, fR, rL, rC, rR, sidesActive)
    }

    /**
     * Which ends the scene shows, as two flags: the ends the car has (Astra Drive's parking
     * hardware setting) that report anything; with no report from either, the setting alone.
     */
    internal fun parkingEnds(context: Context, radar: Radar): List<Int> {
        val p = AstraDrive.prefs(context)
        val front = p.getBoolean(AstraDrive.PDC_FRONT.name, true)
        val rear = p.getBoolean(AstraDrive.PDC_REAR.name, true)
        val seesFront = radar.front.any { it != null }
        val seesRear = radar.rear.any { it != null }
        val f = front && seesFront
        val r = rear && seesRear
        return if (f || r) listOf(if (f) 1 else 0, if (r) 1 else 0) else listOf(if (front) 1 else 0, if (rear) 1 else 0)
    }
}

@Composable
internal fun Door3DModalWebView(
    doors: McuReader.DoorState,
    onDismiss: () -> Unit,
    style: AlertStyle = AlertStyle.FULL,
    modifier: Modifier = Modifier,
) {
    val args = remember(
        doors.frontLeft,
        doors.frontRight,
        doors.rearLeft,
        doors.rearRight,
        doors.bonnet,
        doors.tailgate,
    ) {
        listOf(
            if (doors.frontLeft) 1 else 0,
            if (doors.frontRight) 1 else 0,
            if (doors.rearLeft) 1 else 0,
            if (doors.rearRight) 1 else 0,
            if (doors.bonnet) 1 else 0,
            if (doors.tailgate) 1 else 0,
        )
    }
    Modal3DSceneHost(
        mode = Astra3DStage.Mode.DOOR,
        args = args,
        style = style,
        embedded = false,
        onDismiss = onDismiss,
        modifier = modifier,
    )
}

@Composable
internal fun Belt3DModalWebView(
    buckled: Boolean = false,
    seats: IntArray? = null,
    onDismiss: () -> Unit,
    style: AlertStyle = AlertStyle.FULL,
    modifier: Modifier = Modifier,
) {
    val s0 = if (buckled) 0 else seats?.getOrNull(0) ?: 1
    val s1 = if (buckled) 0 else seats?.getOrNull(1) ?: 0
    val s2 = if (buckled) 0 else seats?.getOrNull(2) ?: 0
    val s3 = if (buckled) 0 else seats?.getOrNull(3) ?: 0
    val s4 = if (buckled) 0 else seats?.getOrNull(4) ?: 0
    val args = remember(s0, s1, s2, s3, s4) { listOf(s0, s1, s2, s3, s4) }

    Modal3DSceneHost(
        mode = Astra3DStage.Mode.BELT,
        args = args,
        style = style,
        embedded = false,
        onDismiss = onDismiss,
        modifier = modifier,
    )
}

@Composable
internal fun Pdc3DModalWebView(
    radar: Radar,
    style: AlertStyle = AlertStyle.FULL,
    embedded: Boolean = false,
    onDismiss: (() -> Unit)? = null,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    val args = remember(radar) { Modal3DHost.radarToPdcArgs(radar).toList() + Modal3DHost.parkingEnds(context, radar) }

    Modal3DSceneHost(
        mode = Astra3DStage.Mode.PDC,
        args = args,
        style = style,
        embedded = embedded,
        onDismiss = onDismiss,
        modifier = modifier,
    )
}

@Composable
internal fun RearCam3DModalWebView(
    radar: Radar,
    steeringDeg: Float = 0f,
    showStaticGuides: Boolean = true,
    showBootLine: Boolean = true,
    transparent: Boolean = false,
    viewIdx: Int = 1,
    glowStyle: Boolean = true,
    style: AlertStyle = AlertStyle.FULL,
    embedded: Boolean = false,
    onDismiss: (() -> Unit)? = null,
    modifier: Modifier = Modifier,
) {
    val pdcArgs = Modal3DHost.radarToPdcArgs(radar)
    val ends = Modal3DHost.parkingEnds(LocalContext.current, radar)
    val steerTenths = remember(steeringDeg) { (steeringDeg.coerceIn(-34f, 34f) * 10f).roundToInt() }
    val args = remember(
        steerTenths,
        pdcArgs[0], pdcArgs[1], pdcArgs[2],
        pdcArgs[3], pdcArgs[4], pdcArgs[5], pdcArgs[6],
        viewIdx, showStaticGuides, showBootLine, transparent, glowStyle, ends,
    ) {
        listOf(
            steerTenths,
            pdcArgs[0], pdcArgs[1], pdcArgs[2],
            pdcArgs[3], pdcArgs[4], pdcArgs[5], pdcArgs[6],
            viewIdx,
            if (showStaticGuides) 1 else 0,
            if (showBootLine) 1 else 0,
            if (transparent) 1 else 0,
            if (glowStyle) 1 else 0,
        ) + ends
    }

    Modal3DSceneHost(
        mode = Astra3DStage.Mode.REARCAM,
        args = args,
        style = style,
        embedded = embedded,
        onDismiss = onDismiss,
        modifier = modifier,
    )
}

@Composable
private fun Modal3DSceneHost(
    mode: Astra3DStage.Mode,
    args: List<Int>,
    style: AlertStyle,
    embedded: Boolean,
    onDismiss: (() -> Unit)?,
    modifier: Modifier,
) {
    val context = LocalContext.current
    val dbStyle by Modal3DStyleDb.styleFlow(context).collectAsState()
    val styleJson = remember(dbStyle) { dbStyle.toJsonString() }
    val priority = if (embedded) Astra3DStage.Priority.EMBEDDED else Astra3DStage.Priority.MODAL

    if (embedded) {
        Box(modifier = modifier.clip(RoundedCornerShape(20.dp))) {
            Astra3DStage.StageSlot(
                priority = priority,
                mode = mode,
                args = args,
                styleJson = styleJson,
                active = true,
                playEnterOnAttach = false,
                onDismiss = onDismiss,
                modifier = Modifier.fillMaxSize(),
            )
        }
        return
    }

    Modal3DContainer(
        mode = mode,
        style = style,
        dbStyle = dbStyle,
        onDismiss = onDismiss ?: {},
        modifier = modifier,
    ) {
        Astra3DStage.StageSlot(
            priority = priority,
            mode = mode,
            args = args,
            styleJson = styleJson,
            active = true,
            playEnterOnAttach = true,
            onDismiss = onDismiss,
            modifier = Modifier.fillMaxSize(),
        )
    }
}

@Composable
private fun Modal3DContainer(
    mode: Astra3DStage.Mode,
    style: AlertStyle,
    dbStyle: Modal3DStyle,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit,
) {
    val isFull = style == AlertStyle.FULL || style == AlertStyle.PANEL
    val showDim = isFull || dbStyle.overlayOnScreen
    val outerModifier = if (showDim) {
        modifier.fillMaxSize().background(Color.Black.copy(alpha = dbStyle.backdropDimAlpha))
    } else {
        modifier
    }
    val doorTest by Modal3DHost.doorTestState.collectAsState()
    val beltSeats by Modal3DHost.beltTestSeats.collectAsState()
    val beltState by Modal3DHost.beltTestState.collectAsState()
    val radarPreview by AlertPreview.radar.collectAsState()
    val rearcamTest by Modal3DHost.rearcamTestState.collectAsState()

    val isTesting = when (mode) {
        Astra3DStage.Mode.DOOR -> doorTest != null
        Astra3DStage.Mode.BELT -> beltState != null || beltSeats != null
        Astra3DStage.Mode.PDC -> radarPreview != null
        Astra3DStage.Mode.REARCAM -> rearcamTest != null
        Astra3DStage.Mode.SHOWCASE -> false
    }

    Box(
        modifier = outerModifier.clickable(
            interactionSource = remember { MutableInteractionSource() },
            indication = null,
            onClick = onDismiss
        ),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
        ) {
            Box(
                modifier = Modifier
                    .size(width = dbStyle.size.widthDp.dp, height = dbStyle.size.heightDp.dp)
                    .clip(RoundedCornerShape(24.dp)),
                contentAlignment = Alignment.Center,
            ) {
                content()
            }
            if (isTesting) {
                Spacer(Modifier.height(10.dp))
                LiveModalTestBar(
                    mode = mode,
                    doorTest = doorTest,
                    beltSeats = beltSeats ?: intArrayOf(1, 0, 0, 0, 0),
                    radarPreview = radarPreview,
                    rearcamTest = rearcamTest,
                )
            }
            Spacer(Modifier.height(12.dp))
            Text(
                text = "Tik om te sluiten",
                color = Color.White.copy(alpha = 0.85f),
                fontSize = 13.sp,
                fontWeight = FontWeight.Medium,
                modifier = Modifier
                    .clip(RoundedCornerShape(999.dp))
                    .background(Color(0xFF1A1B1E).copy(alpha = 0.9f))
                    .border(1.dp, Color.White.copy(alpha = 0.16f), RoundedCornerShape(999.dp))
                    .clickable(onClick = onDismiss)
                    .padding(horizontal = 18.dp, vertical = 8.dp),
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun LiveModalTestBar(
    mode: Astra3DStage.Mode,
    doorTest: McuReader.DoorState?,
    beltSeats: IntArray,
    radarPreview: Radar?,
    rearcamTest: Modal3DHost.RearcamTestState?,
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .background(Color(0xFF141519).copy(alpha = 0.92f))
            .border(1.dp, Color.White.copy(alpha = 0.14f), RoundedCornerShape(20.dp))
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = {}
            )
            .padding(horizontal = 12.dp, vertical = 8.dp)
    ) {
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            when (mode) {
                Astra3DStage.Mode.DOOR -> {
                    val d = doorTest ?: McuReader.DoorState()
                    LiveTogglePill("LV", d.frontLeft) { Modal3DHost.startDoorTest(d.copy(frontLeft = !d.frontLeft)) }
                    LiveTogglePill("RV", d.frontRight) { Modal3DHost.startDoorTest(d.copy(frontRight = !d.frontRight)) }
                    LiveTogglePill("LA", d.rearLeft) { Modal3DHost.startDoorTest(d.copy(rearLeft = !d.rearLeft)) }
                    LiveTogglePill("RA", d.rearRight) { Modal3DHost.startDoorTest(d.copy(rearRight = !d.rearRight)) }
                    LiveTogglePill("Kap", d.bonnet) { Modal3DHost.startDoorTest(d.copy(bonnet = !d.bonnet)) }
                    LiveTogglePill("Klep", d.tailgate) { Modal3DHost.startDoorTest(d.copy(tailgate = !d.tailgate)) }
                    LiveTogglePill("Alles dicht", !d.anyOpen) { Modal3DHost.startDoorTest(McuReader.DoorState()) }
                }
                Astra3DStage.Mode.BELT -> {
                    val labels = listOf("LV", "RV", "LA", "MA", "RA")
                    labels.forEachIndexed { idx, lbl ->
                        val active = beltSeats.getOrNull(idx) == 1
                        LiveTogglePill(lbl, active) {
                            val next = beltSeats.copyOf()
                            next[idx] = if (active) 0 else 1
                            Modal3DHost.startBeltTest(next)
                        }
                    }
                    LiveTogglePill("Alles vast", beltSeats.none { it == 1 }) {
                        Modal3DHost.startBeltTest(intArrayOf(0, 0, 0, 0, 0))
                    }
                }
                Astra3DStage.Mode.PDC -> {
                    val cur = radarPreview
                    LiveTogglePill("Achter", cur?.rear?.any { (it ?: 0) > 0 } == true && cur.front.none { (it ?: 0) > 0 }) {
                        AlertPreview.showRadar(CarBox.sampleRadar(), persistent = true)
                    }
                    LiveTogglePill("Voor", cur?.front?.any { (it ?: 0) > 0 } == true && cur.rear.none { (it ?: 0) > 0 }) {
                        AlertPreview.showRadar(CarBox.sampleRadarFront(), persistent = true)
                    }
                    LiveTogglePill("Rondom", cur?.left?.any { (it ?: 0) > 0 } == true) {
                        AlertPreview.showRadar(CarBox.sampleRadarAll(), persistent = true)
                    }
                    LiveTogglePill("Uit (0)", cur?.active == false) {
                        AlertPreview.showRadar(Radar(emptyList(), emptyList(), emptyList(), emptyList()), persistent = true)
                    }
                }
                Astra3DStage.Mode.REARCAM -> {
                    val rc = rearcamTest ?: Modal3DHost.RearcamTestState()
                    LiveTogglePill("-30° L", rc.steeringDeg < -10f) {
                        Modal3DHost.startRearcamTest(rc.copy(steeringDeg = -30f))
                    }
                    LiveTogglePill("0° Recht", kotlin.math.abs(rc.steeringDeg) < 3f) {
                        Modal3DHost.startRearcamTest(rc.copy(steeringDeg = 0f))
                    }
                    LiveTogglePill("+30° R", rc.steeringDeg > 10f) {
                        Modal3DHost.startRearcamTest(rc.copy(steeringDeg = 30f))
                    }
                    LiveTogglePill("3D", rc.viewIdx == 1) { Modal3DHost.startRearcamTest(rc.copy(viewIdx = 1)) }
                    LiveTogglePill("360°", rc.viewIdx == 2) { Modal3DHost.startRearcamTest(rc.copy(viewIdx = 2)) }
                    LiveTogglePill("3/4", rc.viewIdx == 3) { Modal3DHost.startRearcamTest(rc.copy(viewIdx = 3)) }
                    LiveTogglePill("POV", rc.viewIdx == 0) { Modal3DHost.startRearcamTest(rc.copy(viewIdx = 0)) }
                    LiveTogglePill("Klep", rc.showBoot) { Modal3DHost.startRearcamTest(rc.copy(showBoot = !rc.showBoot)) }
                }
                Astra3DStage.Mode.SHOWCASE -> Unit
            }
        }
    }
}

@Composable
private fun LiveTogglePill(label: String, selected: Boolean, onClick: () -> Unit) {
    Text(
        text = label,
        color = if (selected) Color.White else Color.White.copy(alpha = 0.65f),
        fontSize = 12.sp,
        fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (selected) Color(0xFFFF1428).copy(alpha = 0.34f) else Color(0xFF22242A))
            .border(
                1.dp,
                if (selected) Color(0xFFFF1428).copy(alpha = 0.85f) else Color.White.copy(alpha = 0.14f),
                RoundedCornerShape(999.dp)
            )
            .clickable(onClick = onClick)
            .padding(horizontal = 11.dp, vertical = 6.dp),
    )
}
