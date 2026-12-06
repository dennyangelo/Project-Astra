package com.openauto.dash

import android.content.ComponentCallbacks2
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class Astra3DStageTest {

    @Test
    fun jsBuilderFormatsAllFourModesAndIncrementalUpdatersCleanly() {
        assertEquals(
            "window.__mode('door',{doors:[1,0,1,0,0,1]})",
            Astra3DStage.JsBuilder.buildModeCall(Astra3DStage.Mode.DOOR, listOf(1, 0, 1, 0, 0, 1)),
        )
        assertEquals(
            "window.__mode('belt',{seats:[1,1,0,0,0]})",
            Astra3DStage.JsBuilder.buildModeCall(Astra3DStage.Mode.BELT, listOf(1, 1, 0, 0, 0)),
        )
        assertEquals(
            "window.__mode('pdc',{pdc:[1,2,3,0,3,2,1]})",
            Astra3DStage.JsBuilder.buildModeCall(Astra3DStage.Mode.PDC, listOf(1, 2, 3, 0, 3, 2, 1)),
        )
        assertEquals(
            "window.__mode('showcase',{doors:[0,0,0,0,0,0]})",
            Astra3DStage.JsBuilder.buildModeCall(Astra3DStage.Mode.SHOWCASE, emptyList()),
        )
        assertEquals(
            "window.__mode('rearcam',{rearcam:[240,0,0,0,1,2,3,1,1,1,1,0,1]})",
            Astra3DStage.JsBuilder.buildModeCall(
                Astra3DStage.Mode.REARCAM,
                listOf(240, 0, 0, 0, 1, 2, 3, 1, 1, 1, 1, 0, 1),
            ),
        )

        assertEquals(
            "window.__setDoors(1,0,0,0,0,0)",
            Astra3DStage.JsBuilder.buildUpdateCall(Astra3DStage.Mode.DOOR, listOf(1)),
        )
        assertEquals(
            "window.__setSeatbelts(0,1,0,1,0)",
            Astra3DStage.JsBuilder.buildUpdateCall(Astra3DStage.Mode.BELT, listOf(0, 1, 0, 1, 0)),
        )
        assertEquals(
            "window.__setPdc(0,0,0,1,2,3,1)",
            Astra3DStage.JsBuilder.buildUpdateCall(Astra3DStage.Mode.PDC, listOf(0, 0, 0, 1, 2, 3, 1)),
        )
        assertEquals(
            "window.__setRearCam(-300,0,0,0,1,2,3,1,1,1,1,0,1)",
            Astra3DStage.JsBuilder.buildUpdateCall(
                Astra3DStage.Mode.REARCAM,
                listOf(-300, 0, 0, 0, 1, 2, 3, 1, 1, 1, 1, 0, 1),
            ),
        )
        assertEquals("window.__setPaused(true)", Astra3DStage.JsBuilder.buildPauseCall(true))
        assertEquals("window.__playEnter()", Astra3DStage.JsBuilder.buildPlayEnterCall())
    }

    @Test
    fun arbitratorBorrowsStageFromHomeToModalAndReturnsToHomeOnDismiss() {
        val arb = Astra3DStage.StageArbitrator()

        // Home Showcase active on dashboard
        arb.upsert(
            token = 1L,
            priority = Astra3DStage.Priority.HOME,
            mode = Astra3DStage.Mode.SHOWCASE,
            args = listOf(0, 0, 0, 0, 0, 0),
            styleJson = null,
            active = true,
        )
        assertEquals(1L, arb.resolveActive()?.token)
        assertEquals(Astra3DStage.Mode.SHOWCASE, arb.resolveActive()?.mode)

        // Reverse camera embedded PDC borrows stage from Home
        arb.upsert(
            token = 2L,
            priority = Astra3DStage.Priority.EMBEDDED,
            mode = Astra3DStage.Mode.PDC,
            args = listOf(0, 0, 0, 1, 2, 3, 1),
            styleJson = null,
            active = true,
        )
        assertEquals(2L, arb.resolveActive()?.token)
        assertEquals(Astra3DStage.Mode.PDC, arb.resolveActive()?.mode)

        // Full Door modal takes priority over both Embedded PDC and Home
        arb.upsert(
            token = 3L,
            priority = Astra3DStage.Priority.MODAL,
            mode = Astra3DStage.Mode.DOOR,
            args = listOf(1, 0, 0, 0, 0, 0),
            styleJson = null,
            active = true,
        )
        assertEquals(3L, arb.resolveActive()?.token)
        assertEquals(Astra3DStage.Mode.DOOR, arb.resolveActive()?.mode)

        // Closing Door + Embedded hands the shared WebView cleanly back to Home Showcase
        arb.remove(3L)
        assertEquals(2L, arb.resolveActive()?.token)
        arb.remove(2L)
        assertEquals(1L, arb.resolveActive()?.token)
        assertEquals(Astra3DStage.Mode.SHOWCASE, arb.resolveActive()?.mode)

        // Pausing Home leaves zero active owners so the stage enters offscreen pause
        arb.upsert(
            token = 1L,
            priority = Astra3DStage.Priority.HOME,
            mode = Astra3DStage.Mode.SHOWCASE,
            args = listOf(0, 0, 0, 0, 0, 0),
            styleJson = null,
            active = false,
        )
        assertNull(arb.resolveActive())
    }

    @Test
    fun memoryTrimSkipsUiHiddenAndTriggersOnlyOnCriticalOrSeverePressure() {
        assertFalse(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_RUNNING_MODERATE))
        assertFalse(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_RUNNING_LOW))
        assertFalse(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_UI_HIDDEN))
        assertFalse(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_BACKGROUND))
        assertTrue(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_RUNNING_CRITICAL))
        assertTrue(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_MODERATE))
        assertTrue(Astra3DStage.shouldTrimForLevel(ComponentCallbacks2.TRIM_MEMORY_COMPLETE))
    }
}
