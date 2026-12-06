package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class MediaChoiceTest {
    private val yt = MediaChoice.YOUTUBE
    private val ytm = MediaChoice.YT_MUSIC

    @Test
    fun oneAppPlayingIsNoClash() {
        assertNull(MediaChoice.held(listOf(yt), null))
        assertNull(MediaChoice.held(listOf(ytm, "com.spotify.music"), ytm))
    }

    @Test
    fun theOneThatPlayedAloneGoesOnAndTheNewcomerIsHeld() {
        assertEquals(ytm to yt, MediaChoice.held(listOf(yt, ytm), ytm))
        assertEquals(yt to ytm, MediaChoice.held(listOf(ytm, yt), yt))
    }

    @Test
    fun withoutHistoryTheFirstListedGoesOn() {
        assertEquals(yt to ytm, MediaChoice.held(listOf(yt, ytm), null))
        assertEquals(yt to ytm, MediaChoice.held(listOf(yt, ytm, yt), "com.other"))
    }
}
