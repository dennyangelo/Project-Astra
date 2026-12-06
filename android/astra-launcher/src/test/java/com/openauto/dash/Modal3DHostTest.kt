package com.openauto.dash

import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class Modal3DHostTest {

    @Test
    fun doorAndBeltTestsStayOpenUntilExplicitlyStopped() {
        val chosen = McuReader.DoorState(frontLeft = true, frontRight = true, tailgate = true)
        Modal3DHost.startDoorTest(chosen)
        assertEquals(chosen, Modal3DHost.doorTestState.value)
        Modal3DHost.stopDoorTest()
        assertNull(Modal3DHost.doorTestState.value)

        val seats = intArrayOf(1, 1, 0, 0, 1)
        Modal3DHost.startBeltTest(seats)
        assertEquals(1, Modal3DHost.beltTestState.value)
        assertArrayEquals(intArrayOf(1, 1, 0, 0, 1), Modal3DHost.beltTestSeats.value)

        Modal3DHost.startBeltTest(intArrayOf(0, 0, 0, 0, 0))
        assertEquals(0, Modal3DHost.beltTestState.value)

        Modal3DHost.stopBeltTest()
        assertNull(Modal3DHost.beltTestState.value)
        assertNull(Modal3DHost.beltTestSeats.value)
    }

    @Test
    fun sampleRadarsCoverRearFrontAndAllAroundSensors() {
        assertTrue(CarBox.sampleRadar().rear.any { (it ?: 0) > 0 })
        assertTrue(CarBox.sampleRadarFront().front.any { (it ?: 0) > 0 })
        val all = CarBox.sampleRadarAll()
        assertTrue(all.front.any { (it ?: 0) > 0 })
        assertTrue(all.rear.any { (it ?: 0) > 0 })
        assertTrue(all.left.any { (it ?: 0) > 0 })
        assertTrue(all.right.any { (it ?: 0) > 0 })
    }

    @Test
    fun remoteModalMasksDecodeMultipleDoorsAndBelts() {
        val doors = PhoneLink.doorsFromMask(
            com.openauto.dash.link.TriggerModal.DOOR_LF or
                com.openauto.dash.link.TriggerModal.DOOR_RR or
                com.openauto.dash.link.TriggerModal.DOOR_TAIL
        )
        assertTrue(doors.frontLeft)
        assertTrue(!doors.frontRight)
        assertTrue(!doors.rearLeft)
        assertTrue(doors.rearRight)
        assertTrue(doors.tailgate)
        assertTrue(!doors.bonnet)

        val belts = PhoneLink.beltsFromMask(
            com.openauto.dash.link.TriggerModal.BELT_DRIVER or
                com.openauto.dash.link.TriggerModal.BELT_REAR_MID
        )
        assertArrayEquals(intArrayOf(1, 0, 0, 1, 0), belts)
    }

    @Test
    fun radarDistancesMapCleanlyIntoFrontRearAndSidePdcChannels() {
        val radar = Radar(
            front = listOf(null, 8, 5, 5, 2, null),
            rear = listOf(null, 7, 1, null, 4, null),
            left = listOf(null, 6, null, null),
            right = emptyList()
        )
        // Front left=8->1 (groen), center=5->2 (oranje), right=2->3 (rood); Rear left=7->1, center=1->3, right=4->2; sides=1.
        assertArrayEquals(intArrayOf(1, 2, 3, 1, 3, 2, 1), Modal3DHost.radarToPdcArgs(radar))
        assertArrayEquals(intArrayOf(0, 0, 0, 0, 0, 0, 0), Modal3DHost.radarToPdcArgs(Radar(emptyList(), emptyList(), emptyList(), emptyList())))
    }

    @Test
    fun uniform3DModalStyleSanitizesPlateAndSerializesForAllScenes() {
        val style = Modal3DStyle(
            plateText = "  test-99  ",
            size = Modal3DSize.LARGE,
            carColorHex = "#040406",
            glowPrimaryHex = "#00E5FF",
            glowSecondaryHex = "#A5F3FC",
            bgColorHex = "#06080c",
            floorColorHex = "#0d1118",
            angle = "high",
            showPills = false,
            backdropDimAlpha = 0.45f
        )
        assertEquals("TEST-99", style.sanitizedPlate())
        val json = style.toJsonString()
        assertTrue(json.contains("\"plate\":\"TEST-99\""))
        assertTrue(json.contains("\"carColor\":\"#040406\""))
        assertTrue(json.contains("\"glowPrimary\":\"#00E5FF\""))
        assertTrue(json.contains("\"angle\":\"high\""))
        assertTrue(json.contains("\"showPills\":false"))
    }

    @Test
    fun astraJSportsTourerAndSensorDimensionsMatch3DRigExactly() {
        assertEquals(1.80f, CarShape.WIDTH, 0.001f)
        assertEquals(4.70f, CarShape.LENGTH, 0.001f)
        assertEquals(2.71f, CarShape.WHEELBASE, 0.001f)
        assertEquals(1.03f, CarShape.REAR_OVERHANG, 0.001f)
        assertEquals(1.16f, ReverseView.DEFAULT_TAILGATE_M, 0.001f)
        assertEquals(0.25f, ObstacleMemory.metres(1), 0.001f)
        assertTrue(ObstacleMemory.metres(3) <= 0.65f)
        assertTrue(ObstacleMemory.metres(10) > 1.85f)

        val rc = Modal3DHost.RearcamTestState(steeringDeg = -30f, viewIdx = 2)
        Modal3DHost.startRearcamTest(rc)
        assertEquals(rc, Modal3DHost.rearcamTestState.value)
        Modal3DHost.stopRearcamTest()
        assertNull(Modal3DHost.rearcamTestState.value)
    }
}
