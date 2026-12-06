package com.astra.apps

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.graphics.drawable.toBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.Locale

// Astra's colours (the same as Astra's settings)
private val Red = Color(0xFFFF1A12)
private val RedDeep = Color(0xFF8A0E08)
private val Bg = Color(0xFF000000)
private val PanelHi = Color(0xFF17171A)
private val Line = Color(0xFF232327)
private val TextHi = Color(0xFFF4F4F5)
private val TextLo = Color(0xFF9A9AA2)
private val Amber = Color(0xFFFFB020)
private val Green = Color(0xFF3DDC84)

private enum class Filter(val label: String) { ALL("All"), RUNNING("Measured"), BLOAT("Bloat"), OPTIONAL("Optional"), OFF("Switched off") }
private enum class Sort(val label: String) { USAGE("By usage"), NAME("By name") }

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Usage.load(this)
        setContent { Screen() }
    }
}

@Composable
private fun Screen() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var refresh by remember { mutableStateOf(0) }
    val apps by produceState<List<AppEntry>?>(null, refresh) { value = withContext(Dispatchers.IO) { Apps.list(context) } }
    val root by produceState<Boolean?>(null) { value = withContext(Dispatchers.IO) { Root.available() } }
    val usage by Usage.state.collectAsState()
    var filter by remember { mutableStateOf(Filter.ALL) }
    var sort by remember { mutableStateOf(Sort.USAGE) }
    var expanded by remember { mutableStateOf<String?>(null) }
    var confirm by remember { mutableStateOf<AppEntry?>(null) }
    // the clock for the progress bar
    val now by produceState(System.currentTimeMillis()) { while (true) { value = System.currentTimeMillis(); delay(1000) } }

    fun toggle(app: AppEntry, on: Boolean) {
        scope.launch {
            val ok = withContext(Dispatchers.IO) { Apps.setEnabled(context, app.pkg, on) }
            Toast.makeText(context, if (ok) "${app.label} ${if (on) "on" else "off: it will not start until you switch it on"}" else "Did not work (root?)", Toast.LENGTH_SHORT).show()
            refresh++
        }
    }

    Column(Modifier.fillMaxSize().background(Bg).padding(horizontal = 16.dp)) {
        Spacer(Modifier.height(16.dp))
        Text("Astra Apps", color = TextHi, fontSize = 24.sp, fontWeight = FontWeight.SemiBold)
        Text("What every app is, what it costs on this unit, and a switch that keeps it off.", color = TextLo, fontSize = 13.sp)
        Spacer(Modifier.height(12.dp))

        if (root == false) {
            Card { Text("No root: allow Astra Apps in Magisk, then open it again. Without root it can neither measure nor switch apps off.", color = Amber, fontSize = 13.sp, modifier = Modifier.padding(16.dp)) }
        }

        // ---- measuring
        Card {
            Column(Modifier.padding(16.dp)) {
                if (usage.running) {
                    val total = (usage.endsAt - usage.startedAt).coerceAtLeast(1)
                    val left = ((usage.endsAt - now) / 60_000).coerceAtLeast(0)
                    Text("Measuring: use the unit as you always do. $left min left.", color = TextHi, fontSize = 15.sp)
                    Spacer(Modifier.height(8.dp))
                    LinearProgressIndicator(
                        progress = { ((now - usage.startedAt).toFloat() / total).coerceIn(0f, 1f) },
                        modifier = Modifier.fillMaxWidth(), color = Red, trackColor = Line,
                    )
                    Spacer(Modifier.height(10.dp))
                    Pill("Stop") { MeasureService.stop(context) }
                } else {
                    val mins = usage.wallSeconds / 60
                    Text(
                        if (usage.byPackage.isEmpty()) "Measure what each app costs: CPU, memory and how often it starts. It runs in the background while you drive."
                        else "Last measurement: ${fmt(mins, 0)} min. Start a new one to measure again.",
                        color = TextHi, fontSize = 14.sp
                    )
                    Spacer(Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        for (m in listOf(10, 30, 60, 180)) Pill(if (m < 60) "$m min" else "${m / 60} h") { MeasureService.start(context, m) }
                    }
                }
            }
        }

        // ---- filters
        Row(Modifier.horizontalScroll(rememberScrollState()).padding(vertical = 8.dp)) {
            Filter.entries.forEach { f -> Chip(f.label, filter == f) { filter = f } }
            Spacer(Modifier.width(8.dp))
            Sort.entries.forEach { s -> Chip(s.label, sort == s) { sort = s } }
        }
        val off = remember(refresh) { Apps.switchedOff(context) }
        if (off.isNotEmpty()) {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.padding(bottom = 8.dp)) {
                Text("${off.size} switched off by Astra Apps", color = TextLo, fontSize = 13.sp, modifier = Modifier.weight(1f))
                Pill("Switch all back on") {
                    scope.launch {
                        val n = withContext(Dispatchers.IO) { Apps.enableAll(context) }
                        Toast.makeText(context, "$n apps back on", Toast.LENGTH_SHORT).show()
                        refresh++
                    }
                }
            }
        }

        val list = apps
        if (list == null) {
            Text("Reading the apps...", color = TextLo, modifier = Modifier.padding(16.dp))
        } else {
            val wall = usage.wallSeconds
            val shown = list.filter {
                when (filter) {
                    Filter.ALL -> true
                    Filter.RUNNING -> (usage.byPackage[it.pkg]?.samplesRunning ?: 0) > 0
                    Filter.BLOAT -> it.known.verdict == Verdict.BLOAT
                    Filter.OPTIONAL -> it.known.verdict == Verdict.OPTIONAL
                    Filter.OFF -> !it.enabled
                }
            }.let { l ->
                if (sort == Sort.NAME) l else l.sortedByDescending { a ->
                    val u = usage.byPackage[a.pkg]
                    (u?.avgCpu(wall) ?: 0.0) * 10 + (u?.avgRssMb ?: 0.0) / 10
                }
            }
            LazyColumn(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi)) {
                items(shown, key = { it.pkg }) { app ->
                    AppRow(app, usage.byPackage[app.pkg], wall, expanded == app.pkg,
                        onClick = { expanded = if (expanded == app.pkg) null else app.pkg },
                        onSwitch = { on ->
                            if (!on && app.known.verdict == Verdict.KEEP) confirm = app else toggle(app, on)
                        })
                    Box(Modifier.fillMaxWidth().padding(start = 64.dp).height(1.dp).background(Line))
                }
            }
        }
    }

    confirm?.let { app ->
        AlertDialog(
            onDismissRequest = { confirm = null },
            containerColor = PanelHi,
            title = { Text("Switch off ${app.label}?", color = TextHi) },
            text = { Text("Astra Apps advises keeping it: ${app.known.what}", color = TextLo) },
            confirmButton = { TextButton({ confirm = null; toggle(app, false) }) { Text("Switch off", color = Red) } },
            dismissButton = { TextButton({ confirm = null }) { Text("Keep it", color = TextHi) } },
        )
    }
}

@Composable
private fun AppRow(app: AppEntry, u: AppUsage?, wall: Double, open: Boolean, onClick: () -> Unit, onSwitch: (Boolean) -> Unit) {
    val context = LocalContext.current
    val icon by produceState<ImageBitmap?>(null, app.pkg) {
        value = withContext(Dispatchers.IO) {
            runCatching { context.packageManager.getApplicationIcon(app.pkg).toBitmap(72, 72).asImageBitmap() }.getOrNull()
        }
    }
    Column(Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 12.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(36.dp).clip(RoundedCornerShape(10.dp)).background(Line), contentAlignment = Alignment.Center) {
                icon?.let { Image(it, null, Modifier.size(32.dp)) }
            }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(app.label, color = if (app.enabled) TextHi else TextLo, fontSize = 16.sp, fontWeight = FontWeight.Medium,
                        maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false))
                    Spacer(Modifier.width(8.dp))
                    VerdictTag(app.known.verdict)
                }
                Text(usageLine(app, u, wall), color = if ((u?.avgCpu(wall) ?: 0.0) >= 5) Amber else TextLo, fontSize = 12.sp, maxLines = 1)
            }
            Spacer(Modifier.width(8.dp))
            if (app.lockedBecause != null) {
                Icon(Icons.Filled.Lock, "Locked", tint = TextLo, modifier = Modifier.size(20.dp))
            } else {
                Switch(
                    checked = app.enabled, onCheckedChange = onSwitch,
                    colors = SwitchDefaults.colors(checkedThumbColor = Color.White, checkedTrackColor = Red, uncheckedTrackColor = Line, uncheckedBorderColor = Line)
                )
            }
        }
        if (open) {
            Spacer(Modifier.height(8.dp))
            Text(app.known.what, color = TextHi, fontSize = 13.sp)
            app.lockedBecause?.takeIf { it != app.known.what }?.let { Text("Locked: $it", color = TextLo, fontSize = 12.sp) }
            if (app.lockedBecause != null && app.lockedBecause == app.known.what) Text("Locked: the unit needs it.", color = TextLo, fontSize = 12.sp)
            Text(app.pkg + if (app.system) " · system app" else " · installed by you", color = TextLo, fontSize = 11.sp)
            if (u != null && u.samplesRunning > 0) {
                Text(
                    "Average ${fmt(u.avgCpu(wall), 1)}% CPU (peak ${fmt(u.peakCpu, 0)}%), ${fmt(u.avgRssMb, 0)} MB memory (max ${u.maxRssKb / 1024} MB), " +
                        "running ${u.samplesRunning * 100 / maxOf(1, (wall / (Usage.INTERVAL_MS / 1000.0)).toInt())}% of the time" +
                        if (u.starts > 0) ", started ${u.starts}×" else "",
                    color = TextLo, fontSize = 12.sp
                )
            }
        }
    }
}

private fun usageLine(app: AppEntry, u: AppUsage?, wall: Double): String = when {
    !app.enabled -> "Switched off: does not start"
    u == null || u.samplesRunning == 0 -> if (wall > 0) "Did not run while measuring" else "Not measured yet"
    else -> "${fmt(u.avgCpu(wall), 1)}% CPU · ${fmt(u.avgRssMb, 0)} MB" + if (u.starts > 0) " · started ${u.starts}×" else ""
}

private fun fmt(v: Double, decimals: Int) = String.format(Locale.US, "%.${decimals}f", v)

@Composable
private fun VerdictTag(v: Verdict) {
    val c = when (v) {
        Verdict.PROTECTED -> TextLo
        Verdict.KEEP -> Green
        Verdict.OPTIONAL -> Amber
        Verdict.BLOAT -> Red
        Verdict.UNKNOWN -> TextLo
    }
    Text(v.label, color = c, fontSize = 11.sp, fontWeight = FontWeight.SemiBold,
        modifier = Modifier.border(1.dp, c, RoundedCornerShape(50)).padding(horizontal = 8.dp, vertical = 1.dp))
}

@Composable
private fun Card(content: @Composable () -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi)) { content() }
    Spacer(Modifier.height(10.dp))
}

@Composable
private fun Chip(text: String, selected: Boolean, onClick: () -> Unit) {
    Box(
        Modifier.padding(end = 8.dp).clip(RoundedCornerShape(50)).background(if (selected) Red else PanelHi)
            .border(1.dp, if (selected) Red else Line, RoundedCornerShape(50))
            .clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 8.dp)
    ) { Text(text, color = Color.White, fontSize = 13.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal) }
}

@Composable
private fun Pill(text: String, onClick: () -> Unit) {
    Box(
        Modifier.clip(RoundedCornerShape(50)).background(Brush.linearGradient(listOf(Red, RedDeep)))
            .clickable(onClick = onClick).padding(horizontal = 18.dp, vertical = 10.dp)
    ) { Text(text, color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.SemiBold) }
}
