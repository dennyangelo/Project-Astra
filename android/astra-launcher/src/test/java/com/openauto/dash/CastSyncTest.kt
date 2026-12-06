package com.openauto.dash

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class CastSyncTest {
    @Test
    fun theSameVideoInTheSameAppIsAlreadyTheCast() {
        assertTrue(castAlreadyShown("com.google.android.youtube", "Never Gonna Give You Up", "com.google.android.youtube", "Never Gonna Give You Up"))
        // The player's title and the phone's differ in case and spacing: still one video.
        assertTrue(
            castAlreadyShown(
                "com.google.android.apps.youtube.music",
                " Never Gonna Give You Up ",
                "com.google.android.apps.youtube.music",
                "never gonna give you up"
            )
        )
    }

    @Test
    fun anotherAppOrAnotherVideoIsOpenedAfresh() {
        // YouTube Music here, YouTube on the phone: another player.
        assertFalse(castAlreadyShown("com.google.android.youtube", "Never Gonna Give You Up", "com.google.android.apps.youtube.music", "Never Gonna Give You Up"))
        assertFalse(castAlreadyShown("com.google.android.youtube", "Another Song", "com.google.android.youtube", "Never Gonna Give You Up"))
        // Nothing playing, or nothing named: there is no cast to keep.
        assertFalse(castAlreadyShown(null, null, "com.google.android.youtube", "Never Gonna Give You Up"))
        assertFalse(castAlreadyShown("com.google.android.youtube", "Never Gonna Give You Up", "com.google.android.youtube", "  "))
        // The phone's own player is not the unit's app, which is the one that would be kept.
        assertFalse(castAlreadyShown("phone", "Never Gonna Give You Up", "com.google.android.youtube", "Never Gonna Give You Up"))
    }
}
