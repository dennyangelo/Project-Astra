package com.astra.apps

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class UsageTest {
    @Test
    fun cpuTimeOfPs() {
        assertEquals(16.97, Usage.cpuSeconds("0:16.97")!!, 1e-9)
        assertEquals(53 * 60 + 42.73, Usage.cpuSeconds("53:42.73")!!, 1e-9)
        assertEquals(3600 + 2 * 60 + 3.45, Usage.cpuSeconds("1:02:03.45")!!, 1e-9)
        assertNull(Usage.cpuSeconds("-"))
    }

    @Test
    fun whatTheUnitNeedsIsLocked() {
        for (pkg in listOf("com.qf.vehicle", "com.qf.framework", "com.google.android.webview", "com.astra.dash", "com.topjohnwu.magisk", "com.android.providers.settings"))
            assertEquals(pkg, Verdict.PROTECTED, Catalog.lookup(pkg).verdict)
        assertEquals(Verdict.BLOAT, Catalog.lookup("com.qf.test").verdict)
        assertEquals(Verdict.KEEP, Catalog.lookup("com.android.theme.color.black").verdict)
    }
}
