package com.openauto.dash

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class PhoneRelayTest {
    @Test
    fun aPhonePlayingWhatTheUnitRelaysIsThePlayer() {
        // Spotify over A2DP: the unit's Bluetooth app names the track and drops every command,
        // so the buttons go to the phone, which steps and seeks its own player.
        assertTrue(relaysToPhone("Blinding Lights", true, sessionStock = true, SessionMood.PLAYING, "Blinding Lights"))
    }

    @Test
    fun aUnitAppThatPlaysThatSameTrackIsThePlayer() {
        // A cast: the phone was paused for it, and this unit's own YouTube Music plays the song.
        assertFalse(
            relaysToPhone("Blinding Lights", false, sessionStock = false, SessionMood.PLAYING, "Blinding Lights")
        )
        // Even a phone that says it plays: the unit's app has the sound, the picture and the bar.
        assertFalse(
            relaysToPhone("Blinding Lights", true, sessionStock = false, SessionMood.PLAYING, "Blinding Lights")
        )
    }

    @Test
    fun anotherTrackOrAQuietPhoneLeavesTheTileToTheSession() {
        assertFalse(relaysToPhone("Blinding Lights", true, sessionStock = false, SessionMood.PLAYING, "Someone Else"))
        assertFalse(relaysToPhone(null, true, sessionStock = true, SessionMood.PLAYING, null))
        assertFalse(relaysToPhone("Blinding Lights", false, sessionStock = true, SessionMood.PAUSED, "Blinding Lights"))
        // The unit's own app is paused (a call): the phone's track is still the phone's.
        assertTrue(relaysToPhone("Blinding Lights", true, sessionStock = true, SessionMood.PAUSED, "Blinding Lights"))
    }
}
