package com.openauto.dash

import android.content.Context
import android.net.wifi.WifiManager
import android.util.Log
import com.openauto.dash.link.OpenMedia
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
import kotlinx.coroutines.withContext
import okhttp3.FormBody
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import java.io.BufferedReader
import java.io.InputStreamReader
import java.net.DatagramPacket
import java.net.Inet4Address
import java.net.InetAddress
import java.net.InetSocketAddress
import java.net.MulticastSocket
import java.net.NetworkInterface
import java.net.ServerSocket
import java.net.Socket
import java.util.UUID
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicInteger

/**
 * The head unit as a screen YouTube and YouTube Music cast to, the way a smart TV is one: in the
 * phone's app, the cast button lists "Astra" (same Wi-Fi), or "Link with TV code" takes the code
 * shown in Astra's settings. What the phone casts plays here, in Astra's own YouTube / YouTube Music
 * player (as the phone's media used to, see [CarSyncConfig.handleOpenMedia]); play, pause, seek,
 * next and the volume of the phone's remote work, and the phone sees where it is.
 *
 * How (YouTube's DIAL + lounge protocol, see [YouTubeLounge] for its text):
 *  - SSDP on 239.255.255.250:1900 answers the phone's search with where this screen's description is,
 *  - a small HTTP server gives that description and the YouTube "app" with this screen's id; the
 *    phone starts it with a pairing code, which this screen registers with YouTube's lounge,
 *  - a lounge session (one long-held request) brings the phone's commands; answers go back on it.
 * Google's own Cast (the Chromecast protocol) needs a device certificate from Google: this is what
 * every non-Google TV does instead, and what the YouTube apps still speak.
 */
internal object YouTubeCast {
    private const val TAG = "YouTubeCast"
    private const val PREFS = "youtube_cast"
    private const val HTTP_PORT = 8008
    private const val SCREEN_NAME = "Astra"

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val http = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(0, TimeUnit.SECONDS) // the lounge holds its answers open for minutes
        .build()

    private var app: Context? = null
    private var jobs = mutableListOf<Job>()
    private var multicastLock: WifiManager.MulticastLock? = null

    @Volatile private var screenId = ""
    @Volatile private var deviceId = ""
    @Volatile private var loungeToken = ""
    @Volatile private var sid: String? = null
    @Volatile private var gsession: String? = null
    @Volatile private var aid = -1
    private val rid = AtomicInteger((Math.random() * 80_000).toInt() + 10_000)
    private val ofs = AtomicInteger(0)
    @Volatile private var rebind = false

    /** A phone is connected (its name), or null. */
    private val _remote = MutableStateFlow<String?>(null)
    val remote: StateFlow<String?> = _remote.asStateFlow()
    @Volatile private var musicRemote = false

    /** The TV code for "Link with TV code" (12 digits, a few minutes valid), or "" while there is none. */
    private val _code = MutableStateFlow("")
    val code: StateFlow<String> = _code.asStateFlow()

    /** What plays from the cast: the list, where in it. */
    @Volatile private var playing: YouTubeLounge.Play? = null
    @Volatile private var lastState = YouTubeLounge.STATE_IDLE

    /** On, unless switched off or the old phone sync is chosen instead ([CarSyncConfig.nativeLinkSync]). */
    fun enabled(context: Context): Boolean = prefs(context).getBoolean("on", true) && !CarSyncConfig.nativeLinkSync(context)
    fun setEnabled(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean("on", on).apply()
        if (on) start(context) else stop()
    }

    /**
     * The phone's own detection (the Link app opens what plays on the phone here) stays off while the
     * cast receiver is on: the cast replaces it. On again by turning the receiver off.
     */
    fun replacesMirroring(context: Context): Boolean = !CarSyncConfig.nativeLinkSync(context)

    private fun prefs(context: Context) = context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    @Synchronized
    fun start(context: Context) {
        if (jobs.isNotEmpty() || !enabled(context)) return
        val ctx = context.applicationContext
        app = ctx
        val p = prefs(ctx)
        deviceId = p.getString("device", null) ?: UUID.randomUUID().toString().also { p.edit().putString("device", it).apply() }
        runCatching {
            multicastLock = (ctx.getSystemService(Context.WIFI_SERVICE) as? WifiManager)
                ?.createMulticastLock("astra-cast")?.apply { setReferenceCounted(false); acquire() }
        }.onFailure { Log.w(TAG, "multicast lock: ${it.message}") }
        jobs += scope.launch { httpServer() }
        jobs += scope.launch { ssdp() }
        jobs += scope.launch { lounge(ctx) }
        jobs += scope.launch { reportState(ctx) }
        Log.i(TAG, "started (device $deviceId)")
    }

    @Synchronized
    fun stop() {
        jobs.forEach { it.cancel() }
        jobs.clear()
        runCatching { serverSocket?.close() }
        runCatching { ssdpSocket?.close() }
        runCatching { multicastLock?.release() }
        _remote.value = null
        _code.value = ""
    }

    // --- the lounge ------------------------------------------------------------------------------

    private suspend fun lounge(ctx: Context) {
        var backoff = 2_000L
        while (scope.isActive && jobs.isNotEmpty()) {
            try {
                ensureScreen(ctx)
                bind()
                backoff = 2_000L
                session(ctx)
            } catch (e: Exception) {
                if (e is kotlinx.coroutines.CancellationException) throw e
                Log.w(TAG, "lounge: ${e.message}")
            }
            sid = null; gsession = null
            delay(backoff)
            backoff = (backoff * 2).coerceAtMost(60_000L)
        }
    }

    /** This screen's id (kept) and a fresh lounge token for it. */
    private fun ensureScreen(ctx: Context) {
        val p = prefs(ctx)
        screenId = p.getString("screen", null).orEmpty()
        if (screenId.isEmpty()) {
            screenId = get("${YouTubeLounge.LOUNGE}/pairing/generate_screen_id").trim()
            require(screenId.length in 10..200) { "no screen id" }
            p.edit().putString("screen", screenId).apply()
        }
        val json = post("${YouTubeLounge.LOUNGE}/pairing/get_lounge_token_batch", FormBody.Builder().add("screen_ids", screenId).build())
        loungeToken = YouTubeLounge.loungeToken(json, screenId) ?: error("no lounge token")
    }

    private fun bindUrl(extra: String): String =
        "${YouTubeLounge.LOUNGE}/bc/bind?device=LOUNGE_SCREEN&theme=cl&capabilities=dsp%2Cmic%2Cdpa&mdxVersion=2" +
            "&VER=8&v=2&t=1&app=${YouTubeLounge.APP}&name=${YouTubeLounge.enc(SCREEN_NAME)}&id=$deviceId" +
            "&loungeIdToken=${YouTubeLounge.enc(loungeToken)}&zx=${zx()}$extra"

    private fun bind() {
        ofs.set(0)
        aid = -1
        val text = post(bindUrl("&RID=${rid.incrementAndGet()}&CVER=1"), "count=0".toRequestBody(FORM))
        val (msgs, _) = YouTubeLounge.parseChunks(text)
        val (s, g) = YouTubeLounge.sessionIds(msgs)
        sid = s ?: error("no session")
        gsession = g ?: error("no gsession")
        msgs.forEach { handle(it) }
        Log.i(TAG, "lounge bound")
        refreshCode()
    }

    /** The long-held request that brings the phone's commands, again and again. */
    private fun session(ctx: Context) {
        while (jobs.isNotEmpty() && !rebind) {
            val url = bindUrl("&RID=rpc&SID=${sid}&gsessionid=${YouTubeLounge.enc(gsession.orEmpty())}&AID=$aid&CI=0&TYPE=xmlhttp")
            http.newCall(Request.Builder().url(url).build()).execute().use { resp ->
                if (resp.code == 400 || resp.code == 404 || resp.code == 410) error("session gone (${resp.code})")
                if (!resp.isSuccessful) error("bind ${resp.code}")
                val reader = BufferedReader(InputStreamReader(resp.body!!.byteStream(), Charsets.UTF_8))
                val buf = CharArray(4096)
                var pending = ""
                while (true) {
                    val n = reader.read(buf)
                    if (n < 0) break
                    val (msgs, rest) = YouTubeLounge.parseChunks(pending + String(buf, 0, n))
                    pending = rest
                    msgs.forEach { runCatching { handle(it) }.onFailure { e -> Log.w(TAG, "handle ${it.command}: ${e.message}") } }
                    if (rebind) break
                }
            }
        }
        rebind = false
    }

    private fun handle(m: YouTubeLounge.Message) {
        if (m.index > aid) aid = m.index
        val ctx = app ?: return
        when (m.command) {
            "remoteConnected" -> {
                _remote.value = m.args["name"]?.takeIf { it.isNotBlank() } ?: "telefoon"
                musicRemote = YouTubeLounge.isMusicRemote(m.args)
                Log.i(TAG, "remote connected: ${_remote.value} (music=$musicRemote)")
                sendNowPlaying(ctx)
            }
            "remoteDisconnected" -> { _remote.value = null; refreshCode() }
            "loungeStatus" -> {
                // the devices in the lounge: a phone among them is connected
                val devices = m.args["devices"].orEmpty()
                if ("REMOTE_CONTROL" in devices && _remote.value == null) {
                    _remote.value = Regex("\"name\":\"([^\"]+)\"").findAll(devices).map { it.groupValues[1] }.firstOrNull { it != SCREEN_NAME } ?: "telefoon"
                    musicRemote = "music" in devices.lowercase()
                }
            }
            "getNowPlaying" -> sendNowPlaying(ctx)
            "getDiscoveryDeviceId" -> send("discoveryDeviceId" to mapOf("deviceId" to deviceId))
            "setPlaylist", "setVideo" -> YouTubeLounge.play(m)?.let { open(ctx, it) }
            "updatePlaylist" -> YouTubeLounge.play(m)?.let { p -> playing = playing?.copy(videoIds = p.videoIds) ?: p }
            "play" -> control(ctx, "control_play")
            "pause" -> control(ctx, "control_pause")
            "seekTo" -> control(ctx, "control_seek", ((m.args["newTime"]?.toDoubleOrNull() ?: 0.0) * 1000).toLong())
            "next" -> step(ctx, +1)
            "previous" -> step(ctx, -1)
            "stopVideo" -> { control(ctx, "control_pause"); playing = null; send("nowPlaying" to emptyMap()) }
            "setVolume" -> m.args["volume"]?.toIntOrNull()?.let { setVolume(ctx, it) }
            "getVolume" -> send("onVolumeChanged" to mapOf("volume" to volume(ctx).toString(), "muted" to "false"))
            "noop", "c", "S", "playlistModified", "onUserActivity", "dpa", "getSubtitlesTrack" -> Unit
            else -> Log.d(TAG, "lounge: ${m.command} ${m.args}")
        }
    }

    // --- playing ---------------------------------------------------------------------------------

    private fun pkg(): String = if (musicRemote) MediaChoice.YT_MUSIC else MediaChoice.YOUTUBE

    private fun open(ctx: Context, p: YouTubeLounge.Play) {
        playing = p
        lastState = YouTubeLounge.STATE_LOADING
        val url = if (musicRemote) "https://music.youtube.com/watch?v=${p.videoId}" else "https://www.youtube.com/watch?v=${p.videoId}"
        val msg = OpenMedia(app = if (musicRemote) "ytmusic" else "youtube", title = "", url = url, positionMs = (p.startSec * 1000).toLong())
        scope.launch(Dispatchers.Main) { CarSyncConfig.handleOpenMedia(ctx, msg, fromCast = true) }
        send("nowPlaying" to YouTubeLounge.nowPlaying(p.videoId, p.listId, p.index, p.startSec, 0.0, YouTubeLounge.STATE_LOADING))
        send("onHasPreviousNextChanged" to mapOf("hasNext" to (p.index < p.videoIds.size - 1).toString(), "hasPrevious" to (p.index > 0).toString()))
    }

    private fun step(ctx: Context, d: Int) {
        val p = playing ?: return control(ctx, if (d > 0) "control_next" else "control_prev")
        val i = p.index + d
        if (i !in p.videoIds.indices) return
        open(ctx, p.copy(videoId = p.videoIds[i], index = i, startSec = 0.0))
    }

    private fun control(ctx: Context, action: String, posMs: Long = 0L) {
        scope.launch(Dispatchers.Main) { CarMediaController.shared(ctx).controlPackage(pkg(), action, posMs) }
    }

    private fun setVolume(ctx: Context, percent: Int) {
        val am = ctx.getSystemService(android.media.AudioManager::class.java) ?: return
        val max = am.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC)
        runCatching { am.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, (percent.coerceIn(0, 100) * max + 50) / 100, 0) }
        send("onVolumeChanged" to mapOf("volume" to percent.toString(), "muted" to "false"))
    }

    private fun volume(ctx: Context): Int {
        val am = ctx.getSystemService(android.media.AudioManager::class.java) ?: return 50
        val max = am.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC).coerceAtLeast(1)
        return am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC) * 100 / max
    }

    /** Where the player is, for the phone's remote: on every change, and every few seconds while it plays. */
    private suspend fun reportState(ctx: Context) {
        var lastSent = 0L
        while (scope.isActive) {
            delay(1_000L)
            val p = playing ?: continue
            if (sid == null) continue
            val c = CarMediaController.shared(ctx)
            val st = c.mediaState.value
            val ours = st.packageName == pkg()
            val state = when {
                !ours -> YouTubeLounge.STATE_LOADING
                c.isPlaying(pkg()) -> YouTubeLounge.STATE_PLAYING
                else -> YouTubeLounge.STATE_PAUSED
            }
            val now = System.currentTimeMillis()
            if (state != lastState || (state == YouTubeLounge.STATE_PLAYING && now - lastSent > 5_000L)) {
                lastState = state
                lastSent = now
                val sec = c.positionMsFor(pkg()) / 1000.0
                val dur = (if (ours) st.durationMs else 0L) / 1000.0
                send("onStateChange" to YouTubeLounge.stateChange(sec, dur, state))
                // the phone's track went on by itself (autoplay in the app): tell it which one
                if (ours && st.mediaId.length == 11 && st.mediaId != p.videoId) {
                    playing = p.copy(videoId = st.mediaId)
                    sendNowPlaying(ctx)
                }
            }
        }
    }

    private fun sendNowPlaying(ctx: Context) {
        val p = playing ?: return send("nowPlaying" to emptyMap())
        val c = CarMediaController.shared(ctx)
        val sec = c.positionMsFor(pkg()) / 1000.0
        send("nowPlaying" to YouTubeLounge.nowPlaying(p.videoId, p.listId, p.index, sec, c.mediaState.value.durationMs / 1000.0, lastState))
    }

    private fun send(vararg msgs: Pair<String, Map<String, String>>) {
        val s = sid ?: return
        val g = gsession ?: return
        scope.launch {
            runCatching {
                val body = YouTubeLounge.form(ofs.getAndAdd(msgs.size), msgs.toList())
                post(bindUrl("&RID=${rid.incrementAndGet()}&SID=$s&gsessionid=${YouTubeLounge.enc(g)}&AID=$aid"), body.toRequestBody(FORM))
            }.onFailure { Log.w(TAG, "send ${msgs.firstOrNull()?.first}: ${it.message}") }
        }
    }

    /** A new TV code (for "Link with TV code"); one lasts minutes, the settings ask again while open. */
    fun refreshCode() {
        if (loungeToken.isEmpty() || screenId.isEmpty()) return
        scope.launch {
            runCatching {
                val code = post(
                    "${YouTubeLounge.LOUNGE}/pairing/get_pairing_code?ctx=pair",
                    FormBody.Builder().add("access_type", "permanent").add("app", APP_NAME).add("lounge_token", loungeToken)
                        .add("screen_id", screenId).add("screen_name", SCREEN_NAME).add("device_id", deviceId).build()
                ).trim()
                if (code.length in 8..16 && code.all { it.isDigit() }) { _code.value = code; Log.i(TAG, "tv code ready") }
                else Log.w(TAG, "tv code: unexpected answer (${code.length} chars)")
            }.onFailure { Log.w(TAG, "tv code: ${it.message}") }
        }
    }

    /** A phone that found this screen on the network started "the YouTube app" here with this code. */
    private fun registerPairing(pairingCode: String) {
        scope.launch {
            runCatching {
                post(
                    "${YouTubeLounge.LOUNGE}/pairing/register_pairing_code",
                    FormBody.Builder().add("access_type", "permanent").add("app", APP_NAME).add("pairing_code", pairingCode)
                        .add("screen_id", screenId).add("screen_name", SCREEN_NAME).add("device_id", deviceId).build()
                )
                Log.i(TAG, "pairing registered")
            }.onFailure { Log.w(TAG, "pairing: ${it.message}") }
        }
    }

    private const val APP_NAME = "Astra"
    private val FORM = "application/x-www-form-urlencoded".toMediaType()

    private fun get(url: String): String = http.newCall(Request.Builder().url(url).build()).execute().use {
        if (!it.isSuccessful) error("GET ${it.code}")
        it.body?.string().orEmpty()
    }

    private fun post(url: String, body: okhttp3.RequestBody): String =
        http.newBuilder().readTimeout(20, TimeUnit.SECONDS).build()
            .newCall(Request.Builder().url(url).post(body).build()).execute().use {
                if (!it.isSuccessful) error("POST ${url.substringBefore('?').substringAfterLast('/')} ${it.code}")
                it.body?.string().orEmpty()
            }

    private fun zx(): String = (1..12).map { "abcdefghijklmnopqrstuvwxyz0123456789".random() }.joinToString("")

    // --- DIAL: found on the network --------------------------------------------------------------

    @Volatile private var serverSocket: ServerSocket? = null
    @Volatile private var ssdpSocket: MulticastSocket? = null

    private fun localIp(): String? = runCatching {
        NetworkInterface.getNetworkInterfaces().toList()
            .filter { it.isUp && !it.isLoopback }
            .sortedBy { if (it.name.startsWith("wlan") || it.name.startsWith("ap")) 0 else 1 }
            .flatMap { it.inetAddresses.toList() }
            .firstOrNull { it is Inet4Address && it.isSiteLocalAddress }?.hostAddress
    }.getOrNull()

    private suspend fun httpServer() {
        val server = ServerSocket()
        server.reuseAddress = true
        try {
            server.bind(InetSocketAddress(HTTP_PORT))
        } catch (e: Exception) {
            Log.w(TAG, "http port $HTTP_PORT: ${e.message}")
            return
        }
        serverSocket = server
        while (scope.isActive && !server.isClosed) {
            val s = runCatching { server.accept() }.getOrNull() ?: break
            scope.launch { runCatching { s.use { serve(it) } } }
        }
    }

    private fun serve(s: Socket) {
        s.soTimeout = 5_000
        val input = s.getInputStream().bufferedReader(Charsets.UTF_8)
        val line = input.readLine() ?: return
        val (method, path) = line.split(' ').let { (it.getOrNull(0) ?: "") to (it.getOrNull(1) ?: "/") }
        var length = 0
        while (true) {
            val h = input.readLine() ?: break
            if (h.isEmpty()) break
            if (h.startsWith("Content-Length:", ignoreCase = true)) length = h.substringAfter(':').trim().toIntOrNull() ?: 0
        }
        val body = if (length > 0) CharArray(length.coerceAtMost(64_000)).let { b -> val n = input.read(b); if (n > 0) String(b, 0, n) else "" } else ""
        val ip = localIp() ?: s.localAddress.hostAddress
        val base = "http://$ip:$HTTP_PORT"
        val out = s.getOutputStream()
        fun reply(code: String, type: String?, text: String, extra: String = "") {
            val bytes = text.toByteArray(Charsets.UTF_8)
            val head = "HTTP/1.1 $code\r\n" + (if (type != null) "Content-Type: $type\r\n" else "") +
                "Content-Length: ${bytes.size}\r\nAccess-Control-Allow-Origin: *\r\nConnection: close\r\n$extra\r\n"
            out.write(head.toByteArray(Charsets.UTF_8)); out.write(bytes); out.flush()
        }
        when {
            method == "GET" && path.startsWith("/dd.xml") ->
                reply("200 OK", "application/xml; charset=utf-8", YouTubeLounge.deviceDescription(SCREEN_NAME, deviceId), "Application-URL: $base/apps/\r\n")
            method == "GET" && path.startsWith("/apps/YouTube") ->
                reply("200 OK", "application/xml; charset=utf-8", YouTubeLounge.appStatus(sid != null, screenId, deviceId, loungeToken))
            method == "POST" && path.startsWith("/apps/YouTube") -> {
                YouTubeLounge.parseForm(body)["pairingCode"]?.takeIf { it.isNotBlank() }?.let { registerPairing(it) }
                reply("201 Created", null, "", "Location: $base/apps/YouTube/run\r\n")
            }
            method == "DELETE" && path.startsWith("/apps/YouTube") -> {
                app?.let { control(it, "control_pause") }
                reply("200 OK", null, "")
            }
            else -> reply("404 Not Found", null, "")
        }
    }

    private suspend fun ssdp() {
        val group = InetAddress.getByName("239.255.255.250")
        val sock = try {
            MulticastSocket(null).apply { reuseAddress = true; bind(InetSocketAddress(1900)); joinGroup(group) }
        } catch (e: Exception) {
            Log.w(TAG, "ssdp: ${e.message}")
            return
        }
        ssdpSocket = sock
        val buf = ByteArray(2048)
        while (scope.isActive && !sock.isClosed) {
            val pkt = DatagramPacket(buf, buf.size)
            if (runCatching { sock.receive(pkt) }.isFailure) break
            val text = String(pkt.data, 0, pkt.length, Charsets.UTF_8)
            if (!YouTubeLounge.answersSearch(text)) continue
            val ip = localIp() ?: continue
            val reply = YouTubeLounge.ssdpReply("http://$ip:$HTTP_PORT/dd.xml", deviceId).toByteArray(Charsets.UTF_8)
            runCatching { sock.send(DatagramPacket(reply, reply.size, pkt.address, pkt.port)) }
        }
    }
}
