package com.openauto.dash

import com.openauto.dash.VoicePack.Piece
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

/** How a voice pack says a variable: numbers, times and words from building-block recordings. */
class VoicePackNumbersTest {

    @Test
    fun numbersFromBlocks() {
        assertEquals(listOf("num_0"), VoicePack.numberClips(0, true))
        assertEquals(listOf("num_99"), VoicePack.numberClips(99, true))
        assertEquals(listOf("num_600"), VoicePack.numberClips(600, true))
        assertEquals(listOf("num_600", "num_17"), VoicePack.numberClips(617, true))
        // Dutch: "duizend", English: "one thousand"
        assertEquals(listOf("num_1000", "num_200", "num_50"), VoicePack.numberClips(1250, true))
        assertEquals(listOf("num_1", "num_1000", "num_200", "num_50"), VoicePack.numberClips(1250, false))
        assertEquals(listOf("num_2", "num_1000", "num_500"), VoicePack.numberClips(2500, true))
        assertEquals(listOf("num_100", "num_1000"), VoicePack.numberClips(100_000, true))
        assertNull(VoicePack.numberClips(1_000_000, true))
    }

    @Test
    fun decimalsAndNegatives() {
        assertEquals(listOf("num_1", "word_point", "num_2"), VoicePack.numeralClips("1,2", true))
        assertEquals(listOf("num_12", "word_point", "num_4"), VoicePack.numeralClips("12.4", false))
        assertEquals(listOf("num_3", "word_point", "num_0", "num_5"), VoicePack.numeralClips("3.05", true))
        assertEquals(listOf("word_minus", "num_4"), VoicePack.numeralClips("-4", true))
    }

    @Test
    fun times() {
        assertEquals(listOf("num_14", "word_oclock", "num_5"), VoicePack.timeClips(14, 5, null, true))
        assertEquals(listOf("num_9", "word_oclock"), VoicePack.timeClips(9, 0, null, true))
        assertEquals(listOf("num_2", "num_0", "num_5", "word_pm"), VoicePack.timeClips(2, 5, "p", false))
        assertEquals(listOf("num_9", "word_oclock"), VoicePack.timeClips(9, 0, null, false))
    }

    private val vocab = listOf("km/h" to "unit_kmh", "minuten" to "unit_minutes", "linksvoor" to "vehicle_door_front_left",
        "km" to "unit_kilometer", "uur" to "unit_hour", "en" to "word_and", "m" to "unit_meter")
        .sortedByDescending { it.first.length }

    @Test
    fun distanceIsNumberAndUnit() {
        assertEquals(
            listOf(Piece.Clips(listOf("num_600"), "600"), Piece.Clips(listOf("unit_meter"), "m")),
            VoicePack.valuePieces("600 m", vocab, true),
        )
        assertEquals(
            listOf(Piece.Clips(listOf("num_1", "word_point", "num_2"), "1,2"), Piece.Clips(listOf("unit_kilometer"), "km")),
            VoicePack.valuePieces("1,2 km", vocab, true),
        )
    }

    @Test
    fun durationAndNamesAndFreeText() {
        assertEquals(
            listOf("num_1", "unit_hour", "word_and", "num_20", "unit_minutes"),
            VoicePack.valuePieces("1 uur en 20 minuten", vocab, true).flatMap { (it as Piece.Clips).names },
        )
        assertEquals(
            listOf(Piece.Clips(listOf("vehicle_door_front_left"), "Linksvoor"), Piece.Say("Kofferbak")),
            VoicePack.valuePieces("Linksvoor, Kofferbak", vocab, true),
        )
        // a word inside a name is no block
        assertEquals(listOf(Piece.Say("Menno")), VoicePack.valuePieces("Menno", vocab, true))
    }

    @Test
    fun numbersInWords() {
        assertEquals("eenentwintig", dutchNumber(21))
        assertEquals("tweeëntwintig", dutchNumber(22))
        assertEquals("drieëndertig", dutchNumber(33))
        assertEquals("zevenenveertig", dutchNumber(47))
        assertEquals("één", dutchNumber(1))
        assertEquals("honderd", dutchNumber(100))
        assertEquals("driehonderd", dutchNumber(300))
        assertEquals("twenty-seven", englishNumber(27))
        assertEquals("three hundred", englishNumber(300))
    }
}
