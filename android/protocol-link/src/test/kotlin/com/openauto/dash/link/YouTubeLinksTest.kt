package com.openauto.dash.link

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class YouTubeLinksTest {

    @Test
    fun parsesStandardAndShortUrlsWithTimestamps() {
        val short = YouTubeLinks.parse("Check dit https://youtu.be/dQw4w9WgXcQ?t=95")!!
        assertEquals("dQw4w9WgXcQ", short.videoId)
        assertEquals("https://www.youtube.com/watch?v=dQw4w9WgXcQ", short.url)
        assertFalse(short.isYtMusic)
        assertEquals(95_000L, short.startMs)

        val hms = YouTubeLinks.parse("https://www.youtube.com/watch?v=abcdefghijk&t=1h2m3s")!!
        assertEquals(3_723_000L, hms.startMs)
        assertFalse(hms.isYtMusic)
    }

    @Test
    fun parsesYtMusicAndShorts() {
        val ytm = YouTubeLinks.parse("https://music.youtube.com/watch?v=1234567890A&si=xyz&t=42s")!!
        assertTrue(ytm.isYtMusic)
        assertEquals("https://music.youtube.com/watch?v=1234567890A", ytm.url)
        assertEquals(42_000L, ytm.startMs)

        val shorts = YouTubeLinks.parse("https://youtube.com/shorts/AbCdEfGhIjK")!!
        assertFalse(shorts.isYtMusic)
        assertEquals("https://www.youtube.com/watch?v=AbCdEfGhIjK", shorts.url)
        assertEquals(0L, shorts.startMs)
    }

    @Test
    fun ignoresNonYouTubeText() {
        assertNull(YouTubeLinks.parse("https://maps.app.goo.gl/abc"))
        assertNull(YouTubeLinks.parse("just some text"))
        assertNull(YouTubeLinks.parse("https://www.youtube.com/watch?v=bad"))
    }
}
