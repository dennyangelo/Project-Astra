package com.openauto.dash

import androidx.compose.ui.graphics.Color

/**
 * Central Astra branding & theme configuration.
 * Edit colors, corner radii, or display name here to re-theme the entire Astra dashboard.
 */
object AstraBrandConfig {
    const val APP_NAME = "Astra"
    const val SPLASH_WORDMARK = "ASTRA"

    // Pure OLED pitch-black background + subtle Google-style dark elevated surfaces (no strokes)
    val Background = Color(0xFF000000)
    val BackgroundTop = Color(0xFF000000)
    val BackgroundBottom = Color(0xFF000000)
    val Bar = Color(0xFF000000)
    val Card = Color(0xFF040405)
    val CardHi = Color(0xFF09090C)
    val Line = Color.Transparent

    // Astra red #FF1A12 (the LED red of the bar and the ball): never the pinkish #FF1744
    val AccentRed = Color(0xFFFF1A12)
    val AccentRedHot = Color(0xFFFF3A1E)
    val AccentRedDark = Color(0xFFB00A00)
    val CriticalRed = Color(0xFFFF1A12)

    // Typography & secondary tones
    val TextPrimary = Color(0xFFFFFFFF)
    val TextSecondary = Color(0xFF9AA1AB)
    val Muted = Color(0xFF6B717C)
    val Good = Color(0xFF34D399)
}
