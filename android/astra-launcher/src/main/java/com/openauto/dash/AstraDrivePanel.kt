package com.openauto.dash

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.graphics.Color
import android.location.Location
import android.media.audiofx.Visualizer
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.View
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebResourceResponse
import android.webkit.WebResourceRequest
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView
import com.openauto.dash.link.TrafficKind
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Vehicle
import com.openauto.dash.vehicle.ignitionFlow
import com.openauto.dash.vehicle.reversingFlow
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.async
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import org.maplibre.geojson.Point
import org.maplibre.navigation.core.models.DirectionsRoute
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Astra Drive: the 3D navigation in the map tile (assets/astra3d/drive, built from
 * PA\08_3D_Scenes\astra-3d-drive). A MapLibre GL JS map with the Astra rig drawn into the same
 * WebGL context: close-in chase camera, the destination building in red with its house number,
 * lane arrows, traffic lights, Waze / Flitsmeister reports and the emergency-lane guide.
 *
 * One WebView for the whole app, kept while the tile comes and goes (the map, the car and the
 * shaders stay warm). Astra feeds it the GPS, its own route ([InAppNav]), the reports, the car's
 * signals and the music's bass; the page asks Astra to navigate when the driver searches in it.
 * Calls are queued per channel and only the newest of each is sent, and only while it is on screen.
 */
internal object AstraDrive {
    private const val TAG = "AstraDrive"
    const val URL = "file:///android_asset/astra3d/drive/drive.html"
    private const val PREFS = "astra_drive"

    // ---- settings ------------------------------------------------------------------------------

    val ENABLED = PrefKey.Bool("enabled", true)
    /** Sharpness: pixels per screen pixel (supersampling); the unit's 160 dpi screen needs 1.5 to look clean. */
    val QUALITY = PrefKey.FloatKey("sharpness", 1.5f)
    val MOTION_BLUR = PrefKey.FloatKey("motion_blur", 0.35f)
    val TRANSITION_MS = PrefKey.IntKey("transition_ms", 1600)
    val PITCH = PrefKey.IntKey("camera_pitch_v2", 70)
    val ZOOM = PrefKey.FloatKey("camera_zoom", 20.5f)
    val CAR_SCALE = PrefKey.FloatKey("car_scale", 2.2f)
    val PLATE = PrefKey.Text("plate", "MAXIMUS")
    val PAINT = PrefKey.Text("paint", "#0d1016")
    /** "astra" = dark red, brighter with height (the old map's look); else one colour. */
    val BUILDING_COLOR = PrefKey.Text("buildings", "astra")
    val ROUTE_COLOR = PrefKey.Text("route_color", "#f4f4f5")
    val MUSIC_LIGHTS = PrefKey.FloatKey("music_lights", 0.7f)
    val MAP_THEME = PrefKey.Text("map_theme", "astra")
    val MAP_MUSIC = PrefKey.FloatKey("map_music", 0f)
    /** Ad Astra: while music plays loud enough, the sky over the map opens into space. */
    val AD_ASTRA = PrefKey.Bool("ad_astra", false)
    /** Places (supermarket, fuel, food...) as icons on their buildings while driving; off = only when looking around. */
    val POI_ON_BUILDINGS = PrefKey.Bool("poi_on_buildings", false)
    /** 0..1: how readily music counts for Ad Astra (1 = soft music too, 0 = loud music only). */
    val AD_ASTRA_SENS = PrefKey.FloatKey("ad_astra_sens", 0.5f)
    val AMBIENT_MODE = PrefKey.Text("ambient_mode", "auto")
    val TRAFFIC_LIGHTS = PrefKey.Bool("traffic_lights", true)
    val REPORTS = PrefKey.Bool("reports", true)
    val EMERGENCY_GUIDE = PrefKey.Bool("emergency_guide", true)
    val STEER_INVERT = PrefKey.Bool("steer_invert", false)
    /** The parking hardware the car has: the scenes show only what is fitted. */
    val PDC_FRONT = PrefKey.Bool("pdc_front", true)
    val PDC_REAR = PrefKey.Bool("pdc_rear", true)
    val REAR_CAMERA = PrefKey.Bool("rear_camera", true)
    /** Open doors, an open belt and the engine switched off as full-screen scenes in the map, not as pop-ups. */
    val SCENES = PrefKey.Bool("scenes", true)

    private val _enabled = MutableStateFlow(true)
    /** Whether the map tile shows Astra Drive (else the flat MapLibre map). */
    val enabled: StateFlow<Boolean> = _enabled
    private val _changes = MutableStateFlow(0)
    /** Bumps on every settings change, for the settings page and the page's prefs. */
    val changes: StateFlow<Int> = _changes
    private var loaded = false
    private val _scenes = MutableStateFlow(true)
    private val _onScreen = MutableStateFlow(false)

    private val _mapView = MutableStateFlow("follow")
    /** The full map's view ('follow', 'explore', 'free'...): while one looks around, a swipe belongs to the map. */
    val mapView: StateFlow<String> = _mapView

    /**
     * Astra Drive is on screen and shows the doors / belt itself: the pop-ups ([DoorAlertOverlay],
     * [BeltAlertOverlay]) stay away. Only while the tile is really visible: with Waze or another
     * app in front they come as before.
     */
    val takesOverAlerts: StateFlow<Boolean> =
        combine(_enabled, _scenes, _onScreen) { on, scenes, shown -> on && scenes && shown }
            .stateIn(CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate), SharingStarted.Eagerly, false)

    /** A scene asked for from the settings (mode, args JSON), played over everything for [TEST_SCENE_MS]. */
    private val _test = MutableStateFlow<Pair<String, String?>?>(null)
    private var testJob: Job? = null
    private const val TEST_SCENE_MS = 9_000L

    /**
     * Plays one scene in the map tile to see it: it starts once the tile is on screen (the settings
     * close first), runs [TEST_SCENE_MS] and goes back to the map with the normal transition.
     */
    fun testScene(mode: String, argsJson: String? = null) {
        testJob?.cancel()
        _test.value = null
        testJob = scope.launch {
            _onScreen.first { it }
            delay(600) // the settings' closing animation first
            _test.value = mode to argsJson
            delay(TEST_SCENE_MS)
            _test.value = null
        }
    }

    fun prefs(context: Context): SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun load(context: Context) {
        if (loaded) return
        loaded = true
        // the only map: always on (the stored switch from before is not read any more)
        _enabled.value = true
        _scenes.value = prefs(context)[SCENES]
        // once: a plate or paint set on the map before they became one setting moves to the scenes'
        runCatching {
            val p = prefs(context)
            if (!p.contains(PLATE.name) && !p.contains(PAINT.name)) return@runCatching
            val style = Modal3DStyleDb.current(context)
            val oldPlate = p[PLATE]?.trim().orEmpty()
            val oldPaint = p[PAINT].orEmpty()
            if (oldPlate.isNotEmpty() && oldPlate != Modal3DStyle.DEFAULT_PLATE && style.plateText == Modal3DStyle.DEFAULT_PLATE) {
                Modal3DStyleDb.update(context) { it.copy(plateText = oldPlate) }
            }
            if (oldPaint.isNotEmpty() && oldPaint != "#0d1016" && style.carColorHex == "#0d1016") {
                Modal3DStyleDb.update(context) { it.copy(carColorHex = oldPaint) }
            }
            p.edit().remove(PLATE.name).remove(PAINT.name).apply()
        }
    }

    /**
     * The car's plate and paint are one setting for the whole car: the map's Astra and every 3D
     * scene (doors, belts, PDC) read them from [Modal3DStyleDb], so they can never differ.
     */
    fun plate(context: Context): String = Modal3DStyleDb.current(context).sanitizedPlate()
    fun paint(context: Context): String = Modal3DStyleDb.current(context).carColorHex

    /** The scenes' style changed (plate, paint): the map car follows. */
    internal fun carStyleChanged() {
        appContext?.let { queue("prefs", "AstraDrive.setPrefs(${prefsJson(it)})") }
    }

    fun <T> set(context: Context, key: PrefKey<T>, value: T) {
        if (key === PLATE) { Modal3DStyleDb.update(context) { it.copy(plateText = value as String) }; return }
        if (key === PAINT) { Modal3DStyleDb.update(context) { it.copy(carColorHex = value as String) }; return }
        prefs(context).edit().put(key, value).apply()

        if (key === SCENES) _scenes.value = value as Boolean
        _changes.value++
        if (key === MUSIC_LIGHTS || key === MAP_MUSIC || key === AD_ASTRA) {
            val p = prefs(context)
            if (wantsBeat(p)) {
                if (host != null) beat.start(context)
            } else {
                beat.stop()
            }
        }
        appContext?.let { queue("prefs", "AstraDrive.setPrefs(${prefsJson(it)})") }
    }

    /** Something listens to the music: the tail lights, the road glow or Ad Astra. */
    private fun wantsBeat(p: SharedPreferences): Boolean = p[MUSIC_LIGHTS] > 0.01f || p[MAP_MUSIC] > 0.01f || p[AD_ASTRA]

    private fun prefsJson(context: Context): String {
        val p = prefs(context)
        val zoom = p[ZOOM].toDouble()
        return JSONObject()
            .put("quality", p[QUALITY].toDouble())
            .put("motionBlur", p[MOTION_BLUR].toDouble())
            .put("transitionMs", p[TRANSITION_MS])
            .put("pitch", p[PITCH])
            .put("zoomSlow", zoom)
            .put("zoomFast", zoom - 1.0)
            .put("carScale", p[CAR_SCALE].toDouble())
            .put("plate", plate(context))
            .put("paint", paint(context))
            .put("buildingColor", p[BUILDING_COLOR] ?: "astra")
            .put("routeColor", p[ROUTE_COLOR] ?: "#f4f4f5")
            .put("musicLights", p[MUSIC_LIGHTS].toDouble())
            .put("mapTheme", p[MAP_THEME] ?: "astra")
            .put("mapMusic", p[MAP_MUSIC].toDouble())
            .put("adAstra", p[AD_ASTRA])
            .put("poiOnBuildings", p[POI_ON_BUILDINGS])
            .put("adAstraSens", p[AD_ASTRA_SENS].toDouble())
            .put("ambientMode", p[AMBIENT_MODE] ?: "auto")
            .put("trafficLights", p[TRAFFIC_LIGHTS])
            .put("showReports", p[REPORTS])
            .put("emergencyGuide", p[EMERGENCY_GUIDE])
            .put("language", runCatching { InAppNav.locale(context).language }.getOrDefault("nl"))
            .toString()
    }

    // ---- the WebView ---------------------------------------------------------------------------

    private val main = Handler(Looper.getMainLooper())
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private var appContext: Context? = null
    private var webView: WebView? = null
    private var host: FrameLayout? = null
    private var ready = false
    private var feedsStarted = false
    private val beat = Beat()

    /** Per channel the newest call; [sent] what the page already has (cleared when it loads again). */
    private val latest = LinkedHashMap<String, String>().apply {
        // the order they are sent in: prefs before anything is drawn, the route before its destination
        for (c in listOf("prefs", "frame", "location", "route", "destination", "reports", "emergency", "car", "scene", "climate")) put(c, "")
    }
    private val sent = HashMap<String, String>()

    /**
     * Every container that shows Astra Drive right now, the newest last. There is one map (one
     * WebView): the newest container has it, and when that one goes (the YouTube stage closing,
     * the GTA circle hiding) the map goes back to the one before it, so the home tile never stays
     * black and there is never a second, different map.
     */
    private val hosts = ArrayList<Pair<FrameLayout, String>>()

    /** [frame]: "full" (the tile, the stage) or "minimap" (the GTA circle: no buttons, no cards). */
    fun attach(container: FrameLayout, frame: String = "full") {
        hosts.removeAll { it.first === container }
        hosts.add(container to frame)
        show(container, frame)
    }

    private fun show(container: FrameLayout, frame: String) {
        val wv = ensureWebView(container.context)
        if (wv.parent !== container) {
            (wv.parent as? ViewGroup)?.removeView(wv)
            container.addView(wv, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        }
        host = container
        _onScreen.value = container.isShown && container.windowVisibility == View.VISIBLE
        wv.onResume()
        latest["frame"] = "AstraDrive.frame && AstraDrive.frame('$frame')"
        flush()
        val p = prefs(container.context)
        if (wantsBeat(p)) beat.start(container.context)
    }

    /** The tile's container really visible (window shown, not covered by another app's activity). */
    fun visibility(container: FrameLayout, visible: Boolean) {
        if (host === container || !visible) _onScreen.value = visible && host === container
    }

    fun detach(container: FrameLayout) {
        hosts.removeAll { it.first === container }
        if (host !== container) return
        // back to the container before it, when it is still there
        hosts.lastOrNull()?.let { (prev, frame) ->
            if (prev.isAttachedToWindow) { show(prev, frame); return }
        }
        host = null
        _onScreen.value = false
        beat.stop()
        webView?.let { wv ->
            if (wv.parent === container) container.removeView(wv)
            wv.onPause()
        }
    }

    /** Frees the map (100+ MB) when memory runs short and the tile is not on screen. */
    fun trimMemory(level: Int) {
        if (host == null && Astra3DStage.shouldTrimForLevel(level)) main.post { if (host == null) destroy("trimMemory $level") }
    }

    private fun destroy(why: String) {
        val wv = webView ?: return
        Log.i(TAG, "WebView released ($why)")
        webView = null
        ready = false
        sent.clear()
        (wv.parent as? ViewGroup)?.removeView(wv)
        runCatching { wv.destroy() }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun ensureWebView(context: Context): WebView {
        webView?.let { return it }
        val app = context.applicationContext
        appContext = app
        load(app)
        queue("prefs", "AstraDrive.setPrefs(${prefsJson(app)})")
        startFeeds()
        // debug builds: chrome://inspect over adb, to profile the page on the unit's own GPU
        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true)
        val wv = WebView(app).apply {
            setBackgroundColor(Color.BLACK)
            setLayerType(View.LAYER_TYPE_HARDWARE, null)
            // the search field needs Android focus and the keyboard (see Bridge.keyboard)
            isFocusable = true
            isFocusableInTouchMode = true
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            overScrollMode = View.OVER_SCROLL_NEVER
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            @Suppress("DEPRECATION")
            settings.allowFileAccessFromFileURLs = true
            settings.cacheMode = WebSettings.LOAD_DEFAULT
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            settings.setSupportZoom(false)
            settings.builtInZoomControls = false
            settings.displayZoomControls = false
            addJavascriptInterface(Bridge(), "AstraDriveHost")
            // two fingers on the map are a pinch for the map, not a swipe to the next page: the
            // pagers around it let go of the gesture (one finger still turns the pages)
            setOnTouchListener { v, e ->
                if (e.pointerCount >= 2) v.parent?.requestDisallowInterceptTouchEvent(true)
                false
            }
            webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(msg: ConsoleMessage): Boolean {
                    // the page's own lines come through Bridge.log; here only what went wrong
                    if (msg.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                        Log.d(TAG, "${msg.message()} (${msg.sourceId().substringAfterLast('/')}:${msg.lineNumber()})")
                    }
                    return true
                }
            }
            webViewClient = object : WebViewClient() {
                // the map server's style, tiles and fonts: kept on disk, so the map is there without internet
                override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest?): WebResourceResponse? =
                    request?.let { runCatching { DriveTileCache.intercept(app, it) }.getOrNull() }

                override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
                    ready = false
                    sent.clear()
                }

                override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                    Log.w(TAG, "render process gone (didCrash=${detail?.didCrash()})")
                    val again = host
                    destroy("renderProcessGone")
                    // on screen: start over at once, the next frame
                    if (again != null) main.post { if (host === again || host == null) attach(again) }
                    return true
                }
            }
        }
        webView = wv
        wv.loadUrl(URL)
        return wv
    }

    /** Called by the page (on its JS thread). */
    private class Bridge {
        @JavascriptInterface
        fun ready() {
            main.post { ready = true; sent.clear(); flush() }
        }

        /** The driver picked a place in the page's search bar: Astra routes and guides (voice, cluster). */
        @JavascriptInterface
        fun navigate(lat: Double, lon: Double, label: String?): Boolean {
            val context = appContext ?: return false
            val here = LocationFeed.location.value ?: return false
            scope.launch {
                val dest = Point.fromLngLat(lon, lat)
                val route = withContext(Dispatchers.IO) {
                    runCatching {
                        valhallaRoute(Point.fromLngLat(here.longitude, here.latitude), dest, InAppNav.locale(context).language)
                            .routes.firstOrNull()
                    }.onFailure { Log.w(TAG, "route failed", it) }.getOrNull()
                }
                val started = route != null && InAppNav.start(context, route, dest, label)
                if (!started) js("AstraDrive.toast(${JSONObject.quote("Geen route gevonden")})")
            }
            return true
        }

        /**
         * The search bar's places, fetched here (the page's own fetch is refused from file://).
         * Photon first (as-you-type, house numbers), Nominatim when Photon is down; the answer
         * goes back as Photon GeoJSON through AstraDrive.searchResults([id], json).
         */
        @JavascriptInterface
        fun search(id: Int, query: String?, lat: Double, lon: Double) {
            val q = query?.trim().orEmpty()
            if (q.length < 2) return
            scope.launch {
                val json = withContext(Dispatchers.IO) {
                    // nearby first (the nearest Albert Heijn, not the best known one): Nominatim within
                    // some 8 km, with each place's opening hours; then Photon's (addresses, further away)
                    val near = async { if (q.length >= 3) runCatching { nominatimNear(q, lat, lon) }.onFailure { Log.w(TAG, "near: ${it.message}") }.getOrNull() else null }
                    val wide = runCatching { photon(q, lat, lon) }
                        .recoverCatching { Log.w(TAG, "photon: ${it.message}"); nominatim(q, lat, lon) }
                        .onFailure { Log.w(TAG, "search failed: ${it.message}") }
                        .getOrNull()
                    mergeResults(near.await(), wide)
                }
                js("AstraDrive.searchResults($id,${JSONObject.quote(json ?: "")})")
            }
        }

        /**
         * OpenStreetMap's tags (opening hours) of up to 50 places, keys "N123", "W456": Nominatim's
         * lookup, answered through AstraDrive.osmResult([id], json) (its list, or "" when none came).
         */
        @JavascriptInterface
        fun osmLookup(id: Int, keys: String?) {
            val ids = keys.orEmpty().split(',').map { it.trim() }.filter { Regex("[NWR][0-9]+").matches(it) }.take(50)
            if (ids.isEmpty()) { js("AstraDrive.osmResult($id,\"\")"); return }
            scope.launch {
                val json = withContext(Dispatchers.IO) {
                    runCatching { nominatimPaced { httpGet("https://nominatim.openstreetmap.org/lookup?format=json&extratags=1&osm_ids=${ids.joinToString(",")}") } }
                        .onFailure { Log.w(TAG, "osm lookup: ${it.message}") }.getOrNull()
                }
                js("AstraDrive.osmResult($id,${JSONObject.quote(json ?: "")})")
            }
        }

        /** The page's search field got focus: the WebView takes Android focus and the keyboard comes up. */
        @JavascriptInterface
        fun keyboard(show: Boolean) {
            main.post {
                val wv = webView ?: return@post
                val imm = wv.context.getSystemService(Context.INPUT_METHOD_SERVICE) as android.view.inputmethod.InputMethodManager
                if (show) {
                    wv.requestFocus()
                    imm.showSoftInput(wv, android.view.inputmethod.InputMethodManager.SHOW_IMPLICIT)
                } else {
                    imm.hideSoftInputFromWindow(wv.windowToken, 0)
                }
            }
        }

        /** An Overpass (OpenStreetMap) query for the page: asked here, its answer through AstraDrive.overpassResult. */
        @JavascriptInterface
        fun overpass(id: Int, query: String?) {
            val q = query ?: return
            scope.launch {
                val json = withContext(Dispatchers.IO) { overpassPost(q) }
                js("AstraDrive.overpassResult($id,${JSONObject.quote(json ?: "")})")
            }
        }

        @JavascriptInterface
        fun view(v: String?) {
            _mapView.value = v ?: "follow"
        }

        @JavascriptInterface
        fun stop() {
            main.post { InAppNav.stop() }
        }

        @JavascriptInterface
        fun log(msg: String?) {
            Log.d(TAG, msg ?: "")
        }
    }

    private fun httpGet(url: String): String {
        val req = okhttp3.Request.Builder().url(url).header("User-Agent", OVERPASS_AGENT).build()
        Http.client.newCall(req).execute().use { r ->
            if (!r.isSuccessful) throw java.io.IOException("HTTP ${r.code}")
            return r.body?.string() ?: throw java.io.IOException("empty")
        }
    }

    private fun enc(s: String) = java.net.URLEncoder.encode(s, "UTF-8")

    /** The first Overpass server that answers [query], or null. */
    private fun overpassPost(query: String): String? {
        val client = Http.client.newBuilder().callTimeout(12, java.util.concurrent.TimeUnit.SECONDS).build()
        for (server in listOf("https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter")) {
            val body = okhttp3.FormBody.Builder().add("data", query).build()
            val req = okhttp3.Request.Builder().url(server).header("User-Agent", OVERPASS_AGENT).post(body).build()
            val got = runCatching {
                client.newCall(req).execute().use { r -> if (r.isSuccessful) r.body?.string() else null }
            }.onFailure { Log.w(TAG, "overpass $server: ${it.message}") }.getOrNull()
            if (!got.isNullOrBlank()) return got
        }
        return null
    }

    private fun photon(q: String, lat: Double, lon: Double): String =
        httpGet("https://photon.komoot.io/api/?q=${enc(q)}&lat=$lat&lon=$lon&limit=10&lang=default")

    /** Nominatim's answer in Photon's shape, so the page reads one format. */
    /** Nominatim asks for one request a second at most: the page's calls wait their turn. */
    private val nominatimLock = Any()
    @Volatile private var nominatimAt = 0L
    private fun <T> nominatimPaced(call: () -> T): T = synchronized(nominatimLock) {
        val wait = 1_100L - (android.os.SystemClock.elapsedRealtime() - nominatimAt)
        if (wait > 0) Thread.sleep(wait)
        try { call() } finally { nominatimAt = android.os.SystemClock.elapsedRealtime() }
    }

    /** Places called [q] within some 8 km of the car, nearest first, with their opening hours (Photon's shape). */
    private fun nominatimNear(q: String, lat: Double, lon: Double): String {
        val box = String.format(java.util.Locale.US, "%.4f,%.4f,%.4f,%.4f", lon - 0.12, lat + 0.075, lon + 0.12, lat - 0.075)
        val arr = JSONArray(nominatimPaced {
            httpGet("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&extratags=1&limit=15&viewbox=$box&bounded=1&q=${enc(q)}")
        })
        return photonShape(arr)
    }

    /** [near] (nearby, first) and [wide] together, each place once (by its OpenStreetMap id). */
    private fun mergeResults(near: String?, wide: String?): String? {
        if (near == null) return wide
        val out = JSONArray()
        val seen = HashSet<String>()
        for (src in listOf(near, wide)) {
            val feats = runCatching { JSONObject(src ?: return@runCatching null).optJSONArray("features") }.getOrNull() ?: continue
            for (i in 0 until feats.length()) {
                val f = feats.getJSONObject(i)
                val p = f.optJSONObject("properties") ?: continue
                val key = p.optString("osm_type") + p.optString("osm_id")
                if (key.length > 1 && !seen.add(key)) continue
                out.put(f)
            }
        }
        return JSONObject().put("type", "FeatureCollection").put("features", out).toString()
    }

    /** Nominatim's list as Photon's GeoJSON (what the page reads), with osm_type/osm_id and opening_hours. */
    private fun photonShape(arr: JSONArray): String {
        val features = JSONArray()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val a = o.optJSONObject("address") ?: JSONObject()
            val props = JSONObject()
                .put("name", o.optString("name").ifEmpty { o.optString("display_name").substringBefore(',') })
                .put("street", a.optString("road"))
                .put("housenumber", a.optString("house_number"))
                .put("postcode", a.optString("postcode"))
                .put("city", a.optString("city").ifEmpty { a.optString("town").ifEmpty { a.optString("village") } })
                .put("osm_type", when (o.optString("osm_type")) { "node" -> "N"; "way" -> "W"; "relation" -> "R"; else -> "" })
                .put("osm_id", o.optLong("osm_id"))
            o.optJSONObject("extratags")?.optString("opening_hours")?.takeIf { it.isNotBlank() }?.let { props.put("opening_hours", it) }
            features.put(
                JSONObject().put("type", "Feature").put("properties", props)
                    .put("geometry", JSONObject().put("type", "Point").put("coordinates", JSONArray().put(o.optString("lon").toDouble()).put(o.optString("lat").toDouble())))
            )
        }
        return JSONObject().put("type", "FeatureCollection").put("features", features).toString()
    }

    private fun nominatim(q: String, lat: Double, lon: Double): String {
        val box = String.format(java.util.Locale.US, "%.4f,%.4f,%.4f,%.4f", lon - 1.0, lat + 0.7, lon + 1.0, lat - 0.7)
        val arr = JSONArray(httpGet("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&viewbox=$box&bounded=0&q=${enc(q)}"))
        val features = JSONArray()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val a = o.optJSONObject("address") ?: JSONObject()
            val props = JSONObject()
                .put("name", o.optString("name").ifEmpty { o.optString("display_name").substringBefore(',') })
                .put("street", a.optString("road"))
                .put("housenumber", a.optString("house_number"))
                .put("postcode", a.optString("postcode"))
                .put("city", a.optString("city").ifEmpty { a.optString("town").ifEmpty { a.optString("village") } })
            features.put(
                JSONObject().put("type", "Feature").put("properties", props)
                    .put("geometry", JSONObject().put("type", "Point").put("coordinates", JSONArray().put(o.optString("lon").toDouble()).put(o.optString("lat").toDouble())))
            )
        }
        return JSONObject().put("type", "FeatureCollection").put("features", features).toString()
    }

    private fun queue(channel: String, call: String) {
        latest[channel] = call
        flush()
    }

    private fun flush() {
        val wv = webView ?: return
        if (!ready || host == null) return
        for ((channel, call) in latest) {
            if (call.isEmpty() || sent[channel] == call) continue
            sent[channel] = call
            wv.evaluateJavascript(call, null)
        }
    }

    private fun js(call: String) {
        if (ready && host != null) webView?.evaluateJavascript(call, null)
    }

    // ---- the feeds -----------------------------------------------------------------------------

    private fun startFeeds() {
        if (feedsStarted) return
        feedsStarted = true
        startSceneFeed()
        startClimateFeed()
        scope.launch {
            combine(LocationFeed.location, LocationFeed.headingDeg) { l, h -> l to h }.collect { (loc, tracked) ->
                if (loc == null) return@collect
                // where the car points: the tracked heading (kept while it stands, also over a restart), else the GPS's
                val heading = tracked?.toDouble()?.toString()
                    ?: if (loc.hasBearing() && loc.speed > 0.8f) loc.bearing.toDouble().toString() else "null"
                queue("location", "AstraDrive.location(${loc.latitude},${loc.longitude},$heading,${loc.speed})")
                updateEmergency(loc, TrafficReports.spots.value)
            }
        }
        scope.launch {
            var routeKey: DirectionsRoute? = null
            InAppNav.guidance.collect { g ->
                if (g == null || g.arrived) {
                    if (routeKey != null) {
                        routeKey = null
                        latest["destination"] = ""
                        sent.remove("destination")
                        queue("route", "AstraDrive.clearRoute()")
                    }
                    return@collect
                }
                if (g.route === routeKey) return@collect
                routeKey = g.route
                val geometry = g.route.geometry ?: return@collect
                queue("route", "AstraDrive.route(${JSONObject.quote(geometry)},${JSONObject.quote(stepsJson(g.route))})")
                val name = g.name.orEmpty()
                queue(
                    "destination",
                    "AstraDrive.destination(${g.destination.latitude()},${g.destination.longitude()},${JSONObject.quote(name)},${JSONObject.quote(houseNumber(name))})"
                )
            }
        }
        scope.launch {
            TrafficReports.spots.collect { spots ->
                val arr = JSONArray()
                for (s in spots) {
                    val lat = s.lat ?: continue
                    val lng = s.lng ?: continue
                    arr.put(JSONObject().put("lat", lat).put("lon", lng).put("kind", s.kind.name.lowercase()).put("label", s.text))
                }
                queue("reports", "AstraDrive.reports(${JSONObject.quote(arr.toString())})")
                LocationFeed.location.value?.let { updateEmergency(it, spots) }
            }
        }
        scope.launch {
            val bus = Vehicle.bus
            val flows: List<Flow<Any?>> = listOf(
                reversingFlow(),
                bus.value(K.HEADLIGHTS),
                bus.value(K.LIGHTS),
                bus.value(K.INDICATORS),
                bus.value(K.STEERING_ANGLE),
                bus.value(K.IGNITION),
                bus.value(K.DOORS),
                bus.value(K.DRIVER_BELT),
                bus.value(K.BRAKE),
                CarSim.state,
                TrafficTestDrive.active,
            )
            combine(flows) { it.toList() }.distinctUntilChanged().collect { v ->
                val ctx = appContext ?: return@collect
                val o = JSONObject().put("reverse", v[0] == true)
                val lights = (v[2] as? List<*>).orEmpty()
                o.put(
                    "headlights",
                    when {
                        CarLight.MAIN_BEAM in lights -> 1.45
                        v[1] == true || CarLight.DIPPED in lights -> 0.88
                        CarLight.SIDELIGHTS in lights -> 0.38
                        else -> 0.0
                    }
                )
                o.put("hazard", CarLight.HAZARD in lights)
                o.put("fogFront", CarLight.FRONT_FOG in lights).put("fogRear", CarLight.REAR_FOG in lights)
                val ind = v[3] as? com.openauto.dash.vehicle.Indicators
                o.put("turnLeft", ind?.left == true).put("turnRight", ind?.right == true)
                val wheel = v[4] as? Double
                if (wheel != null) {
                    // steering-wheel degrees to road-wheel degrees (Astra J: about 15.8 : 1), + = left
                    val sign = if (prefs(ctx)[STEER_INVERT]) -1 else 1
                    o.put("steerDeg", (max(-34.0, min(34.0, sign * wheel / 15.8)) * 10).roundToInt() / 10.0)
                } else {
                    o.put("steerDeg", JSONObject.NULL)
                }
                (v[5] as? Boolean)?.let { o.put("ignition", it) }
                (v[6] as? McuReader.DoorState)?.let { d ->
                    o.put("doors", JSONObject().put("fl", d.frontLeft).put("fr", d.frontRight).put("rl", d.rearLeft)
                        .put("rr", d.rearRight).put("tailgate", d.tailgate).put("bonnet", d.bonnet))
                }
                // what the car says about the driver's belt (absent: it says nothing): readable over DevTools
                (v[7] as? Boolean)?.let { o.put("beltOpen", it) }
                // the simulator or CAN deceleration on: its brake, and a SIM badge on the map
                (v[8] as? Boolean)?.let { o.put("brake", if (it) 1 else 0) }
                val simState = v[9] as? CarSim.State
                val simOn = simState?.on == true || TrafficTestDrive.isRunning
                o.put("sim", simOn)
                o.put("turnExplicit", simState?.on == true && simState.turn != CarSim.Turn.OFF)
                queue("car", "AstraDrive.car(${JSONObject.quote(o.toString())})")
            }
        }
    }

    /** A climate change (temperatures, fan, A/C) as a card over the map, while [ClimateOverlay] has one up. */
    private fun startClimateFeed() {
        scope.launch {
            ClimateOverlay.alert.collect { c ->
                if (c == null) { queue("climate", "AstraDrive.climate(null)"); return@collect }
                fun t(v: ClimateTemp): String = when (v) {
                    ClimateTemp.Low -> "LO"; ClimateTemp.High -> "HI"; ClimateTemp.None -> "–"
                    is ClimateTemp.Degrees -> if (v.value % 1f == 0f) "${v.value.toInt()}°" else String.format(java.util.Locale.US, "%.1f°", v.value)
                }
                val o = JSONObject().put("left", t(c.left)).put("right", if (c.dual) t(c.right) else JSONObject.NULL)
                    .put("fan", c.fan).put("ac", c.ac).put("auto", c.auto).put("recirc", c.recirculation)
                    .put("defrost", c.frontDefrost).put("on", c.power)
                queue("climate", "AstraDrive.climate(${JSONObject.quote(o.toString())})")
            }
        }
    }

    /**
     * Which full-screen scene the page shows, from the bus: the engine off, then reverse gear
     * (the rear view with the steering and the six sensor zones), then an open door, then an open
     * belt, then the parking sensors seeing something at walking pace; else the map.
     */
    private fun startSceneFeed() {
        scope.launch {
            val bus = Vehicle.bus
            val car = combine(reversingFlow(), bus.value(K.RADAR), bus.value(K.STEERING_ANGLE), bus.value(K.SPEED)) { r, radar, wheel, speed ->
                CarScene(r == true, radar as? Radar, wheel as? Double, (speed as? Number)?.toDouble())
            }.distinctUntilChanged()
            // the open belts as the scene's seats: the ones picked in a test (Astra Link), else the driver's
            val belts = BeltAlertOverlay.forScene.combine(Modal3DHost.beltTestSeats) { on, seats ->
                if (on) (seats ?: intArrayOf(1, 0, 0, 0, 0)).toList() else null
            }
            combine(DoorAlertOverlay.alert, belts, ignitionFlow(), _scenes, _test) { doors, belt, ignition, scenes, test ->
                listOf(doors, belt, ignition, scenes, test)
            }.combine(car) { a, c ->
                @Suppress("UNCHECKED_CAST")
                val test = a[4] as Pair<String, String?>?
                val doors = a[0] as McuReader.DoorState?
                val hw = parkingHardware()
                fun b(v: Boolean) = if (v) 1 else 0
                when {
                    test != null -> "AstraDrive.scene(${JSONObject.quote(test.first)}" + (test.second?.let { ",${JSONObject.quote(it)}" } ?: "") + ")"
                    a[3] != true -> "AstraDrive.scene('nav_drive')"
                    a[2] == false -> "AstraDrive.scene('shutdown')"
                    c.reverse && hw.camera -> {
                        val ctx = appContext
                        val sign = if (ctx != null && prefs(ctx)[STEER_INVERT]) -1 else 1
                        val steer = ((c.wheel ?: 0.0) * sign / 15.8 * 10).roundToInt().coerceIn(-340, 340)
                        val arr = JSONArray(listOf(steer) + pdcZones(c.radar) + listOf(1, 1, 1, 0, 1) + hw.ends)
                        "AstraDrive.scene('rearcam',${JSONObject.quote(JSONObject().put("rearcam", arr).toString())})"
                    }
                    // reversing without a camera: the rear sensors, if there are any
                    c.reverse && hw.rear ->
                        "AstraDrive.scene('pdc',${JSONObject.quote(JSONObject().put("pdc", JSONArray(pdcZones(c.radar) + hw.ends)).toString())})"
                    doors != null -> {
                        val d = JSONArray(listOf(b(doors.frontLeft), b(doors.frontRight), b(doors.rearLeft), b(doors.rearRight), b(doors.bonnet), b(doors.tailgate)))
                        "AstraDrive.scene('deuren',${JSONObject.quote(JSONObject().put("doors", d).toString())})"
                    }
                    a[1] is List<*> -> "AstraDrive.scene('gordels',${JSONObject.quote(JSONObject().put("seats", JSONArray(a[1] as List<*>)).toString())})"
                    (hw.front || hw.rear) && c.radar?.active == true && (c.speed ?: 0.0) < PDC_MAX_KMH ->
                        "AstraDrive.scene('pdc',${JSONObject.quote(JSONObject().put("pdc", JSONArray(pdcZones(c.radar) + hw.ends)).toString())})"
                    else -> "AstraDrive.scene('nav_drive')"
                }
            }.distinctUntilChanged().collect { queue("scene", it) }
        }
    }

    private data class CarScene(val reverse: Boolean, val radar: Radar?, val wheel: Double?, val speed: Double?)

    /** Above this the parking sensors' scene gives way to the map again. */
    private const val PDC_MAX_KMH = 12.0

    /**
     * The car's sensors as the scene's six zones and its side flag: front left/centre/right, rear
     * left/centre/right (each the closest of its two sensors), 3 = red (close), 2 = orange, 1 = green, 0 = nothing.
     */
    private class ParkingHardware(val front: Boolean, val rear: Boolean, val camera: Boolean) {
        /** The two "fitted" flags the scene's sensor array ends with. */
        val ends: List<Int> get() = listOf(if (front) 1 else 0, if (rear) 1 else 0)
    }

    private fun parkingHardware(): ParkingHardware {
        val ctx = appContext ?: return ParkingHardware(true, true, true)
        val p = prefs(ctx)
        return ParkingHardware(p[PDC_FRONT], p[PDC_REAR], p[REAR_CAMERA])
    }

    internal fun pdcZones(r: Radar?): List<Int> {
        if (r == null) return listOf(0, 0, 0, 0, 0, 0, 0)
        fun zone(l: List<Int?>, from: Int, to: Int): Int {
            val near = (from..to).mapNotNull { l.getOrNull(it) }.filter { it in 1..Radar.MAX_LEVEL }.minOrNull() ?: return 0
            return when { near <= 3 -> 3; near <= 6 -> 2; else -> 1 }
        }
        val sides = (r.left + r.right).any { it != null && it in 1..Radar.MAX_LEVEL }
        return listOf(zone(r.front, 0, 1), zone(r.front, 2, 3), zone(r.front, 4, 5), zone(r.rear, 0, 1), zone(r.rear, 2, 3), zone(r.rear, 4, 5), if (sides) 1 else 0)
    }

    /** An emergency vehicle reported within 1.5 km (ahead, or right behind us): the lane guide. */
    private var emergencyOn = false
    private fun updateEmergency(here: Location, spots: List<TrafficSpot>) {
        val near = spots.firstOrNull { s ->
            if (s.kind != TrafficKind.EMERGENCY || s.lat == null || s.lng == null) return@firstOrNull false
            val d = FloatArray(2)
            Location.distanceBetween(here.latitude, here.longitude, s.lat, s.lng, d)
            // only one that will pass the car: on the rest of the route (or, without one, on the
            // road straight ahead), or right beside it; not one on another street or route
            d[0] < 1500f && (d[0] < 80f || RouteCorridor.onMyWay(s.lat, s.lng))
        }
        if (near == null && !emergencyOn) return
        emergencyOn = near != null
        // NL / BE / DE: make way to the right; on a motorway the left lane goes left ("vrije baan")
        val motorway = here.speed > 22f
        val text = when {
            near == null -> ""
            motorway -> "Hulpdienst nadert: maak een vrije baan"
            else -> "Hulpdienst nadert: ga naar rechts"
        }
        queue("emergency", "AstraDrive.emergency(${near != null},'right',${JSONObject.quote(text)})")
    }

    /** The page's steps, OSRM-shaped: where each maneuver is, what it is, and its lanes. */
    private fun stepsJson(route: DirectionsRoute): String {
        val out = JSONArray()
        runCatching {
            for (leg in route.legs.orEmpty()) for (step in leg.steps.orEmpty()) {
                val m = step.maneuver
                val lanes = JSONArray()
                step.intersections?.firstOrNull()?.lanes?.forEach { l ->
                    lanes.put(JSONObject().put("indications", JSONArray(l.indications.orEmpty())).put("valid", l.valid == true))
                }
                out.put(
                    JSONObject()
                        .put("name", step.name ?: "")
                        .put("ref", step.ref ?: "")
                        .put(
                            "maneuver", JSONObject()
                                .put("location", JSONArray().put(m.location.longitude).put(m.location.latitude))
                                .put("type", m.type?.text ?: "turn")
                                .put("modifier", m.modifier?.text ?: JSONObject.NULL)
                                .put("instruction", m.instruction ?: "")
                        )
                        .put("intersections", JSONArray().put(JSONObject().put("lanes", lanes)))
                )
            }
        }.onFailure { Log.w(TAG, "steps", it) }
        return out.toString()
    }

    /** "Prinsengracht 263-A, Amsterdam" → "263-A": what the destination building shows. */
    internal fun houseNumber(label: String): String =
        Regex("""(?<![\d/])(\d{1,5}(?:\s?-?\s?[A-Za-z](?![A-Za-z]))?(?:-\d{1,4})?)\b""")
            .find(label.substringBefore(','))?.value?.replace(" ", "") ?: ""

    // ---- the music's bass, for the tail lights -------------------------------------------------

    /**
     * The output mix's low end (40–160 Hz), 0..1 against its own recent peak, about 20 times a second;
     * and how loud it plays overall (0..1, after the volume: soft at -60 dB, full at -10 dB), smoothed
     * (up in 0.3 s, down in 1.5 s), for Ad Astra's "music detection".
     */
    private class Beat {
        private var viz: Visualizer? = null
        private val peaks = floatArrayOf(1f, 1f, 1f)
        private val lastBands = FloatArray(3)
        private var last = 0f
        private var loud = 0f
        private var lastLoud = 0f
        private var lastAt = 0L
        private val rms = Visualizer.MeasurementPeakRms()
        private var warned = false

        fun start(context: Context) {
            if (viz != null) return
            if (context.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) return
            viz = runCatching {
                Visualizer(0).apply {
                    setCaptureSize(512)
                    // as played: the loudness follows the volume (the beat is against its own peak anyway)
                    runCatching { scalingMode = Visualizer.SCALING_MODE_AS_PLAYED }
                    runCatching { measurementMode = Visualizer.MEASUREMENT_MODE_PEAK_RMS }
                    setDataCaptureListener(object : Visualizer.OnDataCaptureListener {
                        override fun onWaveFormDataCapture(v: Visualizer?, w: ByteArray?, rate: Int) = Unit
                        override fun onFftDataCapture(v: Visualizer?, fft: ByteArray?, samplingRate: Int) {
                            if (fft != null) onFft(v, fft, samplingRate / 1000)
                        }
                    }, min(Visualizer.getMaxCaptureRate(), 20_000), false, true)
                    setEnabled(true)
                }
            }.onFailure { if (!warned) { warned = true; Log.w(TAG, "no visualizer: ${it.message}") } }.getOrNull()
        }

        fun stop() {
            viz?.let { runCatching { it.setEnabled(false); it.release() } }
            viz = null
            loud = 0f
            if (last > 0f || lastLoud > 0f) { last = 0f; lastLoud = 0f; main.post { js("AstraDrive.music(0, 0, 0, 0)") } }
        }

        private fun onFft(v: Visualizer?, fft: ByteArray, rateHz: Int) {
            val now = android.os.SystemClock.elapsedRealtime()
            val dt = if (lastAt == 0L) 0.05f else ((now - lastAt) / 1000f).coerceIn(0.01f, 0.5f)
            lastAt = now
            val mb = runCatching { if (v != null && v.getMeasurementPeakRms(rms) == Visualizer.SUCCESS) rms.mRms else -9600 }.getOrDefault(-9600)
            val target = ((mb + 6000f) / 5000f).coerceIn(0f, 1f)
            val tau = if (target > loud) 0.3f else 1.5f
            loud += (target - loud) * (1f - kotlin.math.exp(-dt / tau))
            // bin k is at k * rate / captureSize; real/imag pairs from index 2. Three bands, as a
            // visualizer shows them: the bass (40-160 Hz, the beat), the mids (300-2000 Hz) and the
            // highs (4-11 kHz), each against its own recent peak
            val n = fft.size / 2
            val binHz = rateHz.toFloat() / fft.size
            val e = FloatArray(3)
            val count = IntArray(3)
            for (k in 1 until n) {
                val f = k * binHz
                val band = when {
                    f in 40f..160f -> 0
                    f in 300f..2000f -> 1
                    f in 4000f..11000f -> 2
                    else -> -1
                }
                if (band < 0) { if (f > 11000f) break else continue }
                val re = fft[2 * k].toFloat()
                val im = fft[2 * k + 1].toFloat()
                e[band] += re * re + im * im
                count[band]++
            }
            if (count[0] == 0) return
            val out = FloatArray(3)
            for (i in 0..2) {
                if (count[i] == 0) continue
                val level = kotlin.math.sqrt(e[i] / count[i])
                peaks[i] = max(level, peaks[i] * 0.995f).coerceAtLeast(if (i == 0) 4f else 1.5f)
                out[i] = ((level / peaks[i] - 0.35f) / 0.65f).coerceIn(0f, 1f)
            }
            val b = out[0]
            if (abs(b - last) < 0.05f && abs(loud - lastLoud) < 0.02f &&
                abs(out[1] - lastBands[1]) < 0.06f && abs(out[2] - lastBands[2]) < 0.06f) return
            last = b
            lastLoud = loud
            lastBands[1] = out[1]; lastBands[2] = out[2]
            val r = { x: Float -> (x * 100).roundToInt() / 100.0 }
            main.post { js("AstraDrive.music(${r(b)}, ${r(loud)}, ${r(out[1])}, ${r(out[2])})") }
        }
    }
}

/** The map tile with Astra Drive in it; the WebView survives the tile (see [AstraDrive]). */
@Composable
internal fun AstraDrivePanel(modifier: Modifier = Modifier, frame: String = "full") {
    val context = LocalContext.current
    val container = remember {
        object : FrameLayout(context) {
            override fun onVisibilityAggregated(isVisible: Boolean) {
                super.onVisibilityAggregated(isVisible)
                AstraDrive.visibility(this, isVisible)
            }
        }.apply { setBackgroundColor(Color.BLACK) }
    }
    DisposableEffect(container) {
        AstraDrive.attach(container, frame)
        onDispose { AstraDrive.detach(container) }
    }
    // looking around on the map (double tap): a swipe up moves the map, it does not switch the screen
    val view by AstraDrive.mapView.collectAsState()
    androidx.compose.foundation.layout.Box(modifier.noHomeSwipe(frame == "full" && view != "follow")) {
        AndroidView(factory = { container }, modifier = Modifier.matchParentSize())
        // a test drive on the full map: its speed by hand, live (the car eases to it)
        if (frame == "full") TestDriveSpeed(Modifier.align(androidx.compose.ui.Alignment.BottomEnd))
        // the speed allowed here, at the left above the route's bar
        if (frame == "full") SpeedLimitSign(Modifier.align(androidx.compose.ui.Alignment.BottomStart).padding(start = 14.dp, bottom = 78.dp))
    }
}

/** While a test drive runs: − / now → target km/h / +, 10 km/h a tap. */
@Composable
private fun TestDriveSpeed(modifier: Modifier) {
    val running by TrafficTestDrive.active.collectAsState()
    if (!running) return
    val target by TrafficTestDrive.targetSpeedKmh.collectAsState()
    val now by TrafficTestDrive.currentSpeedKmh.collectAsState()
    val red = androidx.compose.ui.graphics.Color(0xFFFF1A12)
    val pill = androidx.compose.foundation.shape.RoundedCornerShape(50)
    androidx.compose.foundation.layout.Row(
        modifier
            .padding(end = 12.dp, bottom = 12.dp)
            .clip(pill)
            .background(androidx.compose.ui.graphics.Color(0xE6000000))
            .border(1.dp, red.copy(alpha = 0.55f), pill),
        verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
    ) {
        @Composable
        fun step(label: String, delta: Float) {
            androidx.compose.material3.Text(
                label, color = androidx.compose.ui.graphics.Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold,
                modifier = Modifier
                    .clickable { TrafficTestDrive.setTargetSpeed((target + delta).coerceIn(0f, TrafficTestDrive.MAX_TARGET_KMH)) }
                    .padding(horizontal = 18.dp, vertical = 8.dp),
            )
        }
        step("−", -10f)
        androidx.compose.material3.Text(
            "${now.roundToInt()} → ${target.roundToInt()} km/h",
            color = androidx.compose.ui.graphics.Color.White, fontSize = 14.sp, fontWeight = FontWeight.SemiBold,
        )
        step("+", 10f)
    }
}
