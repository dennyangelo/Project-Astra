package com.openauto.dash.companion

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationManager
import android.os.SystemClock
import android.util.Log
import android.util.Xml
import androidx.core.content.ContextCompat
import com.openauto.dash.link.TrafficGroup
import com.openauto.dash.link.TrafficKind
import com.openauto.dash.link.TrafficReport
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import org.json.JSONObject
import org.xmlpull.v1.XmlPullParser
import java.io.BufferedInputStream
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.util.zip.GZIPInputStream
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * Pure background headless traffic and speed-camera collector inside Astra Link.
 * Runs with zero GUI windows and zero web-scraping/anti-bot bypasses:
 * - Polls official public spatial feeds (NDW Datex-II + OSM speed cameras) inside
 *   a 2.5 km GPS bounding box around the phone using speed-adaptive Smart Polling.
 * - Fuses & deduplicates nearby events within 150m alongside passive Waze and
 *   Flitsmeister notifications already captured by [PhoneNotificationListener].
 */
object HeadlessTrafficEngine {
    private const val TAG = "HeadlessTraffic"
    private const val NDW_FEED_URL = "https://opendata.ndw.nu/actueel_beeld.xml.gz"
    private const val OVERPASS_URL = "https://overpass-api.de/api/interpreter"

    const val BBOX_RADIUS_M = 2_500.0
    const val DEDUP_RADIUS_M = 150.0
    private const val OSM_MIN_INTERVAL_MS = 3 * 60_000L

    data class BoundingBox(
        val south: Double,
        val west: Double,
        val north: Double,
        val east: Double
    )

    data class HeadlessStatus(
        val running: Boolean = false,
        val lastPollMs: Long = 0L,
        val activeItems: Int = 0,
        val osmCameras: Int = 0,
        val ndwIncidents: Int = 0
    )

    internal data class BufferedSpot(
        val id: String,
        val source: String,
        val kind: TrafficKind,
        val text: String,
        val lat: Double,
        val lng: Double,
        val bearing: Float?,
        val seenAtMs: Long
    )

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var pollJob: Job? = null
    private var lastOsmFetchMs = 0L
    private var lastOsmBox: BoundingBox? = null
    private var cachedOsmSpots: List<BufferedSpot> = emptyList()
    private val recentBuffer = ArrayList<BufferedSpot>()
    private val sentReportTimestamps = HashMap<String, Long>()

    private val _status = MutableStateFlow(HeadlessStatus())
    val status: StateFlow<HeadlessStatus> = _status.asStateFlow()

    @Synchronized
    fun start(context: Context) {
        val app = context.applicationContext
        if (!CarSyncPrefs.autoTrafficBg(app)) {
            stop()
            return
        }
        if (pollJob?.isActive == true) return
        _status.value = _status.value.copy(running = true)
        pollJob = scope.launch {
            while (isActive) {
                if (LinkServer.state.value is LinkState.Connected && CarSyncPrefs.autoTrafficBg(app)) {
                    runCatching { pollOnce(app) }
                        .onFailure { Log.w(TAG, "Headless poll error: ${it.message}") }
                }
                val speedMps = PhoneGpsShare.last?.takeIf { it.hasSpeed() }?.speed
                delay(smartPollMs(speedMps))
            }
        }
        Log.i(TAG, "Started windowless traffic engine")
    }

    /** Triggers an immediate silent background poll without opening any foreground app window. */
    fun refreshNow(context: Context) {
        val app = context.applicationContext
        if (!CarSyncPrefs.autoTrafficBg(app)) {
            CarSyncPrefs.setAutoTrafficBg(app, true)
        }
        start(app)
        scope.launch {
            runCatching { pollOnce(app) }
                .onFailure { Log.w(TAG, "Manual headless refresh error: ${it.message}") }
            TrafficRelay.publishStatus(app, force = true)
        }
    }

    @Synchronized
    fun stop() {
        pollJob?.cancel()
        pollJob = null
        synchronized(recentBuffer) {
            recentBuffer.clear()
            sentReportTimestamps.clear()
        }
        _status.value = HeadlessStatus(running = false)
    }

    private fun clockMs(): Long = runCatching { SystemClock.elapsedRealtime() }.getOrElse { System.currentTimeMillis() }

    /** Records an incoming passive notification/accessibility alert so spatial deduplication shares one 150m map. */
    fun mergeIncomingReport(
        source: String,
        kind: TrafficKind,
        text: String,
        lat: Double?,
        lng: Double?,
        bearing: Float?,
        now: Long = clockMs()
    ): Pair<String, TrafficKind> {
        if (lat == null || lng == null) return source to kind
        synchronized(recentBuffer) {
            pruneLocked(now)
            val existing = recentBuffer.firstOrNull {
                it.kind.group == kind.group && haversineMeters(it.lat, it.lng, lat, lng) <= DEDUP_RADIUS_M
            }
            if (existing != null) {
                val mergedSource = TrafficKind.combineSources(existing.source, source)
                val preferredKind = if (TrafficKind.sourcePriority(source, kind) > TrafficKind.sourcePriority(existing.source, existing.kind)) kind else existing.kind
                recentBuffer.remove(existing)
                recentBuffer.add(existing.copy(source = mergedSource, kind = preferredKind, text = text, seenAtMs = now))
                return mergedSource to preferredKind
            }
            recentBuffer.add(
                BufferedSpot(
                    id = "${source}:${kind.name}:${(lat * 1000).roundToInt()}_${(lng * 1000).roundToInt()}",
                    source = source,
                    kind = kind,
                    text = text,
                    lat = lat,
                    lng = lng,
                    bearing = bearing,
                    seenAtMs = now
                )
            )
            return source to kind
        }
    }

    private fun pollOnce(context: Context) {
        val fix = PhoneGpsShare.last ?: lastKnown(context) ?: return
        val lat = fix.latitude
        val lng = fix.longitude
        val box = boundingBox(lat, lng, BBOX_RADIUS_M)
        val now = clockMs()

        val osm = maybeFetchOsmCameras(box, lat, lng, now)
        val ndw = fetchNdwBox(box, now)

        val combined = osm + ndw
        var forwarded = 0
        for (spot in combined) {
            val distM = haversineMeters(lat, lng, spot.lat, spot.lng).roundToInt()
            if (distM > BBOX_RADIUS_M.toInt()) continue
            val dedupKey = spot.id
            val sendNow = synchronized(recentBuffer) {
                pruneLocked(now)
                val lastSent = sentReportTimestamps[dedupKey]
                if (lastSent != null && now - lastSent < 45_000L) false
                else {
                    sentReportTimestamps[dedupKey] = now
                    true
                }
            }
            if (sendNow) {
                LinkServer.send(
                    TrafficReport(
                        source = spot.source,
                        kind = spot.kind.name,
                        text = spot.text.take(160),
                        distanceM = distM,
                        lat = spot.lat,
                        lng = spot.lng,
                        bearing = spot.bearing,
                        at = System.currentTimeMillis(),
                        reportKey = dedupKey,
                        canConfirm = false
                    )
                )
                forwarded++
            }
        }
        _status.value = HeadlessStatus(
            running = true,
            lastPollMs = System.currentTimeMillis(),
            activeItems = combined.size,
            osmCameras = osm.size,
            ndwIncidents = ndw.size
        )
        if (forwarded > 0) Log.i(TAG, "Headless forwarded $forwarded spots (osm=${osm.size}, ndw=${ndw.size})")
    }

    private fun maybeFetchOsmCameras(box: BoundingBox, carLat: Double, carLng: Double, now: Long): List<BufferedSpot> {
        val movedFar = lastOsmBox?.let {
            val midLat = (it.south + it.north) / 2.0
            val midLng = (it.west + it.east) / 2.0
            haversineMeters(midLat, midLng, carLat, carLng) > 1_200.0
        } ?: true
        if (!movedFar && now - lastOsmFetchMs < OSM_MIN_INTERVAL_MS) return cachedOsmSpots

        val query = "[out:json][timeout:6];node[\"highway\"=\"speed_camera\"](${box.south},${box.west},${box.north},${box.east});out;"
        val body = "data=${URLEncoder.encode(query, "UTF-8")}"
        val conn = (URL(OVERPASS_URL).openConnection() as HttpURLConnection).apply {
            requestMethod = "POST"
            doOutput = true
            connectTimeout = 5_000
            readTimeout = 7_000
            setRequestProperty("User-Agent", "AstraLink/1.0")
            setRequestProperty("Content-Type", "application/x-www-form-urlencoded")
        }
        return try {
            conn.outputStream.use { it.write(body.toByteArray()) }
            if (conn.responseCode != HttpURLConnection.HTTP_OK) return cachedOsmSpots
            val json = conn.inputStream.bufferedReader().use { it.readText() }
            val parsed = parseOsmCamerasJson(json, now)
            lastOsmFetchMs = now
            lastOsmBox = box
            cachedOsmSpots = parsed
            parsed
        } catch (_: Throwable) {
            cachedOsmSpots
        } finally {
            conn.disconnect()
        }
    }

    private fun fetchNdwBox(box: BoundingBox, now: Long): List<BufferedSpot> {
        val conn = (URL(NDW_FEED_URL).openConnection() as HttpURLConnection).apply {
            connectTimeout = 6_000
            readTimeout = 10_000
            setRequestProperty("User-Agent", "AstraLink/1.0")
            setRequestProperty("Accept-Encoding", "gzip")
        }
        return try {
            if (conn.responseCode != HttpURLConnection.HTTP_OK) return emptyList()
            val raw = BufferedInputStream(conn.inputStream, 16 * 1024)
            val stream = if ("gzip" in (conn.contentEncoding ?: "").lowercase() || NDW_FEED_URL.endsWith(".gz")) {
                GZIPInputStream(raw)
            } else {
                raw
            }
            stream.use { parseNdwSituationsXml(it, box, now) }
        } catch (_: Throwable) {
            emptyList()
        } finally {
            conn.disconnect()
        }
    }

    private fun pruneLocked(now: Long) {
        recentBuffer.removeAll { now - it.seenAtMs > 180_000L }
        val it = sentReportTimestamps.entries.iterator()
        while (it.hasNext()) {
            if (now - it.next().value > 180_000L) it.remove()
        }
    }

    private fun lastKnown(context: Context): Location? {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) return null
        val lm = context.getSystemService(LocationManager::class.java) ?: return null
        return runCatching {
            lm.getLastKnownLocation(LocationManager.GPS_PROVIDER)
                ?: lm.getLastKnownLocation(LocationManager.NETWORK_PROVIDER)
        }.getOrNull()
    }

    internal fun smartPollMs(speedMps: Float?): Long = when {
        speedMps == null -> 60_000L
        speedMps >= 19.4f -> 30_000L
        speedMps >= 3.0f -> 60_000L
        else -> 90_000L
    }

    internal fun boundingBox(lat: Double, lng: Double, radiusM: Double = BBOX_RADIUS_M): BoundingBox {
        val dLat = radiusM / 111_320.0
        val cosLat = cos(lat * PI / 180.0).coerceAtLeast(0.1)
        val dLng = radiusM / (111_320.0 * cosLat)
        return BoundingBox(
            south = lat - dLat,
            west = lng - dLng,
            north = lat + dLat,
            east = lng + dLng
        )
    }

    internal fun haversineMeters(lat1: Double, lng1: Double, lat2: Double, lng2: Double): Double {
        val r = 6_371_000.0
        val dLat = (lat2 - lat1) * PI / 180.0
        val dLng = (lng2 - lng1) * PI / 180.0
        val a = sin(dLat / 2) * sin(dLat / 2) +
            cos(lat1 * PI / 180.0) * cos(lat2 * PI / 180.0) * sin(dLng / 2) * sin(dLng / 2)
        return 2.0 * r * atan2(sqrt(a), sqrt(1.0 - a))
    }

    internal fun parseOsmCamerasJson(json: String, now: Long): List<BufferedSpot> {
        val root = JSONObject(json)
        val elements = root.optJSONArray("elements") ?: return emptyList()
        val out = ArrayList<BufferedSpot>(elements.length())
        for (i in 0 until elements.length()) {
            val el = elements.optJSONObject(i) ?: continue
            val lat = el.optDouble("lat", Double.NaN)
            val lng = el.optDouble("lon", Double.NaN)
            if (lat.isNaN() || lng.isNaN()) continue
            val tags = el.optJSONObject("tags")
            val maxSpeed = tags?.optString("maxspeed")?.takeIf { it.isNotBlank() }
            val text = if (maxSpeed != null) "Flitspaal · $maxSpeed km/u" else "Vaste flitspaal (OSM)"
            out += BufferedSpot(
                id = "osm:${el.optLong("id", i.toLong())}",
                source = "osm",
                kind = TrafficKind.FIXED_CAMERA,
                text = text,
                lat = lat,
                lng = lng,
                bearing = null,
                seenAtMs = now
            )
        }
        return out
    }

    private fun parseNdwSituationsXml(stream: java.io.InputStream, box: BoundingBox, now: Long): List<BufferedSpot> {
        val out = ArrayList<BufferedSpot>()
        val parser = Xml.newPullParser()
        parser.setFeature(XmlPullParser.FEATURE_PROCESS_NAMESPACES, false)
        parser.setInput(stream, "UTF-8")

        var inRecord = false
        var recId = ""
        var recType = ""
        var comment = ""
        var lat = Double.NaN
        var lng = Double.NaN
        var tag = ""

        var ev = parser.eventType
        while (ev != XmlPullParser.END_DOCUMENT && out.size < 25) {
            when (ev) {
                XmlPullParser.START_TAG -> {
                    val local = parser.name.substringAfterLast(':')
                    tag = local
                    if (local == "situationRecord") {
                        inRecord = true
                        recId = parser.getAttributeValue(null, "id") ?: ""
                        recType = parser.getAttributeValue(null, "xsi:type")
                            ?: parser.getAttributeValue(null, "type")
                            ?: ""
                        comment = ""
                        lat = Double.NaN
                        lng = Double.NaN
                    }
                }
                XmlPullParser.TEXT -> if (inRecord) {
                    val v = parser.text?.trim().orEmpty()
                    if (v.isNotEmpty()) when (tag) {
                        "latitude" -> lat = v.toDoubleOrNull() ?: lat
                        "longitude" -> lng = v.toDoubleOrNull() ?: lng
                        "comment", "value" -> if (comment.isEmpty() && v.length > 3) comment = v.take(120)
                    }
                }
                XmlPullParser.END_TAG -> {
                    val local = parser.name.substringAfterLast(':')
                    if (local == tag) tag = ""
                    if (local == "situationRecord" && inRecord) {
                        inRecord = false
                        if (!lat.isNaN() && !lng.isNaN() &&
                            lat in box.south..box.north && lng in box.west..box.east
                        ) {
                            val kind = classifyNdwType(recType, comment)
                            if (kind != null) {
                                val label = comment.ifBlank {
                                    when (kind) {
                                        TrafficKind.CLOSURE -> "Wegafsluiting (NDW)"
                                        TrafficKind.ROADWORKS -> "Werkzaamheden (NDW)"
                                        TrafficKind.ACCIDENT -> "Ongeval (NDW)"
                                        TrafficKind.JAM -> "File / vertraging (NDW)"
                                        else -> "Verkeersmelding (NDW)"
                                    }
                                }
                                out += BufferedSpot(
                                    id = "ndw:${recId.ifBlank { "${lat}_${lng}" }}",
                                    source = "ndw",
                                    kind = kind,
                                    text = label,
                                    lat = lat,
                                    lng = lng,
                                    bearing = null,
                                    seenAtMs = now
                                )
                            }
                        }
                    }
                }
            }
            ev = parser.next()
        }
        return out
    }

    internal fun classifyNdwType(xsiType: String, comment: String): TrafficKind? {
        val t = xsiType.lowercase()
        val c = comment.lowercase()
        return when {
            "roadorcarriagewayorlanemanagement" in t || "afgesloten" in c || "dicht" in c -> TrafficKind.CLOSURE
            "maintenanceworks" in t || "constructionworks" in t || "werkzaamheden" in c -> TrafficKind.ROADWORKS
            "accident" in t || "ongeval" in c -> TrafficKind.ACCIDENT
            "abnormaltraffic" in t || "file" in c -> TrafficKind.JAM
            "vehicleobstruction" in t || "generalobstruction" in t || "pech" in c -> TrafficKind.HAZARD
            else -> null
        }
    }
}
