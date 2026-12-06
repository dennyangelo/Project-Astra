package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Test

/**
 * Which paired phones the unit dials while a phone is chosen under "Choose profile".
 *
 * Dialling the other phone as well is what made two phones in one car kick each
 * other off in a loop: every try opened a link on the phone that was not chosen,
 * heard its name, and dropped it as "another profile selected" - closing the link
 * the driver's own phone was using at the same time - a second and a half later.
 */
class PhoneProfileTest {

    private fun phone(id: String, name: String, pairedAt: Long = 1_000L) =
        PairedPhone(id, ByteArray(16) { it.toByte() }, name, pairedAt)

    private val pixel8 = phone("d0811968539904bc", "Denny's Pixel 8 Pro", 1_700_000_000_000L)
    private val pixel9 = phone("1844d15563f8b2b0", "Pixel 9", 1_600_000_000_000L)

    @Test
    fun withNoPhoneChosenEveryPairedPhoneIsDialled() {
        assertEquals(listOf(pixel8, pixel9), PhoneLink.profilePhones(listOf(pixel8, pixel9), null))
        assertEquals(listOf(pixel8, pixel9), PhoneLink.profilePhones(listOf(pixel8, pixel9), "  "))
    }

    @Test
    fun theChosenPhoneIsTheOnlyOneDialled() {
        assertEquals(listOf(pixel8), PhoneLink.profilePhones(listOf(pixel8, pixel9), "Denny's Pixel 8 Pro"))
        assertEquals(listOf(pixel9), PhoneLink.profilePhones(listOf(pixel8, pixel9), "Pixel 9"))
    }

    @Test
    fun theNameIsMatchedWithoutCaseOrStraySpace() {
        assertEquals(listOf(pixel9), PhoneLink.profilePhones(listOf(pixel8, pixel9), " pixel 9 "))
        assertEquals(listOf(pixel9), PhoneLink.profilePhones(listOf(pixel8, pixel9), "PIXEL 9"))
    }

    @Test
    fun aPairingThatNeverLinkedIsKept() {
        // Paired by code, never linked: no name yet, so it may be the phone that was chosen.
        val unnamed = phone("49d36c00ad3449e2", "")
        assertEquals(listOf(unnamed), PhoneLink.profilePhones(listOf(pixel9, unnamed), "Denny's Pixel 8 Pro"))
    }

    @Test
    fun aPhonePairedTwiceIsDialledOnItsNewestPairingOnly() {
        // The companion was reinstalled on the same phone: the older code can only be refused.
        val older = phone("a", "Pixel 9", pairedAt = 1_700_000_000_000L)
        val newer = phone("b", "Pixel 9", pairedAt = 1_700_000_900_000L)
        assertEquals(listOf(newer), PhoneLink.profilePhones(listOf(older, newer), "Pixel 9"))
    }

    @Test
    fun aProfileNoPairingGoesByLeavesNothingToDial() {
        // Better a link that waits for the chosen phone than the other phone answering in its place.
        assertEquals(emptyList<PairedPhone>(), PhoneLink.profilePhones(listOf(pixel8, pixel9), "Someone else's phone"))
    }
}
