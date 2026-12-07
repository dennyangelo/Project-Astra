package com.openauto.dash

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ComponentCallbacks2
import android.content.Context
import android.content.ContextWrapper
import android.graphics.Color
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import kotlin.math.abs

/**
 * Shared single-instance Three.js stage backed by one persistent offscreen-pausable WebView.
 *
 * Replaces 4 heavyweight WebView/JS instances (door, seatbelt, PDC, and home showcase) with one
 * pre-warmed `astra3d/stage.html` asset where the Opel Astra J rig stays GPU-resident and switches
 * instantaneously via `window.__mode(...)` while pausing `requestAnimationFrame` offscreen.
 */
internal object Astra3DStage {

    private const val TAG = "Astra3DStage"
    internal const val STAGE_ASSET_URL = "file:///android_asset/astra3d/stage.html"

    enum class Mode(val jsName: String) {
        DOOR("door"),
        BELT("belt"),
        PDC("pdc"),
        SHOWCASE("showcase"),
        REARCAM("rearcam"),
    }

    enum class Priority(val rank: Int) {
        HOME(1),
        EMBEDDED(2),
        MODAL(3),
    }

    internal data class Registration(
        val token: Long,
        val priority: Priority,
        val mode: Mode,
        val args: List<Int>,
        val styleJson: String?,
        val active: Boolean,
        val seq: Long,
    )

    internal class StageArbitrator {
        private val entries = LinkedHashMap<Long, Registration>()
        private var nextSeq = 1L

        fun upsert(
            token: Long,
            priority: Priority,
            mode: Mode,
            args: List<Int>,
            styleJson: String?,
            active: Boolean,
        ) {
            entries[token] = Registration(
                token = token,
                priority = priority,
                mode = mode,
                args = args,
                styleJson = styleJson,
                active = active,
                seq = nextSeq++,
            )
        }

        fun remove(token: Long): Registration? = entries.remove(token)

        fun resolveActive(): Registration? =
            entries.values
                .asSequence()
                .filter { it.active }
                .maxWithOrNull(compareBy<Registration> { it.priority.rank }.thenBy { it.seq })

        fun activeCount(): Int = entries.values.count { it.active }

        fun clear() {
            entries.clear()
        }
    }

    internal object JsBuilder {
        fun buildModeCall(mode: Mode, args: List<Int>): String {
            val payload = when (mode) {
                Mode.DOOR, Mode.SHOWCASE -> "{doors:${formatIntArray(padArgs(args, 6))}}"
                Mode.BELT -> "{seats:${formatIntArray(padArgs(args, 5))}}"
                Mode.PDC -> "{pdc:${formatIntArray(padArgs(args, 7))}}"
                Mode.REARCAM -> "{rearcam:${formatIntArray(padArgs(args, 13))}}"
            }
            return "window.__mode('${mode.jsName}',$payload)"
        }

        fun buildUpdateCall(mode: Mode, args: List<Int>): String = when (mode) {
            Mode.DOOR, Mode.SHOWCASE -> {
                val a = padArgs(args, 6)
                "window.__setDoors(${a[0]},${a[1]},${a[2]},${a[3]},${a[4]},${a[5]})"
            }
            Mode.BELT -> {
                val a = padArgs(args, 5)
                "window.__setSeatbelts(${a[0]},${a[1]},${a[2]},${a[3]},${a[4]})"
            }
            Mode.PDC -> {
                val a = padArgs(args, 7)
                "window.__setPdc(${a.joinToString(",")})"
            }
            Mode.REARCAM -> {
                val a = padArgs(args, 13)
                "window.__setRearCam(${a.joinToString(",")})"
            }
        }

        fun buildPauseCall(paused: Boolean): String = "window.__setPaused($paused)"

        fun buildPlayEnterCall(): String = "window.__playEnter()"

        fun buildStyleCall(styleJson: String): String = "window.__setStyle($styleJson)"

        /**
         * [args] padded with zeros to [size]; anything past it (the parking "fitted" flags) is
         * passed on as given, and left out when not given (the stage then keeps both ends).
         */
        private fun padArgs(args: List<Int>, size: Int): IntArray =
            IntArray(maxOf(size, args.size)) { i -> if (i < args.size) args[i] else 0 }

        private fun formatIntArray(arr: IntArray): String =
            arr.joinToString(prefix = "[", postfix = "]", separator = ",")
    }

    internal fun shouldTrimForLevel(level: Int): Boolean =
        level == ComponentCallbacks2.TRIM_MEMORY_RUNNING_CRITICAL ||
            level >= ComponentCallbacks2.TRIM_MEMORY_MODERATE

    private data class SlotBinding(
        val container: FrameLayout,
        var playEnterOnAttach: Boolean,
        var onDismiss: (() -> Unit)?,
    )

    private val mainHandler = Handler(Looper.getMainLooper())
    private val arbitrator = StageArbitrator()
    private val bindings = LinkedHashMap<Long, SlotBinding>()

    private var nextToken = 1L
    private var appContext: Context? = null
    private var webView: WebView? = null
    private var pageReady = false
    private var warmHostView: FrameLayout? = null
    private var attachedToken: Long? = null
    private var lastAppliedMode: Mode? = null
    private var lastAppliedArgs: List<Int>? = null
    private var lastAppliedStyleJson: String? = null
    private var isPausedInJs = true
    private var currentTapDismiss: (() -> Unit)? = null
    private var pendingTrimWhenIdle = false
    @Volatile private var bridgeSnapshotJson: String = """{"paused":true,"mode":"showcase","args":[0,0,0,0,0,0]}"""

    /**
     * Pre-warms the shared 3D WebView once offscreen so WebGL shaders and the Opel Astra J rig
     * are already compiled before the first alert or Home tile needs them. Safe to call repeatedly.
     */
    @JvmStatic
    fun warmUp(context: Context) {
        val app = context.applicationContext
        appContext = app
        runOnMain {
            if (webView != null) return@runOnMain
            val startMs = SystemClock.elapsedRealtime()
            val wv = ensureWebView(app)
            if (arbitrator.resolveActive() == null) {
                // Defer offscreen attach to the next frame so Chromium init doesn't stack layout work onto the same vsync.
                mainHandler.post {
                    val cur = webView ?: return@post
                    if (arbitrator.resolveActive() == null) {
                        attachWarmHostIfPossible(context, cur)
                    }
                }
            }
            Log.d(TAG, "warmUp scheduled in ${SystemClock.elapsedRealtime() - startMs}ms")
        }
    }

    /**
     * Releases the cached offscreen WebView under severe memory pressure once no 3D surface is active.
     */
    @JvmStatic
    fun trimMemory(level: Int) {
        if (!shouldTrimForLevel(level)) return
        runOnMain {
            if (arbitrator.resolveActive() != null) {
                pendingTrimWhenIdle = true
                return@runOnMain
            }
            destroyWebView("trimMemory($level)")
        }
    }

    fun acquireSlot(): Long {
        if (Looper.myLooper() == Looper.getMainLooper()) {
            return nextToken++
        }
        return synchronized(this) { nextToken++ }
    }

    fun updateSlot(
        token: Long,
        container: FrameLayout,
        priority: Priority,
        mode: Mode,
        args: List<Int>,
        styleJson: String?,
        active: Boolean,
        playEnterOnAttach: Boolean = false,
        onDismiss: (() -> Unit)? = null,
    ) {
        appContext = container.context.applicationContext
        runOnMain {
            val prevBinding = bindings[token]
            val containerChanged = prevBinding?.container !== container
            bindings[token] = SlotBinding(
                container = container,
                playEnterOnAttach = playEnterOnAttach,
                onDismiss = onDismiss,
            )
            arbitrator.upsert(
                token = token,
                priority = priority,
                mode = mode,
                args = args,
                styleJson = styleJson,
                active = active,
            )
            if (containerChanged && attachedToken == token) {
                attachedToken = null
            }
            syncStage()
        }
    }

    fun releaseSlot(token: Long) {
        runOnMain {
            val wasAttached = attachedToken == token
            bindings.remove(token)
            arbitrator.remove(token)
            if (wasAttached) {
                attachedToken = null
            }
            syncStage()
            if (pendingTrimWhenIdle && arbitrator.resolveActive() == null) {
                pendingTrimWhenIdle = false
                destroyWebView("pendingTrim")
            }
        }
    }

    /**
     * Composable slot container backed by the shared persistent `WebView`.
     * Automatically arbitrates priority between Home, Reverse/Embedded, and Full Modals,
     * and yields cleanly when disposed.
     */
    @Composable
    fun StageSlot(
        priority: Priority,
        mode: Mode,
        args: List<Int>,
        styleJson: String?,
        active: Boolean = true,
        playEnterOnAttach: Boolean = false,
        onDismiss: (() -> Unit)? = null,
        modifier: Modifier = Modifier,
    ) {
        val token = remember { acquireSlot() }
        val latestDismiss by rememberUpdatedState(onDismiss)
        val containerRef = remember { arrayOfNulls<FrameLayout>(1) }

        DisposableEffect(token) {
            onDispose { releaseSlot(token) }
        }

        val stableDismiss: (() -> Unit)? = if (onDismiss != null) {
            { latestDismiss?.invoke() }
        } else {
            null
        }

        LaunchedEffect(token, priority, mode, args, styleJson, active, playEnterOnAttach, onDismiss != null) {
            val host = containerRef[0] ?: return@LaunchedEffect
            updateSlot(
                token = token,
                container = host,
                priority = priority,
                mode = mode,
                args = args,
                styleJson = styleJson,
                active = active,
                playEnterOnAttach = playEnterOnAttach,
                onDismiss = stableDismiss,
            )
        }

        AndroidView(
            modifier = modifier,
            factory = { ctx ->
                FrameLayout(ctx).also { host ->
                    containerRef[0] = host
                    updateSlot(
                        token = token,
                        container = host,
                        priority = priority,
                        mode = mode,
                        args = args,
                        styleJson = styleJson,
                        active = active,
                        playEnterOnAttach = playEnterOnAttach,
                        onDismiss = stableDismiss,
                    )
                }
            },
            update = { host ->
                containerRef[0] = host
            },
        )
    }

    private fun runOnMain(block: () -> Unit) {
        if (Looper.myLooper() == Looper.getMainLooper()) {
            block()
        } else {
            mainHandler.post(block)
        }
    }

    private fun findActivity(context: Context): Activity? {
        var cur: Context? = context
        while (cur is ContextWrapper) {
            if (cur is Activity) return cur
            cur = cur.baseContext
        }
        return null
    }

    private fun attachWarmHostIfPossible(context: Context, wv: WebView) {
        val activity = findActivity(context) ?: return
        val decor = activity.window?.decorView as? ViewGroup ?: return
        if (!decor.isAttachedToWindow || decor.isDestroyedOrDetached()) return
        removeWarmHost()
        val host = FrameLayout(activity).apply {
            layoutParams = FrameLayout.LayoutParams(256, 256)
            translationX = -8192f
            alpha = 0.01f
            isClickable = false
            isFocusable = false
            importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
        }
        (wv.parent as? ViewGroup)?.removeView(wv)
        host.addView(wv, FrameLayout.LayoutParams(256, 256))
        decor.addView(host)
        warmHostView = host
    }

    private fun View.isDestroyedOrDetached(): Boolean = !isAttachedToWindow

    private fun removeWarmHost() {
        val host = warmHostView ?: return
        warmHostView = null
        val wv = webView
        if (wv != null && wv.parent === host) {
            host.removeView(wv)
        }
        (host.parent as? ViewGroup)?.removeView(host)
    }

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    private fun ensureWebView(context: Context): WebView {
        webView?.let { return it }
        val app = context.applicationContext
        val touchSlop = ViewConfiguration.get(app).scaledTouchSlop
        val wv = WebView(app).apply {
            setBackgroundColor(Color.TRANSPARENT)
            setLayerType(View.LAYER_TYPE_HARDWARE, null)
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            overScrollMode = View.OVER_SCROLL_NEVER
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            settings.allowContentAccess = true
            @Suppress("DEPRECATION")
            settings.allowFileAccessFromFileURLs = true
            settings.useWideViewPort = true
            settings.loadWithOverviewMode = true
            settings.setSupportZoom(false)
            settings.builtInZoomControls = false
            settings.displayZoomControls = false
            settings.cacheMode = WebSettings.LOAD_DEFAULT
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            addJavascriptInterface(StageBridge(), "AstraStageBridge")
            var downX = 0f
            var downY = 0f
            var downTime = 0L
            setOnTouchListener { _, event ->
                val tapCb = currentTapDismiss ?: return@setOnTouchListener false
                when (event.actionMasked) {
                    MotionEvent.ACTION_DOWN -> {
                        downX = event.x
                        downY = event.y
                        downTime = System.currentTimeMillis()
                    }
                    MotionEvent.ACTION_UP -> {
                        val elapsed = System.currentTimeMillis() - downTime
                        if (elapsed < 450L && abs(event.x - downX) < touchSlop && abs(event.y - downY) < touchSlop) {
                            tapCb()
                            return@setOnTouchListener true
                        }
                    }
                }
                false
            }
            webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(msg: ConsoleMessage): Boolean {
                    if (msg.message().contains("[astra3d]")) {
                        Log.d(TAG, msg.message())
                    }
                    return false
                }
            }
            webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView?, url: String?) {
                    pageReady = true
                    if (arbitrator.resolveActive() == null) {
                        view?.evaluateJavascript(JsBuilder.buildPauseCall(true), null)
                        isPausedInJs = true
                        removeWarmHost()
                    } else {
                        syncStage()
                    }
                }

                override fun onRenderProcessGone(
                    view: WebView?,
                    detail: RenderProcessGoneDetail?,
                ): Boolean {
                    Log.w(TAG, "WebView render process gone (didCrash=${detail?.didCrash()})")
                    destroyWebView("renderProcessGone")
                    if (arbitrator.resolveActive() != null) {
                        syncStage()
                    }
                    return true
                }
            }
            loadUrl(STAGE_ASSET_URL)
        }
        webView = wv
        pageReady = false
        lastAppliedMode = null
        lastAppliedArgs = null
        lastAppliedStyleJson = null
        isPausedInJs = true
        return wv
    }

    private class StageBridge {
        @JavascriptInterface
        fun pullInitialState(): String = bridgeSnapshotJson
    }

    private fun updateBridgeSnapshot(winner: Registration?) {
        if (winner == null) {
            bridgeSnapshotJson = """{"paused":true,"mode":"showcase","args":[0,0,0,0,0,0]}"""
            return
        }
        val argsJson = winner.args.joinToString(prefix = "[", postfix = "]", separator = ",")
        val stylePart = winner.styleJson?.let { ",\"style\":$it" } ?: ""
        bridgeSnapshotJson = """{"paused":false,"mode":"${winner.mode.jsName}","args":$argsJson$stylePart}"""
    }

    private fun destroyWebView(reason: String) {
        Log.d(TAG, "destroyWebView: $reason")
        removeWarmHost()
        currentTapDismiss = null
        attachedToken = null
        lastAppliedMode = null
        lastAppliedArgs = null
        lastAppliedStyleJson = null
        isPausedInJs = true
        pageReady = false
        val wv = webView ?: return
        webView = null
        runCatching {
            wv.stopLoading()
            (wv.parent as? ViewGroup)?.removeView(wv)
            wv.loadUrl("about:blank")
            wv.destroy()
        }
    }

    private fun syncStage() {
        val winner = arbitrator.resolveActive()
        updateBridgeSnapshot(winner)
        if (winner == null) {
            currentTapDismiss = null
            attachedToken = null
            val wv = webView ?: return
            if (pageReady && !isPausedInJs) {
                wv.evaluateJavascript(JsBuilder.buildPauseCall(true), null)
                isPausedInJs = true
            }
            if (warmHostView == null) {
                (wv.parent as? ViewGroup)?.removeView(wv)
            }
            return
        }

        val binding = bindings[winner.token] ?: return
        val ctx = appContext ?: binding.container.context.applicationContext
        val wv = ensureWebView(ctx)
        removeWarmHost()

        val newlyAttached = attachedToken != winner.token || wv.parent !== binding.container
        if (newlyAttached) {
            (wv.parent as? ViewGroup)?.removeView(wv)
            binding.container.addView(
                wv,
                FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT,
                ),
            )
            attachedToken = winner.token
        }
        currentTapDismiss = binding.onDismiss

        if (!pageReady) return

        val styleJson = winner.styleJson
        if (styleJson != null && styleJson != lastAppliedStyleJson) {
            wv.evaluateJavascript(JsBuilder.buildStyleCall(styleJson), null)
            lastAppliedStyleJson = styleJson
        }

        val modeChanged = lastAppliedMode != winner.mode
        val argsChanged = lastAppliedArgs != winner.args
        if (modeChanged) {
            wv.evaluateJavascript(JsBuilder.buildModeCall(winner.mode, winner.args), null)
            lastAppliedMode = winner.mode
            lastAppliedArgs = winner.args
        } else if (argsChanged) {
            wv.evaluateJavascript(JsBuilder.buildUpdateCall(winner.mode, winner.args), null)
            lastAppliedArgs = winner.args
        }

        if (isPausedInJs || newlyAttached) {
            wv.evaluateJavascript(JsBuilder.buildPauseCall(false), null)
            isPausedInJs = false
        }
        if (newlyAttached && binding.playEnterOnAttach) {
            binding.playEnterOnAttach = false
            wv.evaluateJavascript(JsBuilder.buildPlayEnterCall(), null)
        }
    }
}
