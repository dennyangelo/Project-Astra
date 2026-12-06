package com.openauto.dash

import android.content.Context
import android.util.Log
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/**
 * Keeps RustDesk's server (remote screen of the unit) running, when RustDesk is
 * installed and the shell is root.
 *
 * On the K706 QF firmware the vendor's PowerController (BgClean) refuses
 * RustDesk's own BOOT_COMPLETED receiver, so after a reboot or a clean its
 * server never starts. Its BootReceiver is sent the broadcast again as root,
 * with FLAG_RECEIVER_FOREGROUND (0x01000000), which the firmware lets through;
 * screen capture then starts without a dialog (PROJECT_MEDIA is allowed).
 * Checked [FIRST_MS] after Astra starts, then every [EVERY_MS]. Its input
 * service is put back in the accessibility list if the firmware dropped it.
 */
internal object RustDeskKeeper {
    private const val TAG = "RustDeskKeeper"
    private const val PKG = "com.carriez.flutter_hbb"
    private const val INPUT = "$PKG/.InputService"
    private const val FIRST_MS = 20_000L
    private const val EVERY_MS = 5 * 60_000L

    private var job: Job? = null

    fun start(context: Context) {
        if (job != null) return
        val app = context.applicationContext
        val installed = runCatching { app.packageManager.getPackageInfo(PKG, 0) }.isSuccess
        if (!installed) return
        job = CoroutineScope(SupervisorJob() + Dispatchers.IO).launch {
            delay(FIRST_MS)
            while (true) {
                runCatching { keep(app) }.onFailure { Log.w(TAG, "check failed: ${it.message}") }
                delay(EVERY_MS)
            }
        }
    }

    private suspend fun keep(context: Context) {
        // Root only: without it the broadcast is refused anyway.
        if (DockShell.shell(context, "id -u", 10).trim().lines().lastOrNull()?.trim() != "0") return
        val services = DockShell.shell(context, "dumpsys activity services $PKG", 15)
        if ("$PKG/.MainService" !in services) {
            Log.i(TAG, "RustDesk server not running: starting it")
            DockShell.shell(
                context,
                "am broadcast -f 0x01000000 -a android.intent.action.BOOT_COMPLETED -n $PKG/.BootReceiver",
                15,
            )
        }
        val a11y = DockShell.shell(context, "settings get secure enabled_accessibility_services", 10).trim()
        if (INPUT !in a11y) {
            val list = if (a11y.isEmpty() || a11y == "null") INPUT else "$a11y:$INPUT"
            Log.i(TAG, "RustDesk input service missing from accessibility: added back")
            DockShell.shell(context, "settings put secure enabled_accessibility_services '$list'", 10)
            DockShell.shell(context, "settings put secure accessibility_enabled 1", 10)
        }
    }
}
