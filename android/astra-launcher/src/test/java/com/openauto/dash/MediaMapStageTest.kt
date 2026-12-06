package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class MediaMapStageTest {
    @Test
    fun cyclesCleanlyAcrossThreeModes() {
        val m1 = MediaMapStage.StageMode.FULLSCREEN_VIDEO
        val m2 = MediaMapStage.nextStageMode(m1)
        val m3 = MediaMapStage.nextStageMode(m2)
        val backTo1 = MediaMapStage.nextStageMode(m3)

        assertEquals(MediaMapStage.StageMode.VIDEO_GTA_MINIMAP, m2)
        assertEquals(MediaMapStage.StageMode.MAP_MINI_VISUALIZER, m3)
        assertEquals(MediaMapStage.StageMode.FULLSCREEN_VIDEO, backTo1)
    }

    @Test
    fun hidesQuickControllerOnlyInFullscreenVideoModesWhenNoAlertExpand() {
        assertTrue(MediaMapStage.shouldHideQuickController(active = true, MediaMapStage.StageMode.FULLSCREEN_VIDEO, alertExpanded = false))
        assertTrue(MediaMapStage.shouldHideQuickController(active = true, MediaMapStage.StageMode.VIDEO_GTA_MINIMAP, alertExpanded = false))
        assertFalse(MediaMapStage.shouldHideQuickController(active = true, MediaMapStage.StageMode.MAP_MINI_VISUALIZER, alertExpanded = false))
        assertFalse(MediaMapStage.shouldHideQuickController(active = true, MediaMapStage.StageMode.FULLSCREEN_VIDEO, alertExpanded = true))
        assertFalse(MediaMapStage.shouldHideQuickController(active = false, MediaMapStage.StageMode.FULLSCREEN_VIDEO, alertExpanded = false))
    }

    @Test
    fun gtaMinimapZoomScalesOutAtHighwaySpeeds() {
        val cityZoom = MediaMapStage.gtaZoomForSpeedMps(5.5f) // ~20 km/h
        val highwayZoom = MediaMapStage.gtaZoomForSpeedMps(33.3f) // ~120 km/h
        assertTrue(cityZoom > highwayZoom)
        assertEquals(17.2, cityZoom, 0.05)
        assertEquals(14.6, highwayZoom, 0.05)
    }

    @Test
    fun onlyApplies27xZoomWhenYouTubeWindowIsFullscreen() {
        val menuDump = """
            Window #16 Window{791026e u0 com.google.android.youtube/com.google.android.youtube.app.honeycomb.Shell${'$'}HomeActivity}:
              mOwnerUid=10127 mShowToOwnerOnly=true package=com.google.android.youtube appop=NONE
              mSeq=0 mSystemUiVisibility=0x1500
        """.trimIndent()
        assertFalse(MediaMapStage.parsePackageSystemUiFullscreen(menuDump, EmbeddedApp.YOUTUBE_PACKAGE))
        assertEquals(1.0f, MediaMapStage.effectiveVideoScale(false, 2.7f), 0.001f)

        val videoFullscreenDump = """
            Window #16 Window{791026e u0 com.google.android.youtube/com.google.android.youtube.app.honeycomb.Shell${'$'}HomeActivity}:
              mOwnerUid=10127 mShowToOwnerOnly=true package=com.google.android.youtube appop=NONE
              mSeq=0 mSystemUiVisibility=0x1706
        """.trimIndent()
        assertTrue(MediaMapStage.parsePackageSystemUiFullscreen(videoFullscreenDump, EmbeddedApp.YOUTUBE_PACKAGE))
        assertEquals(2.7f, MediaMapStage.effectiveVideoScale(true, 2.7f), 0.001f)
    }
}

