package com.openauto.dash.link

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class FuelFillsTest {
    @Test
    fun consumptionIsWhatWentInAfterTheFirstOverTheDistance() {
        val fills = listOf(
            FuelFill(at = 1, liters = 40.0, odometerKm = 100_000),
            FuelFill(at = 2, liters = 30.0, odometerKm = 100_500),
            FuelFill(at = 3, liters = 35.0, odometerKm = 101_000)
        )
        assertEquals(6.5, FuelFills.litersPer100(fills)!!, 0.001)
    }

    @Test
    fun tooShortADistanceSaysNothingYet() {
        val fills = listOf(FuelFill(at = 1, liters = 40.0, odometerKm = 1_000), FuelFill(at = 2, liters = 10.0, odometerKm = 1_150))
        assertNull(FuelFills.litersPer100(fills))
    }

    @Test
    fun refuelsAndNoticesRoundTripThroughTheCodec() {
        val sync = FuelSync(listOf(FuelFill(1, 38.5, 1.789, "€", 123_456, "Total, Beauvais")))
        assertEquals(sync, LinkCodec.decode(LinkCodec.encode(sync)))
        val notices = CarNotices(listOf(CarNotice("upkeep-OIL-SOON", CarNotice.UPKEEP, "Oil coming up", "In 800 km", 5)))
        assertEquals(notices, LinkCodec.decode(LinkCodec.encode(notices)))
        listOf(PhoneAbilities(true, notifications = true, mediaSeek = true), SendText("+33600000000", "On my way", 7), TextSent(7, true))
            .forEach { assertEquals(it, LinkCodec.decode(LinkCodec.encode(it))) }
    }

    @Test
    fun anOlderCompanionSaysItCannotSeek() {
        // A protocol 1 companion sends abilities without mediaSeek: the car hides its seek bar.
        val old = LinkCodec.decode("""{"t":"abilities","sendsTexts":true}""".encodeToByteArray()) as PhoneAbilities
        assertEquals(true, old.sendsTexts)
        assertEquals(false, old.mediaSeek)
    }

    @Test
    fun whatThePhonePlaysRoundTripsWithItsCover() {
        val playing = NowPlaying(
            "Skål!", "Miracle of Sound", "Level 10", playing = true, durationMs = 201_000,
            artKey = 42, artJpeg = "/9j/4AAQ", positionMs = 61_500
        )
        assertEquals(playing, LinkCodec.decode(LinkCodec.encode(playing)))
        // An older head unit that has never heard of it skips it.
        assertEquals(NowPlaying(), LinkCodec.decode("""{"t":"now_playing"}""".encodeToByteArray()))
        // A companion older than the position sends none: the unit reads zero.
        val withoutPosition = LinkCodec.decode("""{"t":"now_playing","title":"Skål!","playing":true}""".encodeToByteArray()) as NowPlaying
        assertEquals(0L, withoutPosition.positionMs)
    }

    @Test
    fun aSeekFromTheTileReachesThePhoneWithItsPosition() {
        // A drag on the unit's bar says where to go.
        val jump = PhoneMediaKey(PhoneMediaKey.Key.SEEK_TO, 42_000)
        assertEquals(jump, LinkCodec.decode(LinkCodec.encode(jump)))
        // The 10 second buttons carry no position: the phone steps from where it is,
        // so a message from an older unit (or to an older companion) stays as small.
        val step = PhoneMediaKey(PhoneMediaKey.Key.SEEK_FORWARD)
        assertEquals(step, LinkCodec.decode(LinkCodec.encode(step)))
        assertEquals(false, LinkCodec.encode(step).decodeToString().contains("positionMs"))
        assertEquals(10_000L, PhoneMediaKey.SEEK_STEP_MS)
    }

    @Test
    fun mergeKeepsNewestFirstAndOneEntryPerRefuel() {
        val a = FuelFill(1, 10.0)
        val b = FuelFill(2, 20.0)
        assertEquals(listOf(b, a), FuelFills.merge(FuelFills.merge(emptyList(), a), b))
        assertEquals(listOf(b.copy(liters = 21.0), a), FuelFills.merge(listOf(b, a), b.copy(liters = 21.0)))
    }

    @Test
    fun aPriceGivenReplacesTheGuessAndBecomesTheLastPrice() {
        val paid = FuelFill(1, 40.0, pricePerL = 1.65)
        val guessed = FuelFill(2, 30.0, pricePerL = 1.65, priceGuessed = true)
        // A guess is only the last price paid again: the paid one counts first.
        assertEquals(1.65, FuelFills.lastPrice(listOf(guessed.copy(pricePerL = 1.70), paid))!!, 0.0)
        val priced = FuelFills.priced(listOf(guessed, paid), at = 2, pricePerL = 1.82)!!
        assertEquals(guessed.copy(pricePerL = 1.82, priceGuessed = false), priced.first())
        assertEquals(1.82, FuelFills.lastPrice(priced)!!, 0.0)
        assertNull(FuelFills.priced(priced, at = 3, pricePerL = 1.9))
    }

    @Test
    fun aPriceFromThePhoneRoundTrips() {
        val msg = FuelPrice(at = 2, pricePerL = 1.82)
        assertEquals(msg, LinkCodec.decode(LinkCodec.encode(msg)))
        // A refuel kept by an older app, without the flag, reads as priced.
        assertEquals(false, FuelFills.decode("""[{"at":1,"liters":40.0,"pricePerL":1.7}]""").single().priceGuessed)
    }
}
