package com.openauto.dash.companion

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BatteryAlert
import androidx.compose.material.icons.filled.BatteryChargingFull
import androidx.compose.material.icons.filled.BatteryFull
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import java.util.Locale

private val AstraLedRed = Color(0xFFFF1A12)
private val BatteryGood = Color(0xFF22C55E)

/**
 * Companion card showing the connected car's 12V battery voltage, active mode
 * (charging, idle/ACC, accessory load, parked sleep), state of charge, fine
 * descending estimation between QF MCU 0.1 V steps, and live Idle / Engine-on calibration tests.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun CarBatteryCard(
    estimate: CarBatteryEstimate,
    fineMode: Boolean = true,
    testMode: BatteryTestMode = BatteryTestMode.LIVE,
    onToggleFine: (Boolean) -> Unit = {},
    onSelectTestMode: (BatteryTestMode) -> Unit = {},
    modifier: Modifier = Modifier
) {
    val accent = when (estimate.health) {
        CarBatteryHealth.CHARGING -> BatteryGood
        CarBatteryHealth.GOOD -> AstraLedRed
        CarBatteryHealth.WATCH -> CompanionColors.Amber
        CarBatteryHealth.LOW, CarBatteryHealth.CRITICAL -> AstraLedRed
    }
    val icon = when (estimate.health) {
        CarBatteryHealth.CHARGING -> Icons.Filled.BatteryChargingFull
        CarBatteryHealth.LOW, CarBatteryHealth.CRITICAL -> Icons.Filled.BatteryAlert
        else -> Icons.Filled.BatteryFull
    }
    val baseModeLabel = when (estimate.state) {
        CarPowerState.CHARGING -> stringResource(R.string.battery_mode_charging)
        CarPowerState.ACCESSORY_HEAVY -> stringResource(R.string.battery_mode_heavy)
        CarPowerState.IDLE_ACC -> stringResource(R.string.battery_mode_idle)
        CarPowerState.PARKED_SLEEP -> stringResource(R.string.battery_mode_parked)
    }
    val modeLabel = when (testMode) {
        BatteryTestMode.IDLE_DRAIN_TEST -> "Idle-dalingstest · $baseModeLabel"
        BatteryTestMode.ENGINE_STARTED_TEST -> "Motor gestart-test · $baseModeLabel"
        BatteryTestMode.LIVE -> baseModeLabel
    }

    Panel(
        modifier = modifier.border(1.dp, AstraLedRed.copy(alpha = 0.35f), MaterialTheme.shapes.large)
    ) {
        Column(modifier = Modifier.padding(18.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(modifier = Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = icon,
                        contentDescription = null,
                        tint = accent,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(Modifier.width(10.dp))
                    Column {
                        Text(
                            text = stringResource(R.string.battery_card_title),
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.SemiBold,
                            color = CompanionColors.Text
                        )
                        Text(
                            text = if (estimate.stale) {
                                stringResource(R.string.battery_mode_cached, modeLabel)
                            } else {
                                modeLabel
                            },
                            style = MaterialTheme.typography.bodySmall,
                            color = CompanionColors.Muted
                        )
                    }
                }
                Spacer(Modifier.width(8.dp))
                val voltFmt = if (fineMode || testMode != BatteryTestMode.LIVE) "%.2f V" else "%.1f V"
                Text(
                    text = estimate.volts?.let { String.format(Locale.US, voltFmt, it) }
                        ?: stringResource(R.string.battery_voltage_unknown),
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = accent
                )
            }

            if (estimate.stateOfChargePercent != null) {
                Spacer(Modifier.height(14.dp))
                val frac = (estimate.stateOfChargePercent / 100f).coerceIn(0f, 1f)
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(6.dp)
                        .clip(CircleShape)
                        .background(CompanionColors.SurfaceHigh)
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(frac)
                            .fillMaxHeight()
                            .clip(CircleShape)
                            .background(accent)
                    )
                }
            }

            Spacer(Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = formatRuntimeText(estimate),
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.Medium,
                    color = if (estimate.health == CarBatteryHealth.LOW || estimate.health == CarBatteryHealth.CRITICAL) {
                        AstraLedRed
                    } else {
                        CompanionColors.Text
                    },
                    modifier = Modifier.weight(1f)
                )
                val meta = buildMetaLine(estimate)
                if (meta != null) {
                    Spacer(Modifier.width(8.dp))
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .background(CompanionColors.SurfaceHigh)
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = meta,
                            style = MaterialTheme.typography.labelSmall,
                            color = CompanionColors.Muted
                        )
                    }
                }
            }

            Spacer(Modifier.height(10.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                val rawInfo = estimate.rawVolts?.let { r ->
                    val drop = estimate.estimatedDropVoltsPerHour?.let { d ->
                        String.format(Locale.US, " · -%.2f V/u", d)
                    }.orEmpty()
                    String.format(Locale.US, "MCU %.1f V%s", r, drop)
                } ?: "QF MCU (0,1 V stap)"
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = "Specifiekere 12V-estimatie (↓)",
                        style = MaterialTheme.typography.labelLarge,
                        color = CompanionColors.Text
                    )
                    Text(
                        text = rawInfo,
                        style = MaterialTheme.typography.labelSmall,
                        color = CompanionColors.Muted
                    )
                }
                Switch(
                    checked = fineMode,
                    onCheckedChange = onToggleFine,
                    colors = SwitchDefaults.colors(
                        checkedThumbColor = Color.White,
                        checkedTrackColor = AstraLedRed,
                        uncheckedThumbColor = CompanionColors.Muted,
                        uncheckedTrackColor = CompanionColors.SurfaceHigh
                    )
                )
            }

            Spacer(Modifier.height(8.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                BatteryModeChip(
                    label = "Live (Echt)",
                    selected = testMode == BatteryTestMode.LIVE,
                    accent = BatteryGood,
                    onClick = { onSelectTestMode(BatteryTestMode.LIVE) }
                )
                BatteryModeChip(
                    label = "Idle-test (daalt ↓)",
                    selected = testMode == BatteryTestMode.IDLE_DRAIN_TEST,
                    accent = CompanionColors.Amber,
                    onClick = { onSelectTestMode(BatteryTestMode.IDLE_DRAIN_TEST) }
                )
                BatteryModeChip(
                    label = "Motor gestart (↑)",
                    selected = testMode == BatteryTestMode.ENGINE_STARTED_TEST,
                    accent = AstraLedRed,
                    onClick = { onSelectTestMode(BatteryTestMode.ENGINE_STARTED_TEST) }
                )
            }
        }
    }
}

@Composable
private fun BatteryModeChip(
    label: String,
    selected: Boolean,
    accent: Color,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (selected) accent.copy(alpha = 0.22f) else CompanionColors.SurfaceHigh)
            .border(1.dp, if (selected) accent else Color.Transparent, RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 6.dp)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
            color = if (selected) CompanionColors.Text else CompanionColors.Muted
        )
    }
}

@Composable
private fun formatRuntimeText(estimate: CarBatteryEstimate): String {
    if (estimate.state == CarPowerState.CHARGING) {
        return stringResource(R.string.battery_runtime_charging)
    }
    val safeMin = estimate.safeStartMinutesRemaining
        ?: return stringResource(R.string.battery_runtime_unknown)
    if (safeMin <= 0L) {
        val cutoffMin = estimate.cutoffMinutesRemaining ?: 0L
        return if (cutoffMin > 0L) {
            stringResource(R.string.battery_runtime_low_start, formatDuration(cutoffMin))
        } else {
            stringResource(R.string.battery_runtime_critical)
        }
    }
    return stringResource(R.string.battery_runtime_safe, formatDuration(safeMin))
}

@Composable
private fun formatDuration(minutes: Long): String {
    val days = minutes / (24 * 60)
    val hours = (minutes % (24 * 60)) / 60
    val mins = minutes % 60
    return when {
        days >= 2 -> stringResource(R.string.battery_dur_days, days)
        hours >= 1 -> stringResource(R.string.battery_dur_hours_mins, hours, mins)
        else -> stringResource(R.string.battery_dur_mins, mins)
    }
}

private fun buildMetaLine(estimate: CarBatteryEstimate): String? {
    val parts = ArrayList<String>(2)
    estimate.stateOfChargePercent?.let { parts.add("$it%") }
    if (estimate.state != CarPowerState.CHARGING) {
        val amps = estimate.estimatedLoadAmps
        if (amps >= 0.2) {
            parts.add(String.format(Locale.US, "%.1f A", amps))
        } else {
            parts.add(String.format(Locale.US, "%d mA", (amps * 1000).toInt()))
        }
    }
    return if (parts.isEmpty()) null else parts.joinToString(" · ")
}
