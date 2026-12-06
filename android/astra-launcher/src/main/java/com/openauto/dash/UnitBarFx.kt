package com.openauto.dash

import android.content.Context
import android.provider.Settings
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.border
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Animation
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.GraphicEq
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.floor
import kotlin.math.roundToInt
import kotlin.math.sin

/*
 * The head unit's own bottom bar (com.qf.navigationbar) and its music
 * visualizer, drawn by the LSPosed module "Astra SystemUI Motion"
 * (custom_bars_only/astra_sysui_motion). This pane only writes the switches;
 * the module watches them, so the real bar changes while you choose.
 * Settings.Global, written with WRITE_SECURE_SETTINGS (granted on the unit).
 */
internal object UnitBarFx {
    const val STYLE = "astra_vis_style"
    const val TOP = "astra_vis_top"
    const val DEMO = "astra_vis_demo"
    const val IMMERSIVE = "astra_nav_immersive"
    const val HIDE_MS = "astra_nav_hide_ms"
    const val MOTION = "astra_fx_motion"

    fun get(context: Context, key: String, def: Int): Int =
        runCatching { Settings.Global.getInt(context.contentResolver, key, def) }.getOrDefault(def)

    fun put(context: Context, key: String, value: Int) {
        runCatching { Settings.Global.putInt(context.contentResolver, key, value) }
    }
}

private val Red = Color(0xFFFF1A12)
private val RedHot = Color(0xFFFF6A52)
private val RedDim = Color(0xFF3A0C0A)

@Composable
internal fun UnitBarFxSetting() {
    val context = LocalContext.current
    var style by remember { mutableIntStateOf(UnitBarFx.get(context, UnitBarFx.STYLE, 1)) }
    var top by remember { mutableStateOf(UnitBarFx.get(context, UnitBarFx.TOP, 1) != 0) }
    var demo by remember { mutableStateOf(UnitBarFx.get(context, UnitBarFx.DEMO, 0) != 0) }
    var immersive by remember { mutableStateOf(UnitBarFx.get(context, UnitBarFx.IMMERSIVE, 0) != 0) }
    var motion by remember { mutableStateOf(UnitBarFx.get(context, UnitBarFx.MOTION, 1) != 0) }
    var hideSec by remember { mutableFloatStateOf(UnitBarFx.get(context, UnitBarFx.HIDE_MS, 5000) / 1000f) }

    // one clock for every preview
    var t by remember { mutableFloatStateOf(0f) }
    LaunchedEffect(Unit) {
        val start = withFrameNanos { it }
        while (true) withFrameNanos { t = (it - start) / 1e9f }
    }

    SettingsSection(stringResource(R.string.unit_bar_fx_title))
    Text(
        stringResource(R.string.unit_bar_fx_detail),
        color = DashColors.TextSecondary,
        style = MaterialTheme.typography.bodySmall,
        modifier = Modifier.padding(start = 12.dp, end = 12.dp, bottom = 10.dp)
    )
    val names = listOf(
        R.string.unit_bar_style_stock, R.string.unit_bar_style_led, R.string.unit_bar_style_wave,
        R.string.unit_bar_style_mirror, R.string.unit_bar_style_plasma, R.string.unit_bar_style_dots
    )
    for (row in 0..1) {
        Row(
            Modifier.fillMaxWidth().padding(horizontal = 8.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            for (col in 0..2) {
                val s = row * 3 + col
                StyleCard(
                    name = stringResource(names[s]),
                    style = s,
                    selected = style == s,
                    t = t,
                    modifier = Modifier.weight(1f)
                ) {
                    style = s
                    UnitBarFx.put(context, UnitBarFx.STYLE, s)
                }
            }
        }
    }
    Spacer(Modifier.height(8.dp))
    SettingsToggle(
        Icons.Filled.GraphicEq, stringResource(R.string.unit_bar_top_vis),
        stringResource(R.string.unit_bar_top_vis_detail), top, enabled = style != 0
    ) { top = it; UnitBarFx.put(context, UnitBarFx.TOP, if (it) 1 else 0) }
    SettingsToggle(
        Icons.Filled.MusicNote, stringResource(R.string.unit_bar_demo),
        stringResource(R.string.unit_bar_demo_detail), demo, enabled = style != 0
    ) { demo = it; UnitBarFx.put(context, UnitBarFx.DEMO, if (it) 1 else 0) }
    SettingsToggle(
        Icons.Filled.Animation, stringResource(R.string.unit_bar_motion),
        stringResource(R.string.unit_bar_motion_detail), motion
    ) { motion = it; UnitBarFx.put(context, UnitBarFx.MOTION, if (it) 1 else 0) }
    SettingsToggle(
        Icons.Filled.Fullscreen, stringResource(R.string.unit_bar_immersive),
        stringResource(R.string.unit_bar_immersive_detail), immersive
    ) { immersive = it; UnitBarFx.put(context, UnitBarFx.IMMERSIVE, if (it) 1 else 0) }
    if (immersive) {
        Row(
            modifier = Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Filled.Timer, contentDescription = null, tint = DashColors.TextSecondary, modifier = Modifier.size(24.dp))
            Spacer(Modifier.width(14.dp))
            Text(
                stringResource(R.string.unit_bar_hide_after, hideSec.roundToInt()),
                color = DashColors.TextPrimary,
                style = MaterialTheme.typography.bodyLarge,
                maxLines = 1,
                modifier = Modifier.widthIn(min = 170.dp)
            )
            Spacer(Modifier.width(12.dp))
            Slider(
                value = hideSec,
                onValueChange = { hideSec = it },
                onValueChangeFinished = { UnitBarFx.put(context, UnitBarFx.HIDE_MS, hideSec.roundToInt() * 1000) },
                valueRange = 2f..15f,
                steps = 12,
                colors = SliderDefaults.colors(
                    thumbColor = Color.White,
                    activeTrackColor = DashColors.Accent,
                    inactiveTrackColor = DashColors.CardHi,
                    activeTickColor = Color.Transparent,
                    inactiveTickColor = Color.Transparent
                ),
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun StyleCard(name: String, style: Int, selected: Boolean, t: Float, modifier: Modifier, onClick: () -> Unit) {
    val tap = rememberTapFeedback()
    Column(
        modifier
            .clip(DashShape.Medium)
            .background(if (selected) Red.copy(alpha = 0.10f) else DashColors.CardHi.copy(alpha = 0.5f))
            .border(if (selected) 2.dp else 1.dp, if (selected) Red else DashColors.Line, DashShape.Medium)
            .clickable(role = Role.RadioButton) { tap(); onClick() }
            .padding(10.dp)
    ) {
        Canvas(
            Modifier.fillMaxWidth().height(34.dp).clip(DashShape.Medium).background(Color(0xFF0B0505))
        ) { drawPreview(style, t) }
        Spacer(Modifier.height(8.dp))
        Text(
            name,
            color = if (selected) DashColors.TextPrimary else DashColors.TextSecondary,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
            style = MaterialTheme.typography.bodyMedium,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

/** A fake but music-like spectrum: kick, moving mids, off-beat hats. */
private fun spectrum(u: Float, t: Float): Float {
    val beat = t * 124f / 60f
    val frac = beat - floor(beat)
    val kick = exp(-frac * 5f)
    val off = exp(-(((beat + 0.5f) % 1f)) * 9f)
    val bass = kick * exp(-u * 7f)
    val mid = 0.45f + 0.25f * sin(t * 2.1f + u * 9f) + 0.15f * sin(t * 5.3f - u * 17f)
    return (0.9f * bass + mid * (0.55f - 0.25f * u) + off * u * u * 0.8f).coerceIn(0f, 1f)
}

/** The same five looks as the module, small: the bar at 60% volume. */
private fun DrawScope.drawPreview(style: Int, t: Float) {
    val w = size.width
    val h = size.height
    val cy = h / 2f
    val n = 16
    val pad = 6.dp.toPx()
    val sp = (w - 2 * pad) / n
    val lit = 0.6f * n
    val endX = pad + lit * sp
    fun tickX(i: Int) = pad + sp * (i + 0.5f)
    fun dimTick(i: Int) {
        val th = h * 0.5f
        drawRoundRect(RedDim, Offset(tickX(i) - 1.5f, cy - th / 2), Size(3f, th), CornerRadius(1.5f))
    }
    fun glow(x: Float, y: Float, rx: Float, a: Float) {
        drawCircle(
            Brush.radialGradient(listOf(Red.copy(alpha = a), Color.Transparent), Offset(x, y), rx),
            rx, Offset(x, y), blendMode = BlendMode.Plus
        )
    }
    when (style) {
        0 -> for (i in 0 until n) {
            val on = i < lit
            val th = h * 0.5f
            drawRoundRect(if (on) Red else RedDim, Offset(tickX(i) - 1.5f, cy - th / 2), Size(3f, th), CornerRadius(1.5f))
        }
        1 -> for (i in 0 until n) {
            if (i >= lit) { dimTick(i); continue }
            val v = spectrum((i + 0.5f) / lit, t)
            val th = h * (0.25f + 0.65f * v)
            glow(tickX(i), cy, sp * 1.2f, 0.25f + 0.4f * v)
            drawRoundRect(Red, Offset(tickX(i) - 2f, cy - th / 2), Size(4f, th), CornerRadius(2f))
        }
        2 -> {
            for (i in 0 until n) if (i >= lit) dimTick(i)
            val path = Path()
            val k = 24
            for (j in 0..k) {
                val u = j / k.toFloat()
                val a = 1.5f + (h * 0.42f) * spectrum(u, t)
                val x = pad + (endX - pad) * u
                if (j == 0) path.moveTo(x, cy - a) else path.lineTo(x, cy - a)
            }
            for (j in k downTo 0) {
                val u = j / k.toFloat()
                path.lineTo(pad + (endX - pad) * u, cy + 1.5f + (h * 0.42f) * spectrum(u, t))
            }
            path.close()
            drawPath(path, Brush.verticalGradient(listOf(Color.Transparent, Red.copy(alpha = 0.9f), Color.Transparent)))
            drawPath(path, RedHot, style = Stroke(1.5f))
            glow(endX, cy, h * 0.6f, 0.8f)
        }
        3 -> {
            for (i in 0 until n) if (i >= lit) dimTick(i)
            val pitch = 4f
            val bars = ((endX - pad) / pitch).toInt()
            val grad = Brush.verticalGradient(listOf(Color.White, Red, Color(0xFFA00000), Red, Color.White), 2f, h - 2f)
            for (j in 0 until bars) {
                val v = spectrum((j + 0.5f) / bars, t)
                val bh = 1.5f + (h * 0.44f) * v
                drawRect(grad, Offset(pad + pitch * j, cy - bh), Size(2.2f, bh * 2))
            }
        }
        4 -> {
            val r = h * 0.25f
            drawRoundRect(Color(0xFF1A0605), Offset(pad, cy - r), Size(w - 2 * pad, 2 * r), CornerRadius(r))
            drawRoundRect(
                Brush.horizontalGradient(listOf(Color(0xFF4A0000), Color(0xFFC00808), Red), pad, endX),
                Offset(pad, cy - r), Size(endX - pad, 2 * r), CornerRadius(r)
            )
            val path = Path()
            val k = 30
            for (j in 0..k) {
                val u = j / k.toFloat()
                val x = pad + 3f + (endX - pad - 6f) * u
                val y = cy + r * 0.6f * spectrum(u, t) * sin(u * 23f - t * 9f)
                if (j == 0) path.moveTo(x, y) else path.lineTo(x, y)
            }
            drawPath(path, Color(0xFFFFE4D8), style = Stroke(1.2f, cap = StrokeCap.Round))
            glow(endX, cy, h * 0.6f, 0.7f)
        }
        else -> {
            val cols = n * 2
            val pitch = (w - 2 * pad) / cols
            val rowP = h / 6f
            for (c in 0 until cols) {
                val x = pad + pitch * (c + 0.5f)
                val on = x < endX
                val v = if (on) spectrum((x - pad) / (endX - pad), t) else 0f
                val reach = if (on) 0.6f + 2.4f * v else -1f
                for (row in -2..2) {
                    val l = (reach - abs(row) + 0.5f).coerceIn(0f, 1f)
                    drawCircle(if (l > 0.02f) Red.copy(alpha = 0.35f + 0.65f * l) else RedDim, 1.6f, Offset(x, cy + row * rowP))
                }
            }
        }
    }
}
