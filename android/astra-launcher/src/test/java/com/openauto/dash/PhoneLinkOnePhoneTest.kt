package com.openauto.dash

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** One phone at a time: a second phone never kicks the driver's phone off the link. */
class PhoneLinkOnePhoneTest {
    @Test
    fun anyPairedPhoneMayLinkWhenNoneIs() {
        assertTrue(PhoneLink.admits(upPhoneId = null, linkUp = false, incomingId = "b", isPairing = false))
    }

    @Test
    fun anotherPhoneIsTurnedAwayWhileOneIsLinked() {
        assertFalse(PhoneLink.admits(upPhoneId = "a", linkUp = true, incomingId = "b", isPairing = false))
    }

    @Test
    fun theSamePhoneComingBackIsLetIn() {
        assertTrue(PhoneLink.admits(upPhoneId = "a", linkUp = true, incomingId = "a", isPairing = false))
    }

    @Test
    fun aPairingTheDriverStartedGoesThrough() {
        assertTrue(PhoneLink.admits(upPhoneId = "a", linkUp = true, incomingId = "new", isPairing = true))
    }
}
