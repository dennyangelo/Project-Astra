package com.openauto.dash

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.DirectionsCar
import androidx.compose.material.icons.filled.Highlight
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Science
import androidx.compose.material.icons.filled.SkipNext
import androidx.compose.material.icons.filled.Stop
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Vehicle
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs

private val CanBg = Color(0xFF070709)
private val CanCard = Color(0xFF101014)
private val CanCardHi = Color(0xFF18181E)
private val CanRed = Color(0xFFFF1A12)
private val CanGreen = Color(0xFF28D17C)
private val CanAmber = Color(0xFFFFB020)
private val CanMuted = Color(0xFF9A9AA2)

/**
 * Standalone launcher entry ("CAN Test") + in-Astra diagnostic pane that walks through each
 * car function (blinkers, hazards, lighting modes, foot brake, handbrake, steering angle,
 * reverse, doors, seatbelts, AC, speed/RPM) and checks whether the connected CAN-box /
 * MyCar service delivers mapped values AND/OR raw byte/bit changes on the bus.
 */
class CanDiagnosticActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            OpenAutoDashTheme {
                val context = LocalContext.current
                var mode by remember { mutableStateOf(DashThemeStore.load(context)) }
                var appearance by remember { mutableStateOf(DashThemeStore.loadAppearance(context)) }
                var effects by remember { mutableStateOf(DashThemeStore.loadEffects(context)) }
                LaunchedEffect(Unit) { DashThemeStore.modeAsked.collect { mode = it } }
                LaunchedEffect(Unit) { DashThemeStore.appearanceAsked.collect { appearance = it } }
                DashColors.Sync(mode, appearance, effects)
                CanDiagnosticScreen(showBack = true, onBack = { finish() })
            }
        }
    }
}

internal enum class CanProbeVerdict { UNTESTED, MAPPED_OK, RAW_ONLY, NOT_RECEIVED }

internal data class CanProbeSpec(
    val id: String,
    val title: String,
    val instruction: String,
    val busKeyHint: String,
    val settingHint: String? = null
)

internal data class CanLiveSnapshot(
    val ignition: Boolean?,
    val leftBlinker: Boolean,
    val rightBlinker: Boolean,
    val lights: List<CarLight>,
    val headlights: Boolean?,
    val brake: Boolean?,
    val handbrake: Boolean?,
    val steerDeg: Double?,
    val reverse: Boolean?,
    val doors: McuReader.DoorState?,
    val driverBeltFastened: Boolean?,
    val climate: Climate?,
    val speedKmh: Double?,
    val rpm: Double?,
    val outsideTemp: Double?
)

internal object CanDiffHelper {
    private val rawPrefixes = listOf("share:", "can:", "bc:", "fyt:", "tw:", "prop:")

    fun isRelevantRawKey(key: String): Boolean = rawPrefixes.any { key.startsWith(it) }

    /**
     * Compares [baseline] and [current] raw source maps (`share:*`, `can:*`, `bc:*`, etc.)
     * and returns human-readable byte/bit or value changes.
     */
    fun diffRawSources(baseline: Map<String, String>, current: Map<String, String>): List<String> {
        val diffs = ArrayList<String>()
        for ((k, cur) in current) {
            if (!isRelevantRawKey(k)) continue
            val prev = baseline[k]
            if (prev == cur) continue
            if (prev == null) {
                diffs += "$k NEW=$cur"
                continue
            }
            val prevBytes = parseHexBytes(prev)
            val curBytes = parseHexBytes(cur)
            if (prevBytes != null && curBytes != null) {
                val maxLen = maxOf(prevBytes.size, curBytes.size)
                val changed = ArrayList<String>()
                for (i in 0 until maxLen) {
                    val a = prevBytes.getOrElse(i) { 0 }
                    val b = curBytes.getOrElse(i) { 0 }
                    if (a != b) {
                        val xor = a xor b
                        val bits = (0..7).filter { ((xor shr it) and 1) == 1 }.joinToString(",") { "b$it" }
                        changed += "b[$i] %02X->%02X (%s)".format(a, b, bits)
                    }
                }
                if (changed.isNotEmpty()) {
                    diffs += "$k: ${changed.take(4).joinToString(" ")}"
                }
            } else {
                diffs += "$k: $prev -> $cur"
            }
        }
        return diffs
    }

    internal fun parseHexBytes(raw: String): IntArray? {
        val tokens = raw.trim().split(Regex("\\s+")).filter { it.isNotEmpty() }
        if (tokens.size < 2 || tokens.any { it.length > 2 }) return null
        val out = IntArray(tokens.size)
        for (i in tokens.indices) {
            out[i] = tokens[i].toIntOrNull(16) ?: return null
        }
        return out
    }
}

private val PROBES = listOf(
    CanProbeSpec(
        id = "ignition",
        title = "1. Contact / ACC aan",
        instruction = "Zet het contact op ACC of start de motor (of zet contact even uit en weer aan).",
        busKeyHint = "K.IGNITION • share:2 b[6] bit 7 (0x80)",
        settingHint = "MyCar › Car info page (KeyCarInfoEnable = 1)"
    ),
    CanProbeSpec(
        id = "left_blinker",
        title = "2. Knipperlicht Links",
        instruction = "Zet richtingaanwijzer LINKS aan voor minstens 2 knippers.",
        busKeyHint = "K.INDICATORS.left • share:2 b[2] bit 2 (0x04)"
    ),
    CanProbeSpec(
        id = "right_blinker",
        title = "3. Knipperlicht Rechts",
        instruction = "Zet richtingaanwijzer RECHTS aan voor minstens 2 knippers.",
        busKeyHint = "K.INDICATORS.right • share:2 b[2] bit 3 (0x08)"
    ),
    CanProbeSpec(
        id = "hazard",
        title = "4. Alarmlichten (Gevarenlicht)",
        instruction = "Druk de rode alarmlichten-knop (driehoek) in.",
        busKeyHint = "CarLight.HAZARD • share:2 b[2] bit 1 (0x02)"
    ),
    CanProbeSpec(
        id = "sidelights",
        title = "5. Stadslicht / DRL",
        instruction = "Draai lichtschakelaar van UIT naar Stadslicht / Parkeerlicht.",
        busKeyHint = "CarLight.SIDELIGHTS • share:2 b[3] bit 7 (0x80)"
    ),
    CanProbeSpec(
        id = "dipped",
        title = "6. Dimlicht (Koplampen)",
        instruction = "Zet Dimlicht aan (of dek de lichtsensor af op AUTO).",
        busKeyHint = "CarLight.DIPPED / K.HEADLIGHTS • share:2 b[2] bit 6 (0x40) / dim_screen",
        settingHint = "Display › Dim with headlights (dim_screen = 1)"
    ),
    CanProbeSpec(
        id = "high_beam",
        title = "7. Grootlicht",
        instruction = "Trek of duw de hendel op Grootlicht / seinen.",
        busKeyHint = "CarLight.MAIN_BEAM • share:2 b[2] bit 7 (0x80)"
    ),
    CanProbeSpec(
        id = "front_fog",
        title = "8. Mistlicht Voor",
        instruction = "Zet Mistlampen VOOR aan (dimlicht meestal vereist).",
        busKeyHint = "CarLight.FRONT_FOG • share:2 b[2] bit 5 (0x20)"
    ),
    CanProbeSpec(
        id = "rear_fog",
        title = "9. Mistlicht Achter",
        instruction = "Zet Mistachterlicht aan.",
        busKeyHint = "CarLight.REAR_FOG • share:2 b[2] bit 4 (0x10)"
    ),
    CanProbeSpec(
        id = "brake",
        title = "10. Voetrem (Rempedaal)",
        instruction = "Trap het rempedaal stevig in en houd 2 sec vast.",
        busKeyHint = "K.BRAKE • Ruwe diff checkt of Opel/Peugeot PSA-box dit doorstuurt!"
    ),
    CanProbeSpec(
        id = "handbrake",
        title = "11. Handrem",
        instruction = "Trek de handrem aan en zet weer los.",
        busKeyHint = "K.HANDBRAKE • share:2 b[6] bit 4 (0x10)"
    ),
    CanProbeSpec(
        id = "steering",
        title = "12. Stuurwiel draaien",
        instruction = "Draai het stuur ~90 graden naar links en naar rechts.",
        busKeyHint = "K.STEERING_ANGLE • swa / KeyDefaultTraceAngle",
        settingHint = "Camera › Guide lines (Global KeyTrackSwitch = 1)"
    ),
    CanProbeSpec(
        id = "reverse",
        title = "13. Achteruit (R)",
        instruction = "Zet de versnellingsbak even in R (Achteruit).",
        busKeyHint = "K.REVERSE • sys.qf.backcar_state / BACKCAR_START"
    ),
    CanProbeSpec(
        id = "doors_belt",
        title = "14. Deur open & Gordel los",
        instruction = "Open het bestuurdersportier of klik de gordel los/vast.",
        busKeyHint = "K.DOORS / K.DRIVER_BELT • share:3 / share:2",
        settingHint = "MyCar › KeyDoorNotShow = 0 & KeySafeBeltTip = 1"
    ),
    CanProbeSpec(
        id = "ac_engine",
        title = "15. Airco temp & Toeren/Snelheid",
        instruction = "Verstel airco-temperatuur 1 stap of geef even gas (stationair->1500 rpm).",
        busKeyHint = "K.CLIMATE • K.RPM • K.VEHICLE_SPEED • share:1",
        settingHint = "MyCar › Climate pop-up (KeyAcPopupWindow = 1)"
    )
)

private fun isProbeMappedActive(id: String, snap: CanLiveSnapshot, startSteer: Double?): Boolean =
    when (id) {
        "ignition" -> snap.ignition == true
        "left_blinker" -> snap.leftBlinker
        "right_blinker" -> snap.rightBlinker
        "hazard" -> CarLight.HAZARD in snap.lights || (snap.leftBlinker && snap.rightBlinker)
        "sidelights" -> CarLight.SIDELIGHTS in snap.lights || CarLight.DIPPED in snap.lights
        "dipped" -> CarLight.DIPPED in snap.lights || snap.headlights == true
        "high_beam" -> CarLight.MAIN_BEAM in snap.lights
        "front_fog" -> CarLight.FRONT_FOG in snap.lights
        "rear_fog" -> CarLight.REAR_FOG in snap.lights
        "brake" -> snap.brake == true
        "handbrake" -> snap.handbrake == true
        "steering" -> {
            val s = snap.steerDeg
            if (s == null) false
            else if (startSteer != null) abs(s - startSteer) >= 8.0
            else abs(s) >= 8.0
        }
        "reverse" -> snap.reverse == true
        "doors_belt" -> snap.doors?.anyOpen == true || snap.driverBeltFastened == false
        "ac_engine" -> snap.climate != null || (snap.rpm ?: 0.0) > 400.0 || (snap.speedKmh ?: 0.0) > 1.0
        else -> false
    }

@Composable
internal fun CanDiagnosticScreen(
    showBack: Boolean = false,
    onBack: () -> Unit = {}
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    DisposableEffect(context) {
        SignalSources.start(context)
        onDispose { SignalSources.stop() }
    }

    val rawValues by SignalSources.values.collectAsState()
    val canRootOk by SignalSources.canReadable.collectAsState()

    val ignition by Vehicle.bus.value(K.IGNITION).collectAsState(null)
    val indicators by Vehicle.bus.value(K.INDICATORS).collectAsState(null)
    val lights by Vehicle.bus.value(K.LIGHTS).collectAsState(null)
    val headlights by Vehicle.bus.value(K.HEADLIGHTS).collectAsState(null)
    val brake by Vehicle.bus.value(K.BRAKE).collectAsState(null)
    val handbrake by Vehicle.bus.value(K.HANDBRAKE).collectAsState(null)
    val steerDeg by Vehicle.bus.value(K.STEERING_ANGLE).collectAsState(null)
    val reverse by Vehicle.bus.value(K.REVERSE).collectAsState(null)
    val doors by Vehicle.bus.value(K.DOORS).collectAsState(null)
    val driverBelt by Vehicle.bus.value(K.DRIVER_BELT).collectAsState(null)
    val climate by Vehicle.bus.value(K.CLIMATE).collectAsState(null)
    val speedKmh by Vehicle.bus.value(K.VEHICLE_SPEED).collectAsState(null)
    val rpm by Vehicle.bus.value(K.RPM).collectAsState(null)
    val outsideTemp by Vehicle.bus.value(K.OUTSIDE_TEMP).collectAsState(null)

    val live = CanLiveSnapshot(
        ignition = ignition,
        leftBlinker = indicators?.left == true,
        rightBlinker = indicators?.right == true,
        lights = lights.orEmpty(),
        headlights = headlights,
        brake = brake,
        handbrake = handbrake,
        steerDeg = steerDeg,
        reverse = reverse,
        doors = doors,
        driverBeltFastened = driverBelt,
        climate = climate,
        speedKmh = speedKmh,
        rpm = rpm,
        outsideTemp = outsideTemp
    )

    var activeIdx by remember { mutableIntStateOf(0) }
    var autoScan by remember { mutableStateOf(false) }
    var baseline by remember { mutableStateOf<Map<String, String>>(emptyMap()) }
    var startSteer by remember { mutableStateOf<Double?>(null) }
    var lastRawWatch by remember { mutableStateOf<Map<String, String>>(emptyMap()) }
    var recentLog by remember { mutableStateOf<List<String>>(emptyList()) }

    val verdicts = remember { mutableStateMapOf<String, CanProbeVerdict>() }
    val diffDetails = remember { mutableStateMapOf<String, String>() }

    // Continuous raw byte monitor for diagnostics log.
    LaunchedEffect(rawValues) {
        if (baseline.isEmpty() && rawValues.isNotEmpty()) {
            baseline = rawValues
            lastRawWatch = rawValues
            startSteer = live.steerDeg
            return@LaunchedEffect
        }
        val delta = CanDiffHelper.diffRawSources(lastRawWatch, rawValues)
        if (delta.isNotEmpty()) {
            val ts = SimpleDateFormat("HH:mm:ss", Locale.getDefault()).format(Date())
            val lines = delta.map { "[$ts] $it" }
            recentLog = (lines + recentLog).take(14)
            lastRawWatch = rawValues
        }
    }

    val currentSpec = PROBES[activeIdx]
    val stepDiffs = remember(rawValues, baseline, activeIdx) {
        if (baseline.isEmpty()) emptyList() else CanDiffHelper.diffRawSources(baseline, rawValues)
    }

    // Evaluate active probe in real time.
    LaunchedEffect(activeIdx, live, stepDiffs) {
        val mapped = isProbeMappedActive(currentSpec.id, live, startSteer)
        when {
            mapped -> {
                verdicts[currentSpec.id] = CanProbeVerdict.MAPPED_OK
                diffDetails[currentSpec.id] = stepDiffs.firstOrNull() ?: "Direct via Astra Vehicle.bus"
            }
            stepDiffs.isNotEmpty() && verdicts[currentSpec.id] != CanProbeVerdict.MAPPED_OK -> {
                verdicts[currentSpec.id] = CanProbeVerdict.RAW_ONLY
                diffDetails[currentSpec.id] = stepDiffs.take(2).joinToString(" | ")
            }
        }
    }

    // Auto-scan mode: capture step, advance once detected or timeout after 9s.
    LaunchedEffect(autoScan, activeIdx) {
        if (!autoScan) return@LaunchedEffect
        baseline = rawValues
        startSteer = live.steerDeg
        val deadline = System.currentTimeMillis() + 9_000L
        while (autoScan && System.currentTimeMillis() < deadline) {
            val v = verdicts[PROBES[activeIdx].id]
            if (v == CanProbeVerdict.MAPPED_OK || v == CanProbeVerdict.RAW_ONLY) {
                delay(1_200L)
                break
            }
            delay(250L)
        }
        if (!autoScan) return@LaunchedEffect
        val v = verdicts[PROBES[activeIdx].id]
        if (v == null || v == CanProbeVerdict.UNTESTED) {
            verdicts[PROBES[activeIdx].id] = CanProbeVerdict.NOT_RECEIVED
        }
        if (activeIdx < PROBES.lastIndex) {
            activeIdx++
            baseline = rawValues
            startSteer = live.steerDeg
        } else {
            autoScan = false
        }
    }

    // MyCar & CarSettings live switch health.
    var settingsTick by remember { mutableIntStateOf(0) }
    var fixingSwitches by remember { mutableStateOf(false) }
    val requiredSwitches = remember {
        listOf(
            UnitSettingsCatalog.camera.first { it.key == "KeyTrackSwitch" },
            UnitSettingsCatalog.carGeneral.first { it.key == "KeyCarInfoEnable" },
            UnitSettingsCatalog.carClimate.first { it.key == "KeyAcPopupWindow" },
            UnitSettingsCatalog.carPopups.first { it.key == "KeyDoorNotShow" },
            UnitSettingsCatalog.carPopups.first { it.key == "KeySafeBeltTip" },
            UnitSettingsCatalog.display.first { it.key == "dim_screen" }
        )
    }

    fun resetStep(idx: Int) {
        activeIdx = idx
        baseline = rawValues
        startSteer = live.steerDeg
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(CanBg)
            .padding(20.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Header
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                if (showBack) {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Terug", tint = Color.White)
                    }
                }
                Icon(Icons.Filled.Science, contentDescription = null, tint = CanRed, modifier = Modifier.size(26.dp))
                Column {
                    Text("CAN-bus Live Diagnose (Peugeot / Opel / Astra)", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                    Text(
                        "Test of jouw echte CAN-box deze signalen doorgeeft via share: / can: / bc: • Root CAN: ${if (canRootOk) "JA" else "NEE"}",
                        color = CanMuted,
                        fontSize = 13.sp
                    )
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(
                    onClick = {
                        if (autoScan) autoScan = false
                        else {
                            verdicts.clear()
                            diffDetails.clear()
                            activeIdx = 0
                            autoScan = true
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = if (autoScan) CanAmber else CanRed, contentColor = Color.White)
                ) {
                    Icon(if (autoScan) Icons.Filled.Stop else Icons.Filled.PlayArrow, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(if (autoScan) "Stop Auto-Scan" else "Start Auto-Scan (15 stappen)")
                }
                OutlinedButton(onClick = {
                    val i = Intent(context, AllSettingsActivity::class.java).apply {
                        putExtra(AllSettingsActivity.EXTRA_GROUP, "CAR")
                    }
                    context.startActivity(i)
                }) {
                    Icon(Icons.Filled.Build, contentDescription = null, modifier = Modifier.size(16.dp), tint = Color.White)
                    Spacer(Modifier.width(6.dp))
                    Text("MyCar Instellingen", color = Color.White)
                }
            }
        }

        // Active Step Card
        val curVerdict = verdicts[currentSpec.id] ?: CanProbeVerdict.UNTESTED
        val borderColor = when (curVerdict) {
            CanProbeVerdict.MAPPED_OK -> CanGreen
            CanProbeVerdict.RAW_ONLY -> CanAmber
            CanProbeVerdict.NOT_RECEIVED -> CanRed
            CanProbeVerdict.UNTESTED -> Color(0xFF2B2B35)
        }
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(18.dp))
                .background(CanCardHi)
                .border(1.5.dp, borderColor, RoundedCornerShape(18.dp))
                .padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text(currentSpec.title, color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                VerdictBadge(curVerdict)
            }
            Text(currentSpec.instruction, color = Color(0xFFE6E6EA), fontSize = 15.sp)
            Text("Signaal: ${currentSpec.busKeyHint}", color = CanMuted, fontSize = 12.sp, fontFamily = FontFamily.Monospace)
            currentSpec.settingHint?.let {
                Text("Vereiste MyCar/Unit setting: $it", color = CanAmber, fontSize = 12.sp)
            }
            diffDetails[currentSpec.id]?.let { detail ->
                Text("Gedetecteerd: $detail", color = CanGreen, fontSize = 12.sp, fontFamily = FontFamily.Monospace)
            }
            if (stepDiffs.isNotEmpty()) {
                Text(
                    "Live ruwe CAN diff t.o.v. baseline: ${stepDiffs.take(3).joinToString(" | ")}",
                    color = CanAmber,
                    fontSize = 12.sp,
                    fontFamily = FontFamily.Monospace
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.padding(top = 4.dp)) {
                OutlinedButton(onClick = { resetStep(activeIdx) }) {
                    Icon(Icons.Filled.Refresh, contentDescription = null, tint = Color.White, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Herbaseline deze stap", color = Color.White)
                }
                OutlinedButton(onClick = {
                    if (verdicts[currentSpec.id] == null || verdicts[currentSpec.id] == CanProbeVerdict.UNTESTED) {
                        verdicts[currentSpec.id] = CanProbeVerdict.NOT_RECEIVED
                    }
                    resetStep((activeIdx + 1) % PROBES.size)
                }) {
                    Icon(Icons.Filled.SkipNext, contentDescription = null, tint = Color.White, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Markeer & Volgende", color = Color.White)
                }
            }
        }

        // Live Matrix of All 15 Probes
        Text("OVERZICHT ALLE 15 CAN-BUS FUNCTIES (tik om handmatig te testen)", color = CanRed, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.sp)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(CanCard)
        ) {
            PROBES.forEachIndexed { idx, spec ->
                val v = verdicts[spec.id] ?: CanProbeVerdict.UNTESTED
                val selected = idx == activeIdx
                if (idx > 0) Box(Modifier.fillMaxWidth().height(1.dp).background(Color(0xFF1D1D24)))
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(if (selected) Color(0xFF1B161A) else Color.Transparent)
                        .clickable {
                            autoScan = false
                            resetStep(idx)
                        }
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f).padding(end = 10.dp)) {
                        Text(spec.title, color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                        val info = diffDetails[spec.id] ?: spec.busKeyHint
                        Text(info, color = CanMuted, fontSize = 11.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, fontFamily = FontFamily.Monospace)
                    }
                    VerdictBadge(v)
                }
            }
        }

        // Live Decoded Bus State Strip
        Text("HUIDIGE LIVE WAARDEN UIT VEHICLE.BUS", color = CanRed, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.sp)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            LivePill("Contact", live.ignition?.let { if (it) "AAN" else "UIT" } ?: "—", live.ignition == true)
            LivePill("Pinker L/R", "${if (live.leftBlinker) "L " else ""}${if (live.rightBlinker) "R" else ""}".ifBlank { "UIT" }, live.leftBlinker || live.rightBlinker)
            LivePill("Lichten", if (live.lights.isEmpty()) (if (live.headlights == true) "AAN" else "UIT") else live.lights.joinToString("+"), live.lights.isNotEmpty() || live.headlights == true)
            LivePill("Voetrem", live.brake?.let { if (it) "INGETRAPT" else "LOS" } ?: "NIET GEMAPT", live.brake == true)
            LivePill("Handrem", live.handbrake?.let { if (it) "AAN" else "LOS" } ?: "—", live.handbrake == true)
            LivePill("Stuur", live.steerDeg?.let { "${it.toInt()}°" } ?: "—", live.steerDeg != null)
            LivePill("R", live.reverse?.let { if (it) "ACHTERUIT" else "N/V" } ?: "—", live.reverse == true)
            LivePill("RPM", live.rpm?.let { "${it.toInt()}" } ?: "—", (live.rpm ?: 0.0) > 0)
            LivePill("Snelheid", live.speedKmh?.let { "${it.toInt()} km/u" } ?: "—", (live.speedKmh ?: 0.0) > 0)
            LivePill("Buiten", live.outsideTemp?.let { "${it.toInt()}°C" } ?: "—", live.outsideTemp != null)
        }

        // MyCar / CarSettings Prerequisites Card
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(CanCard)
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text("MYCAR & UNIT SETTINGS VOOR DETECTIE", color = CanRed, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.sp)
                Button(
                    enabled = !fixingSwitches,
                    onClick = {
                        fixingSwitches = true
                        scope.launch {
                            withContext(Dispatchers.IO) {
                                requiredSwitches.forEach { UnitSettingsCatalog.write(context, it, true) }
                            }
                            settingsTick++
                            fixingSwitches = false
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = CanRed, contentColor = Color.White)
                ) {
                    Text(if (fixingSwitches) "Bezig..." else "Zet alle benodigde switches AAN", fontSize = 12.sp)
                }
            }
            val switchValues = remember(settingsTick) {
                requiredSwitches.map { sw -> sw to UnitSettingsCatalog.read(context, sw) }
            }
            switchValues.forEach { (sw, cur) ->
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("${sw.title} (${sw.key})", color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                        Text(sw.detail, color = CanMuted, fontSize = 11.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    }
                    val statusText = when (cur) {
                        true -> "AAN (OK)"
                        false -> "UIT (Zet AAN)"
                        null -> "Onbekend"
                    }
                    val statusColor = when (cur) {
                        true -> CanGreen
                        false -> CanAmber
                        null -> CanMuted
                    }
                    Text(statusText, color = statusColor, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }

        // Live Raw Byte Log
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(Color(0xFF0A0A0D))
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Text("RUWE CAN / DATA_SHARE / BROADCAST LOG (LAATSTE 14 WIJZIGINGEN)", color = CanRed, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
            if (recentLog.isEmpty()) {
                Text("Nog geen ruwe wijzigingen sinds openen. Bedien een hendel/pedaal/knop in de auto...", color = CanMuted, fontSize = 12.sp)
            } else {
                recentLog.forEach { line ->
                    Text(line, color = Color(0xFFD5D5DC), fontSize = 11.sp, fontFamily = FontFamily.Monospace)
                }
            }
        }
    }
}

@Composable
private fun VerdictBadge(v: CanProbeVerdict) {
    val (label, bg, fg) = when (v) {
        CanProbeVerdict.MAPPED_OK -> Triple("ASTRA + CAN OK", Color(0x2828D17C), CanGreen)
        CanProbeVerdict.RAW_ONLY -> Triple("RUW SIGNAAL GEZIEN", Color(0x28FFB020), CanAmber)
        CanProbeVerdict.NOT_RECEIVED -> Triple("NIET ONTVANGEN", Color(0x28FF1A12), CanRed)
        CanProbeVerdict.UNTESTED -> Triple("NOG NIET GETEST", Color(0xFF1F1F26), CanMuted)
    }
    Surface(color = bg, shape = RoundedCornerShape(999.dp)) {
        Text(label, color = fg, fontSize = 11.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp))
    }
}

@Composable
private fun LivePill(label: String, value: String, active: Boolean) {
    Row(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (active) Color(0x33FF1A12) else CanCard)
            .border(1.dp, if (active) CanRed else Color(0xFF26262F), RoundedCornerShape(999.dp))
            .padding(horizontal = 12.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(if (active) CanGreen else CanMuted))
        Text("$label: $value", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Medium)
    }
}
