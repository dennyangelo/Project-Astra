package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class PhoneGpsRulesTest {
    @Test
    fun aSharpFreshPhoneFixIsUsed() {
        assertTrue(PhoneGpsRules.usable(accuracyM = 4f, ageMs = 150))
        assertTrue(PhoneGpsRules.usable(accuracyM = 50f, ageMs = 3_000))
    }

    @Test
    fun aWideOrLateFixIsNot() {
        // Indoors or in a bag: hundreds of metres wide, no better than the unit's.
        assertFalse(PhoneGpsRules.usable(accuracyM = 120f, ageMs = 100))
        // The link stalled: the car would be shown where it was seconds ago.
        assertFalse(PhoneGpsRules.usable(accuracyM = 4f, ageMs = 5_000))
        // Nonsense from a broken peer.
        assertFalse(PhoneGpsRules.usable(accuracyM = -1f, ageMs = 100))
        assertFalse(PhoneGpsRules.usable(accuracyM = 4f, ageMs = -10))
    }

    @Test
    fun theUnitsOwnGpsComesBackAfterFourQuietSeconds() {
        assertFalse(PhoneGpsRules.stale(lastFixAtMs = 10_000, nowMs = 13_000))
        assertFalse(PhoneGpsRules.stale(lastFixAtMs = 10_000, nowMs = 14_000))
        assertTrue(PhoneGpsRules.stale(lastFixAtMs = 10_000, nowMs = 14_001))
    }

    @Test
    fun aFreshFixIsOneFromTheLastEightSeconds() {
        assertFalse(PhoneGpsRules.fresh(null))
        assertTrue(PhoneGpsRules.fresh(0))
        assertTrue(PhoneGpsRules.fresh(8_000))
        assertFalse(PhoneGpsRules.fresh(8_001))
    }

    @Test
    fun theUnitsOwnGpsAlwaysComesFirst() {
        // A fix of its own a second ago: the phone does not stand in, however sharp its own is.
        assertFalse(PhoneGpsRules.standIn(ownAgeMs = 1_000, ownAccuracyM = 12f, phoneAccuracyM = 3f))
        // Eight seconds old still counts as its own, wide or not.
        assertFalse(PhoneGpsRules.standIn(ownAgeMs = 8_000, ownAccuracyM = 40f, phoneAccuracyM = 3f))
    }

    @Test
    fun thePhoneStandsInOnlyWhereTheUnitHasNoFixOfItsOwn() {
        // Never had one (a garage on a cold morning): the phone's position beats none.
        assertTrue(PhoneGpsRules.standIn(ownAgeMs = null, ownAccuracyM = 50f, phoneAccuracyM = 6f))
        // The last one was a minute ago: the receiver lost the sky.
        assertTrue(PhoneGpsRules.standIn(ownAgeMs = 60_000, ownAccuracyM = 12f, phoneAccuracyM = 6f))
        // A wide fix of its own (worse than 50 m) gives way to a much sharper phone fix...
        assertTrue(PhoneGpsRules.standIn(ownAgeMs = 2_000, ownAccuracyM = 90f, phoneAccuracyM = 6f))
        // ...but not to one that is barely better, and never to a broken fix.
        assertFalse(PhoneGpsRules.standIn(ownAgeMs = 2_000, ownAccuracyM = 90f, phoneAccuracyM = 40f))
        assertFalse(PhoneGpsRules.standIn(ownAgeMs = 2_000, ownAccuracyM = 90f, phoneAccuracyM = -1f))
    }

    @Test
    fun theFixIsDatedOnThisUnitsClocksByItsAge() {
        // 250 ms old: a quarter second before now on both clocks, whatever the phone's own say.
        assertEquals(9_750_000_000L to 1_790_000_000_000L - 250, PhoneGpsRules.fixTimes(250, 10_000_000_000L, 1_790_000_000_000L))
        // Never before the unit started.
        assertEquals(0L, PhoneGpsRules.fixTimes(5_000, 1_000_000_000L, 0).first)
        // A negative age (clock trouble on the phone) counts as none.
        assertEquals(10L to 20L, PhoneGpsRules.fixTimes(-30, 10, 20))
    }
}
