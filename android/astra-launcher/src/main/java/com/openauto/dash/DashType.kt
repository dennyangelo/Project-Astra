package com.openauto.dash

import androidx.compose.material3.Typography
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

internal val AstraGoogleSans = FontFamily(
    Font(R.font.google_sans_regular, FontWeight.Normal),
    Font(R.font.google_sans_medium, FontWeight.Medium),
    Font(R.font.google_sans_semibold, FontWeight.SemiBold),
    Font(R.font.google_sans_bold, FontWeight.Bold),
    Font(R.font.google_sans_extrabold, FontWeight.ExtraBold)
)

/*
 * The type scale for a screen read at arm's length while driving.
 *
 * Material's defaults are sized for a phone held 30 cm from the eyes; a head
 * unit sits at 60–70 cm and is glanced at, not read. Every role is lifted so
 * nothing on a tile goes under 14 sp, labels and chips sit at 16 sp and body
 * text at 18 sp. Hero numerals (speed, clock) are sized by their tile and are
 * not part of this scale. Installed once, in OpenAutoDashTheme, so every
 * `MaterialTheme.typography.*` reference on the dashboard follows it.
 */
internal val DashTypography: Typography = Typography().let { m ->
    m.copy(
        displayLarge = m.displayLarge.copy(fontFamily = AstraGoogleSans),
        displayMedium = m.displayMedium.copy(fontFamily = AstraGoogleSans),
        displaySmall = m.displaySmall.copy(fontFamily = AstraGoogleSans),
        headlineLarge = m.headlineLarge.copy(fontFamily = AstraGoogleSans),
        headlineMedium = m.headlineMedium.copy(fontFamily = AstraGoogleSans),
        headlineSmall = m.headlineSmall.copy(fontFamily = AstraGoogleSans),
        titleLarge = m.titleLarge.copy(fontFamily = AstraGoogleSans, fontSize = 24.sp, lineHeight = 30.sp),
        titleMedium = m.titleMedium.copy(fontFamily = AstraGoogleSans, fontSize = 20.sp, lineHeight = 26.sp),
        titleSmall = m.titleSmall.copy(fontFamily = AstraGoogleSans, fontSize = 18.sp, lineHeight = 24.sp),
        bodyLarge = m.bodyLarge.copy(fontFamily = AstraGoogleSans, fontSize = 18.sp, lineHeight = 24.sp),
        bodyMedium = m.bodyMedium.copy(fontFamily = AstraGoogleSans, fontSize = 16.sp, lineHeight = 22.sp),
        bodySmall = m.bodySmall.copy(fontFamily = AstraGoogleSans, fontSize = 14.sp, lineHeight = 20.sp),
        labelLarge = m.labelLarge.copy(fontFamily = AstraGoogleSans, fontSize = 16.sp, lineHeight = 22.sp),
        labelMedium = m.labelMedium.copy(fontFamily = AstraGoogleSans, fontSize = 16.sp, lineHeight = 20.sp),
        labelSmall = m.labelSmall.copy(fontFamily = AstraGoogleSans, fontSize = 14.sp, lineHeight = 18.sp)
    )
}
