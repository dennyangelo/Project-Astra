package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class CanDiagnosticTest {
    @Test
    fun diffRawSourcesPinpointsChangedByteAndBit() {
        val base = mapOf(
            "share:2" to "2E 02 00 00 00 00",
            "prop:sys.qf.backcar_state" to "false"
        )
        val cur = mapOf(
            "share:2" to "2E 02 00 40 00 00",
            "prop:sys.qf.backcar_state" to "false"
        )
        val diffs = CanDiffHelper.diffRawSources(base, cur)
        assertEquals(1, diffs.size)
        assertTrue(diffs[0].contains("share:2"))
        assertTrue(diffs[0].contains("b[3] 00->40 (b6)"))
    }

    @Test
    fun diffRawSourcesIgnoresUnchangedAndNonCanKeys() {
        val base = mapOf("global:something" to "1", "share:1" to "2E 01 10 20")
        val cur = mapOf("global:something" to "2", "share:1" to "2E 01 10 20")
        val diffs = CanDiffHelper.diffRawSources(base, cur)
        assertTrue(diffs.isEmpty())
    }
}
