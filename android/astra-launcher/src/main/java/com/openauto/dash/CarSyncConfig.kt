package com.openauto.dash

import android.accounts.AccountManager
import android.content.Context
import android.content.Intent
import android.database.ContentObserver
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.widget.Toast
import com.openauto.dash.link.Destination
import com.openauto.dash.link.OpenMedia
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * Central Car Connect & Phone Sync settings for Astra.
 * Cleanly splits YouTube Cast, YouTube Music sync, Waze route sync,
 * auto-keyboard, calls, and "Choose profile" whitelisting.
 */
object CarSyncConfig {
    private const val PREFS = "car_connect_sync"
    private const val KEY_YT_CAST = "youtube_cast_sync"
    private const val KEY_YTM_SYNC = "ytmusic_app_sync"
    private const val KEY_WAZE_SYNC = "waze_route_sync"
    private const val KEY_AUTO_KEYBOARD = "auto_keyboard"
    private const val KEY_CALLS_UNIT = "calls_over_unit"

    private const val YT_PKG = "com.google.android.youtube"
    private const val YTM_PKG = "com.google.android.apps.youtube.music"

    private var lastMediaKey: String = ""
    private var lastMediaAt: Long = 0L
    private var lastSwitchedAccount: String = ""
    private var profileObserverStarted = false

    private fun prefs(context: Context) =
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    /**
     * The old way (Beta): the Link app sees what plays on the phone's YouTube / YouTube Music and opens
     * it here, kept in step. One switch for both, instead of the cast receiver ([YouTubeCast]).
     */
    fun nativeLinkSync(context: Context): Boolean = prefs(context).getBoolean("native_link_sync", false)
    fun setNativeLinkSync(context: Context, on: Boolean) {
        prefs(context).edit().putBoolean("native_link_sync", on).putBoolean(KEY_YT_CAST, on).putBoolean(KEY_YTM_SYNC, on).apply()
        if (on) YouTubeCast.stop() else YouTubeCast.start(context)
    }

    fun youtubeCastSync(context: Context): Boolean = prefs(context).getBoolean(KEY_YT_CAST, true)
    fun setYoutubeCastSync(context: Context, on: Boolean) = prefs(context).edit().putBoolean(KEY_YT_CAST, on).apply()

    fun ytMusicAppSync(context: Context): Boolean = prefs(context).getBoolean(KEY_YTM_SYNC, true)
    fun setYtMusicAppSync(context: Context, on: Boolean) = prefs(context).edit().putBoolean(KEY_YTM_SYNC, on).apply()

    fun wazeRouteSync(context: Context): Boolean = prefs(context).getBoolean(KEY_WAZE_SYNC, true)
    fun setWazeRouteSync(context: Context, on: Boolean) = prefs(context).edit().putBoolean(KEY_WAZE_SYNC, on).apply()

    fun autoKeyboard(context: Context): Boolean = prefs(context).getBoolean(KEY_AUTO_KEYBOARD, true)
    fun setAutoKeyboard(context: Context, on: Boolean) = prefs(context).edit().putBoolean(KEY_AUTO_KEYBOARD, on).apply()

    fun callsOverUnit(context: Context): Boolean = prefs(context).getBoolean(KEY_CALLS_UNIT, true)
    fun setCallsOverUnit(context: Context, on: Boolean) = prefs(context).edit().putBoolean(KEY_CALLS_UNIT, on).apply()

    fun activeProfileLabel(context: Context): String = activeProfile(context) ?: "Any paired phone"

    /** The phone the driver chose under "Choose profile" (the default one), or null when none is chosen. */
    fun activeProfile(context: Context): String? = PhoneProfiles.activeProfile(context)

    /**
     * Registers a phone connected via Astra / Car Connect into the shared
     * "Choose profile" list (`qf_known_profiles`), one entry per phone, the
     * newest: the Quick Settings tile, the unit's own profile screen and Astra
     * all read that one list ([PhoneProfiles]).
     */
    fun registerLinkedPhone(context: Context, deviceName: String, ipAddress: String = "") =
        PhoneProfiles.register(context, deviceName, ipAddress)

    fun googleAccountsOnUnit(context: Context): List<String> {
        val fromMgr = runCatching {
            AccountManager.get(context).getAccountsByType("com.google").map { it.name }.distinct()
        }.getOrDefault(emptyList())
        return fromMgr
    }

    fun googleAccountForProfile(context: Context, profileName: String): String {
        val saved = savedGoogleAccountForProfile(context, profileName)
        if (saved.isNotBlank()) return saved
        val firstWord = profileName.trim().split(' ', '_', '-').firstOrNull()?.lowercase().orEmpty()
        if (firstWord.length >= 3) {
            val matched = googleAccountsOnUnit(context).firstOrNull { it.lowercase().contains(firstWord) }
            if (!matched.isNullOrBlank()) return matched
        }
        return ""
    }

    /** The account the driver bound to a profile, as bound; empty when none was - a guess is not one. */
    fun savedGoogleAccountForProfile(context: Context, profileName: String): String =
        prefs(context).getString("yt_google_acct_${profileName.trim().lowercase()}", "").orEmpty().trim()

    fun setGoogleAccountForProfile(context: Context, profileName: String, email: String) {
        val key = "yt_google_acct_${profileName.trim().lowercase()}"
        // Unbinding forgets what was synced, so binding the same account again syncs it again.
        if (email.isBlank()) lastSwitchedAccount = ""
        prefs(context).edit().putString(key, email.trim()).apply()
        if (email.isNotBlank()) syncYouTubeAccountForProfile(context, profileName)
    }

    fun startProfileObserver(context: Context) {
        if (profileObserverStarted) return
        profileObserverStarted = true
        val appCtx = context.applicationContext
        runCatching {
            val uri = Settings.Global.getUriFor("qf_active_profile_name")
            appCtx.contentResolver.registerContentObserver(uri, false, object : ContentObserver(Handler(Looper.getMainLooper())) {
                override fun onChange(selfChange: Boolean) {
                    val active = activeProfileLabel(appCtx)
                    if (active != "Any paired phone") {
                        syncYouTubeAccountForProfile(appCtx, active)
                    }
                }
            })
        }
    }

    fun syncYouTubeAccountForProfile(context: Context, profileName: String) {
        val email = googleAccountForProfile(context, profileName)
        if (email.isBlank() || email == lastSwitchedAccount) return
        if (!PrivilegedShell.access.value.shell) return
        lastSwitchedAccount = email
        val safeEmail = email.replace("'", "").replace("\"", "").replace("&", "")
        syncScope.launch {
            val cmd = """
                for pkg in com.google.android.youtube com.google.android.apps.youtube.music; do
                  f="/data/data/${'$'}pkg/shared_prefs/youtube.xml"
                  if [ -f "${'$'}f" ]; then
                    if grep -q 'name="user_account"' "${'$'}f"; then
                      sed -i 's|<string name="user_account">[^<]*</string>|<string name="user_account">$safeEmail</string>|g' "${'$'}f"
                    else
                      sed -i 's|</map>|    <string name="user_account">$safeEmail</string>\n</map>|' "${'$'}f"
                    fi
                    sed -i 's|<boolean name="user_signed_out" value="true" />|<boolean name="user_signed_out" value="false" />|g' "${'$'}f"
                    am force-stop "${'$'}pkg" >/dev/null 2>&1 || true
                  fi
                done
            """.trimIndent()
            runCatching { DockShell.shell(context, cmd, 8L) }
        }
    }

    /**
     * [chosen]: the driver already picked this app over the other one playing (MediaChoice).
     * [fromCast]: cast to this screen from the phone's YouTube / YouTube Music ([YouTubeCast]).
     */
    fun handleOpenMedia(context: Context, msg: OpenMedia, chosen: Boolean = false, fromCast: Boolean = false) {
        val app = msg.app.lowercase()
        if (app.startsWith("control_")) {
            val media = CarMediaController.shared(context)
            val targetPkg = when (msg.url.lowercase()) {
                "ytmusic" -> YTM_PKG
                "youtube" -> YT_PKG
                else -> null
            }
            val handled = media.controlPackage(targetPkg, app, msg.positionMs)
            if (!handled && app != "control_seek") {
                val code = when (app) {
                    "control_pause" -> android.view.KeyEvent.KEYCODE_MEDIA_PAUSE
                    "control_play" -> android.view.KeyEvent.KEYCODE_MEDIA_PLAY
                    "control_next" -> android.view.KeyEvent.KEYCODE_MEDIA_NEXT
                    "control_prev" -> android.view.KeyEvent.KEYCODE_MEDIA_PREVIOUS
                    else -> return
                }
                val am = context.getSystemService(android.media.AudioManager::class.java) ?: return
                am.dispatchMediaKeyEvent(android.view.KeyEvent(android.view.KeyEvent.ACTION_DOWN, code))
                am.dispatchMediaKeyEvent(android.view.KeyEvent(android.view.KeyEvent.ACTION_UP, code))
            }
            syncScope.launch {
                delay(200L)
                withContext(Dispatchers.Main) { UnitRemote.status(context) }
            }
            return
        }
        val isYoutube = app == "youtube"
        val isYtMusic = app == "ytmusic"
        // the cast receiver replaces the Link app's own detection of what plays on the phone: with
        // it on, only a real cast (the phone's cast button) puts a video here
        if ((isYoutube || isYtMusic) && !fromCast && YouTubeCast.replacesMirroring(context)) return
        if (isYoutube && !fromCast && !youtubeCastSync(context)) return
        if (isYtMusic && !fromCast && !ytMusicAppSync(context)) return

        val query = listOf(msg.title, msg.artist).filter { it.isNotBlank() }.joinToString(" ").trim()
        if (query.isBlank() && msg.url.isBlank()) return

        val key = "$app|$query|${msg.url}"
        val now = System.currentTimeMillis()
        if (!chosen && key == lastMediaKey && now - lastMediaAt < 4_000L) return
        lastMediaKey = key
        lastMediaAt = now

        val targetPkg = if (isYtMusic) YTM_PKG else YT_PKG
        // YouTube while YouTube Music plays (or the other way round): ask first, never both at once
        if (!chosen && !MediaChoice.mayStart(context, targetPkg) { handleOpenMedia(context, msg, chosen = true, fromCast = fromCast) }) return
        // This very video is on the screen already, in the app this unit opened with it: opening
        // it again would restart it, buffer it again and take seconds. Put that player where the
        // phone is instead, and start it when it was paused: the cast then feels like one player.
        val media = CarMediaController.shared(context)
        // its video for the album cover (where the cover shows it)
        if (msg.url.isNotBlank()) AlbumVideo.castOpened(msg.title, msg.url)
        if (castAlreadyShown(media.shownPackage(), media.mediaState.value.title, targetPkg, msg.title)) {
            media.controlPackage(targetPkg, "control_play", msg.positionMs)
            syncScope.launch {
                delay(250L)
                withContext(Dispatchers.Main) { UnitRemote.status(context) }
            }
            return
        }
        val finalUrl = if (msg.url.isNotBlank() && msg.positionMs >= 3_000L && !msg.url.contains("t=")) {
            val sep = if (msg.url.contains("?")) "&" else "?"
            "${msg.url}${sep}t=${msg.positionMs / 1000L}"
        } else {
            msg.url
        }
        if (isYoutube && MediaMapStage.youtubeTheaterEnabled(context)) {
            MediaMapStage.openYouTube(context, url = finalUrl, query = query, title = msg.title)
            return
        }
        // The app already runs here (the cast is on, the next song came): the song goes to its player
        // through its media session, in the background. Opening the link again brought the app to
        // the front for every next song, over whatever the driver was looking at.
        if (media.playInBackground(targetPkg, finalUrl, query)) {
            syncAfterStart(context, media, targetPkg, msg.positionMs)
            return
        }
        val launchIntent = if (finalUrl.isNotBlank()) {
            Intent(Intent.ACTION_VIEW, Uri.parse(finalUrl)).apply {
                setPackage(targetPkg)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
        } else if (isYtMusic) {
            Intent("android.media.action.MEDIA_PLAY_FROM_SEARCH").apply {
                setPackage(YTM_PKG)
                putExtra(android.app.SearchManager.QUERY, query)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
        } else {
            Intent(Intent.ACTION_SEARCH).apply {
                setPackage(YT_PKG)
                putExtra(android.app.SearchManager.QUERY, query)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
        }

        val launched = runCatching { context.startActivity(launchIntent); true }.getOrDefault(false)
        if (launched) syncAfterStart(context, media, targetPkg, msg.positionMs)
        if (!launched && query.isNotBlank()) {
            val webUrl = if (isYtMusic) {
                "https://music.youtube.com/search?q=${Uri.encode(query)}"
            } else {
                "https://www.youtube.com/results?search_query=${Uri.encode(query)}"
            }
            runCatching {
                context.startActivity(
                    Intent(Intent.ACTION_VIEW, Uri.parse(webUrl)).apply {
                        setPackage(targetPkg)
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                )
            }.onFailure {
                runCatching {
                    context.startActivity(
                        Intent(Intent.ACTION_VIEW, Uri.parse(webUrl)).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        }
                    )
                }
            }
        }
    }

    /** After a start: the player put where the phone is, and playing (a few tries while it loads). */
    private fun syncAfterStart(context: Context, media: CarMediaController, targetPkg: String, positionMs: Long) {
        syncScope.launch {
            var synced = false
            repeat(10) {
                delay(500L)
                withContext(Dispatchers.Main) {
                    val posNow = media.positionMsFor(targetPkg)
                    if (positionMs >= 3_000L && kotlin.math.abs(posNow - positionMs) > CAST_SYNC_MS) {
                        media.controlPackage(targetPkg, "control_seek", positionMs)
                    }
                    if (media.controlPackage(targetPkg, "control_play")) synced = true
                }
                if (synced && it >= 2) return@launch
            }
            if (!synced) {
                val am = context.getSystemService(android.media.AudioManager::class.java) ?: return@launch
                am.dispatchMediaKeyEvent(android.view.KeyEvent(android.view.KeyEvent.ACTION_DOWN, android.view.KeyEvent.KEYCODE_MEDIA_PLAY))
                am.dispatchMediaKeyEvent(android.view.KeyEvent(android.view.KeyEvent.ACTION_UP, android.view.KeyEvent.KEYCODE_MEDIA_PLAY))
            }
        }
    }

    val openPairRequested = kotlinx.coroutines.flow.MutableStateFlow(false)
    val linkedQueue = kotlinx.coroutines.flow.MutableStateFlow<com.openauto.dash.link.MediaQueue?>(null)
    private val syncScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    fun handleWazeDestination(context: Context, msg: Destination) {
        if (!wazeRouteSync(context)) return
        val isPreview = msg.label.startsWith("PREVIEW:")
        syncScope.launch {
            if (!isPreview && PrivilegedShell.access.value.shell) {
                runCatching { DockShell.shell(context, "am force-stop com.waze", 5L) }
                delay(150)
            }
            withContext(Dispatchers.Main) {
                if (isPreview) {
                    val q = msg.query?.takeIf { it.isNotBlank() } ?: return@withContext
                    val previewIntent = Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("waze://?q=${Uri.encode(q)}&navigate=no")
                    ).apply {
                        setPackage("com.waze")
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    runCatching { context.startActivity(previewIntent) }
                } else {
                    NavHandoff.fromPhone(context, msg)
                }
            }
        }
    }

    fun handleWazeStop(context: Context) {
        if (!wazeRouteSync(context)) return
        syncScope.launch {
            if (PrivilegedShell.access.value.shell) {
                runCatching { DockShell.shell(context, "am force-stop com.waze", 5L) }
            }
            withContext(Dispatchers.Main) {
                runCatching {
                    context.startActivity(
                        Intent(context, MainActivity::class.java).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                        }
                    )
                }
            }
        }
    }
}

/** How far a cast's own player may drift from the phone's position before it is put right. */
internal const val CAST_SYNC_MS = 4_000L

/**
 * Whether the player the media tile shows already plays the video the phone is at: the cast
 * is up, and [CarSyncConfig.handleOpenMedia] may leave the app alone instead of opening the
 * video again (which restarts it, buffers it again and takes seconds).
 */
internal fun castAlreadyShown(shownPackage: String?, shownTitle: String?, targetPkg: String, title: String): Boolean =
    shownPackage == targetPkg && title.isNotBlank() && shownTitle?.trim().equals(title.trim(), ignoreCase = true)
