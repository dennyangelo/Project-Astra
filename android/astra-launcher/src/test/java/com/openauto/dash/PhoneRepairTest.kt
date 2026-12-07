package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** A phone paired again is one phone: one entry in the list, the newest pairing. */
class PhoneRepairTest {
    private fun phone(id: String, name: String, at: Long) = PairedPhone(id, ByteArray(0), name, at)

    @Test
    fun sameNameIgnoresCaseAndSpaces() {
        assertTrue(samePhoneName("Denny Pixel 8", " denny pixel 8 "))
        assertFalse(samePhoneName("Denny Pixel 8", "Denny Pixel 9"))
        // a pairing the phone never named is nobody's double
        assertFalse(samePhoneName("", ""))
    }

    @Test
    fun keepsOnlyTheNewestPairingPerName() {
        val list = listOf(
            phone("a", "Denny Pixel 8", 100),
            phone("b", "Pixel 9", 150),
            phone("c", "denny pixel 8", 300),
            phone("d", "", 50),
            phone("e", "", 60),
        )
        assertEquals(listOf("b", "c", "d", "e"), newestPairingPerName(list).map { it.id })
    }
}
