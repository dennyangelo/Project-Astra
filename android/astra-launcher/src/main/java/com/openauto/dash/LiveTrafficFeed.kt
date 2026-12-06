package com.openauto.dash

import android.content.Context
import android.location.Location
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.SystemClock
import android.util.Log
import com.openauto.dash.link.TrafficKind
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import org.xml.sax.Attributes
import org.xml.sax.helpers.DefaultHandler
import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL
import java.util.zip.GZIPInputStream
import javax.xml.parsers.SAXParserFactory
import kotlin.math.abs

/** Road geometry (lat, lng points) for a live NDW traffic jam, closure, or roadworks segment. */
internal data class LiveTrafficLine(
    val id: String,
    val kind: TrafficKind,
    val points: List<Pair<Double, Double>>
)

internal data class ParsedLiveFeed(
    val incidents: List<TrafficSpot>,
    val lines: List<LiveTrafficLine>
)

/**
 * Live background traffic, incidents, roadworks, closures, and hazards from NDW Open Data
 * (`opendata.ndw.nu/actueel_beeld.xml.gz`), streamed with minimal memory every 90 s while
 * driving so Astra's map and ahead alerts always reflect live road conditions without needing
 * another navigation app in the foreground.
 */
internal object LiveTrafficFeed {
    private const val TAG = "LiveTrafficFeed"
    private const val FEED_URL = "https://opendata.ndw.nu/actueel_beeld.xml.gz"
    private const val REFETCH_M = 6_000f
    private const val RADIUS_M = 30_000.0
    private const val WARN_AHEAD_M = 1_800.0
    private const val WARN_ROADWORKS_M = 700.0
    private const val WARN_DEG = 50.0
    private const val HIGHWAY_SPEED_MPS = 19.4f
    private const val CITY_SPEED_MPS = 3.0f

    /** Smart Polling interval: 30 s at highway speed, 60 s moving in town, 90 s parked/stopped. */
    internal fun smartPollMs(speedMps: Float?): Long = when {
        speedMps != null && speedMps >= HIGHWAY_SPEED_MPS -> 30_000L
        speedMps != null && speedMps >= CITY_SPEED_MPS -> 60_000L
        else -> 90_000L
    }

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private var started = false
    private var pollJob: Job? = null
    @Volatile private var lastFetchedLoc: Location? = null
    @Volatile private var lastFetchAtMs: Long = 0L
    @Volatile private var fetching = false
    private val warned = HashSet<String>()

    private val _incidents = MutableStateFlow<List<TrafficSpot>>(emptyList())
    /** Nearby live road incidents, broken-down vehicles, accidents, jams, closures, and works for [TrafficMap]. */
    val incidents: StateFlow<List<TrafficSpot>> = _incidents

    private val _lines = MutableStateFlow<List<LiveTrafficLine>>(emptyList())
    /** Nearby live road congestion / closure / roadwork lines for [TrafficMap]. */
    val lines: StateFlow<List<LiveTrafficLine>> = _lines

    @Synchronized
    fun start(context: Context) {
        if (started) return
        started = true
        val app = context.applicationContext
        pollJob = scope.launch {
            LocationFeed.location.collectLatest { loc ->
                if (loc == null) return@collectLatest
                checkAhead(app, loc)
                val now = SystemClock.elapsedRealtime()
                val speed = loc.speed.takeIf { loc.hasSpeed() }
                val intervalMs = smartPollMs(speed)
                val movedFar = lastFetchedLoc?.let { it.distanceTo(loc) > REFETCH_M } ?: true
                val stale = lastFetchAtMs == 0L || now - lastFetchAtMs >= intervalMs
                if (!fetching && (movedFar || stale) && isOnline(app)) {
                    fetching = true
                    scope.launch(Dispatchers.IO) {
                        try {
                            val parsed = fetch(loc.latitude, loc.longitude)
                            if (parsed != null) {
                                _incidents.value = parsed.incidents
                                _lines.value = parsed.lines
                                lastFetchedLoc = loc
                                lastFetchAtMs = SystemClock.elapsedRealtime()
                                checkAhead(app, loc)
                            }
                        } catch (e: Exception) {
                            Log.w(TAG, "live feed skipped: ${e.message}")
                        } finally {
                            fetching = false
                        }
                    }
                }
                delay(if (intervalMs <= 30_000L) 10_000L else 15_000L)
            }
        }
    }

    private fun isOnline(context: Context): Boolean {
        val cm = context.getSystemService(ConnectivityManager::class.java) ?: return true
        val caps = cm.getNetworkCapabilities(cm.activeNetwork) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    private fun checkAhead(context: Context, loc: Location) {
        if (!loc.hasBearing()) return
        val items = _incidents.value
        if (items.isEmpty()) return
        for (spot in items) {
            val maxDist = if (spot.kind == TrafficKind.ROADWORKS) WARN_ROADWORKS_M else WARN_AHEAD_M
            val lat = spot.lat ?: continue
            val lng = spot.lng ?: continue
            val d = metresBetween(loc.latitude, loc.longitude, lat, lng)
            if (d > maxDist) continue
            val bearing = bearingTo(loc.latitude, loc.longitude, lat, lng)
            val diff = abs(((bearing - loc.bearing + 540.0) % 360.0) - 180.0)
            if (diff > WARN_DEG) continue
            val key = "${spot.kind.name}|${(lat * 1000).toInt()}|${(lng * 1000).toInt()}"
            if (warned.add(key)) {
                TrafficReports.fromLiveFeed(context, spot.copy(distanceM = d.toInt()))
                if (warned.size > 300) warned.clear()
            }
        }
    }

    private fun fetch(lat: Double, lng: Double): ParsedLiveFeed? {
        val conn = (URL(FEED_URL).openConnection() as HttpURLConnection).apply {
            connectTimeout = 8_000
            readTimeout = 15_000
            setRequestProperty("Accept-Encoding", "gzip")
            setRequestProperty("User-Agent", "AstraDash/1.0")
        }
        return try {
            if (conn.responseCode !in 200..299) return null
            GZIPInputStream(conn.inputStream).use { gz ->
                parseDatex2(gz, lat, lng, RADIUS_M)
            }
        } finally {
            conn.disconnect()
        }
    }

    internal fun parseDatex2(
        stream: InputStream,
        refLat: Double?,
        refLng: Double?,
        radiusM: Double = RADIUS_M
    ): ParsedLiveFeed {
        val factory = SAXParserFactory.newInstance().apply { isNamespaceAware = true }
        val parser = factory.newSAXParser()

        val incidents = ArrayList<TrafficSpot>(48)
        val lines = ArrayList<LiveTrafficLine>(64)

        var inSituation = false
        var sitId = ""
        var xsiType = ""
        var causeType = ""
        var managementType = ""
        var roadNumber = ""
        var sourceLabel = ""
        var singleLat: Double? = null
        var singleLng: Double? = null
        val polyPoints = ArrayList<Pair<Double, Double>>(32)
        val textBuf = StringBuilder(256)
        var capturingText = false
        var nextId = 100_000L
        val nowMs = System.currentTimeMillis()

        val handler = object : DefaultHandler() {
            override fun startElement(uri: String?, localName: String?, qName: String?, attributes: Attributes?) {
                val name = (localName?.takeIf { it.isNotEmpty() } ?: qName.orEmpty()).substringAfter(':')
                textBuf.setLength(0)
                capturingText = inSituation && (
                    name == "causeType" ||
                        name == "roadOrCarriagewayOrLaneManagementType" ||
                        name == "roadNumber" ||
                        name == "value" ||
                        name == "latitude" ||
                        name == "longitude" ||
                        name == "posList"
                    )
                when (name) {
                    "situation" -> {
                        inSituation = true
                        sitId = attributes?.getValue("id").orEmpty()
                        xsiType = ""
                        causeType = ""
                        managementType = ""
                        roadNumber = ""
                        sourceLabel = ""
                        singleLat = null
                        singleLng = null
                        polyPoints.clear()
                    }
                    "situationRecord" -> if (inSituation && attributes != null) {
                        xsiType = attributes.getValue("http://www.w3.org/2001/XMLSchema-instance", "type")
                            ?: attributes.getValue("xsi:type")
                            ?: attributes.getValue("type")
                            ?: ""
                    }
                }
            }

            override fun characters(ch: CharArray, start: Int, length: Int) {
                if (capturingText) {
                    textBuf.append(ch, start, length)
                }
            }

            override fun endElement(uri: String?, localName: String?, qName: String?) {
                val name = (localName?.takeIf { it.isNotEmpty() } ?: qName.orEmpty()).substringAfter(':')
                if (capturingText) {
                    val text = textBuf.toString().trim()
                    if (text.isNotEmpty()) {
                        when (name) {
                            "causeType" -> if (causeType.isEmpty()) causeType = text
                            "roadOrCarriagewayOrLaneManagementType" -> if (managementType.isEmpty()) managementType = text
                            "roadNumber" -> if (roadNumber.isEmpty()) roadNumber = text
                            "value" -> if (sourceLabel.isEmpty() && text.length <= 48) sourceLabel = text
                            "latitude" -> if (singleLat == null) singleLat = text.toDoubleOrNull()
                            "longitude" -> if (singleLng == null) singleLng = text.toDoubleOrNull()
                            "posList" -> if (polyPoints.isEmpty()) parsePosList(text, polyPoints)
                        }
                    }
                    textBuf.setLength(0)
                    capturingText = false
                }
                if (name == "situation" && inSituation) {
                    inSituation = false
                    val kind = mapKind(xsiType, causeType, managementType)
                    if (kind != null) {
                        val anchorLat = singleLat ?: polyPoints.firstOrNull()?.first
                        val anchorLng = singleLng ?: polyPoints.firstOrNull()?.second
                        if (anchorLat != null && anchorLng != null) {
                            val within = refLat == null || refLng == null ||
                                metresBetween(refLat, refLng, anchorLat, anchorLng) <= radiusM
                            if (within) {
                                val label = roadNumber.ifBlank { sourceLabel.ifBlank { "NDW" } }
                                val dist = if (refLat != null && refLng != null) {
                                    metresBetween(refLat, refLng, anchorLat, anchorLng).toInt()
                                } else null
                                incidents += TrafficSpot(
                                    id = nextId++,
                                    kind = kind,
                                    text = label,
                                    source = "NDW Live",
                                    lat = anchorLat,
                                    lng = anchorLng,
                                    distanceM = dist,
                                    at = nowMs
                                )
                                if (polyPoints.size >= 2) {
                                    lines += LiveTrafficLine(
                                        id = sitId.ifEmpty { nextId.toString() },
                                        kind = kind,
                                        points = decimate(polyPoints, 24)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        parser.parse(stream, handler)
        return ParsedLiveFeed(incidents.take(80), lines.take(120))
    }

    internal fun mapKind(xsiType: String, causeType: String, managementType: String): TrafficKind? {
        val t = xsiType.substringAfter(':').lowercase()
        val cause = causeType.lowercase()
        val mgmt = managementType.lowercase()
        return when {
            "accident" in t || "accident" in cause -> TrafficKind.ACCIDENT
            "abnormaltraffic" in t || "congestion" in cause || "queue" in cause -> TrafficKind.JAM
            "vehicleobstruction" in t || "generalobstruction" in t || "animal" in t -> TrafficKind.HAZARD
            "roadclosed" in mgmt || "carriagewayclosed" in mgmt -> TrafficKind.CLOSURE
            "roadmaintenance" in cause -> TrafficKind.ROADWORKS
            "management" in t -> TrafficKind.ROADWORKS
            else -> null
        }
    }

    private fun parsePosList(text: String, out: MutableList<Pair<Double, Double>>) {
        val parts = text.trim().split(WHITESPACE)
        var i = 0
        while (i + 1 < parts.size) {
            val lat = parts[i].toDoubleOrNull()
            val lng = parts[i + 1].toDoubleOrNull()
            if (lat != null && lng != null && lat in -90.0..90.0 && lng in -180.0..180.0) {
                out += lat to lng
            }
            i += 2
        }
    }

    private fun decimate(pts: List<Pair<Double, Double>>, maxPts: Int): List<Pair<Double, Double>> {
        if (pts.size <= maxPts) return pts.toList()
        val step = (pts.size - 1).toDouble() / (maxPts - 1)
        return List(maxPts) { idx -> pts[(idx * step).toInt().coerceIn(0, pts.lastIndex)] }
    }

    private fun bearingTo(lat1: Double, lng1: Double, lat2: Double, lng2: Double): Double {
        val phi1 = Math.toRadians(lat1)
        val phi2 = Math.toRadians(lat2)
        val dLon = Math.toRadians(lng2 - lng1)
        val y = kotlin.math.sin(dLon) * kotlin.math.cos(phi2)
        val x = kotlin.math.cos(phi1) * kotlin.math.sin(phi2) -
            kotlin.math.sin(phi1) * kotlin.math.cos(phi2) * kotlin.math.cos(dLon)
        return (Math.toDegrees(kotlin.math.atan2(y, x)) + 360.0) % 360.0
    }

    private val WHITESPACE = Regex("\\s+")
}
