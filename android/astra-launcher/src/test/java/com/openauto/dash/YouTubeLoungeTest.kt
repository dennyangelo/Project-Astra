package com.openauto.dash

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class YouTubeLoungeTest {
    private val first = """[[0,["c","SID123","",8]],[1,["S","gs-abc"]],[2,["loungeStatus",{"devices":"[]"}]]]"""

    @Test fun `the first answer gives the session ids`() {
        val (msgs, rest) = YouTubeLounge.parseChunks("${first.length}\n$first")
        assertEquals("", rest)
        assertEquals(3, msgs.size)
        assertEquals("SID123" to "gs-abc", YouTubeLounge.sessionIds(msgs))
        assertEquals(2, msgs.last().index)
    }

    @Test fun `chunks in pieces, a wrong length and brackets in strings`() {
        val a = """[[3,["setPlaylist",{"videoId":"dQw4w9WgXcQ","currentTime":"12.5","currentIndex":"1","videoIds":"aaaaaaaaaaa,dQw4w9WgXcQ,bbbbbbbbbbb","listId":"RD]["}]]]"""
        val b = """[[4,["pause"]]]"""
        val stream = "999\n$a\n${b.length}\n$b\n"
        val cut = stream.length / 2
        val (m1, rest) = YouTubeLounge.parseChunks(stream.substring(0, cut))
        assertTrue(m1.isEmpty())
        val (m2, rest2) = YouTubeLounge.parseChunks(rest + stream.substring(cut))
        assertEquals("", rest2)
        assertEquals(listOf("setPlaylist", "pause"), m2.map { it.command })
        val play = YouTubeLounge.play(m2[0])!!
        assertEquals("dQw4w9WgXcQ", play.videoId)
        assertEquals(1, play.index)
        assertEquals(3, play.videoIds.size)
        assertEquals(12.5, play.startSec, 0.001)
        assertEquals("RD][", play.listId)
        assertNull(YouTubeLounge.play(m2[1]))
    }

    @Test fun `messages go out as the lounge's form`() {
        val f = YouTubeLounge.form(7, listOf("onStateChange" to linkedMapOf("state" to "1", "currentTime" to "3.000")))
        assertEquals("count=1&ofs=7&req0__sc=onStateChange&req0_state=1&req0_currentTime=3.000", f)
        assertEquals(mapOf("pairingCode" to "a b", "v" to "x"), YouTubeLounge.parseForm("pairingCode=a+b&v=x"))
    }

    @Test fun `answers a DIAL search, not others`() {
        val dial = "M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: \"ssdp:discover\"\r\nMX: 1\r\nST: urn:dial-multiscreen-org:service:dial:1\r\n\r\n"
        assertTrue(YouTubeLounge.answersSearch(dial))
        assertFalse(YouTubeLounge.answersSearch(dial.replace("urn:dial-multiscreen-org:service:dial:1", "urn:schemas-upnp-org:device:MediaRenderer:1")))
        assertFalse(YouTubeLounge.answersSearch("NOTIFY * HTTP/1.1\r\nST: urn:dial-multiscreen-org:service:dial:1\r\n"))
        val r = YouTubeLounge.ssdpReply("http://10.0.0.2:8008/dd.xml", "u-1")
        assertTrue(r.startsWith("HTTP/1.1 200 OK\r\n"))
        assertTrue("LOCATION: http://10.0.0.2:8008/dd.xml\r\n" in r)
        assertTrue(r.endsWith("\r\n\r\n"))
    }

    @Test fun `the app status carries the screen id and the lounge token`() {
        val x = YouTubeLounge.appStatus(true, "scr<1>", "dev", "tok")
        assertTrue("<screenId>scr&lt;1&gt;</screenId>" in x)
        assertTrue("<state>running</state>" in x)
        assertTrue("<loungeToken>tok</loungeToken>" in x)
        assertEquals("tok9", YouTubeLounge.loungeToken("""{"screens":[{"screenId":"s9","loungeToken":"tok9","expiration":1}]}""", "s9"))
        assertNull(YouTubeLounge.loungeToken("""{"screens":[]}""", "s9"))
    }

    @Test fun `music remotes and TV codes`() {
        assertTrue(YouTubeLounge.isMusicRemote(mapOf("app" to "android-youtube-music", "name" to "Pixel")))
        assertFalse(YouTubeLounge.isMusicRemote(mapOf("app" to "android-phone-19.40", "name" to "Pixel 9")))
        assertEquals("123 456 789 012", YouTubeLounge.prettyCode("123456789012"))
    }
}
