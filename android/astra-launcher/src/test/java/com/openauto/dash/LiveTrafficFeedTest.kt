package com.openauto.dash

import com.openauto.dash.link.TrafficKind
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class LiveTrafficFeedTest {

    @Test
    fun parsesAccidentsJamsAndPolylinesWithinRadius() {
        val xml = """
            <?xml version="1.0" encoding="UTF-8"?>
            <mc:messageContainer xmlns:sit="http://datex2.eu/schema/3/situation"
                xmlns:mc="http://datex2.eu/schema/3/messageContainer"
                xmlns:loc="http://datex2.eu/schema/3/locationReferencing"
                xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
              <mc:payload>
                <sit:situation id="S1">
                  <sit:situationRecord xsi:type="sit:AbnormalTraffic" id="R1">
                    <sit:cause><sit:causeType>congestion</sit:causeType></sit:cause>
                    <sit:locationReference>
                      <loc:roadNumber>A58</loc:roadNumber>
                      <loc:gmlLineString><loc:posList>51.5600 5.0500 51.5610 5.0600 51.5620 5.0700</loc:posList></loc:gmlLineString>
                    </sit:locationReference>
                  </sit:situationRecord>
                </sit:situation>
                <sit:situation id="S2">
                  <sit:situationRecord xsi:type="sit:Accident" id="R2">
                    <sit:locationReference>
                      <loc:latitude>51.5700</loc:latitude>
                      <loc:longitude>5.0800</loc:longitude>
                    </sit:locationReference>
                  </sit:situationRecord>
                </sit:situation>
                <sit:situation id="S3_FAR">
                  <sit:situationRecord xsi:type="sit:VehicleObstruction" id="R3">
                    <sit:locationReference>
                      <loc:latitude>53.2000</loc:latitude>
                      <loc:longitude>6.5600</loc:longitude>
                    </sit:locationReference>
                  </sit:situationRecord>
                </sit:situation>
              </mc:payload>
            </mc:messageContainer>
        """.trimIndent()

        val parsed = LiveTrafficFeed.parseDatex2(xml.byteInputStream(), 51.565, 5.065, radiusM = 15_000.0)
        assertEquals(2, parsed.incidents.size)
        assertEquals(TrafficKind.JAM, parsed.incidents[0].kind)
        assertEquals("A58", parsed.incidents[0].text)
        assertEquals(TrafficKind.ACCIDENT, parsed.incidents[1].kind)
        assertEquals(1, parsed.lines.size)
        assertEquals(3, parsed.lines[0].points.size)
        assertTrue(parsed.incidents.none { it.lat == 53.2000 })
    }

    @Test
    fun smartPollIntervalScalesWithVehicleSpeed() {
        assertEquals(30_000L, LiveTrafficFeed.smartPollMs(25.0f))
        assertEquals(60_000L, LiveTrafficFeed.smartPollMs(10.0f))
        assertEquals(90_000L, LiveTrafficFeed.smartPollMs(0.0f))
        assertEquals(90_000L, LiveTrafficFeed.smartPollMs(null))
    }
}
