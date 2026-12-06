package com.astra.apps

import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.provider.Settings

/** One app on the unit. */
class AppEntry(
    val pkg: String,
    val label: String,
    val system: Boolean,
    val enabled: Boolean,
    val known: Known,
    /** Why it may not be switched off here, or null when it may. */
    val lockedBecause: String?,
)

/**
 * The apps on the unit and the switch. Off is `pm disable-user`: the app stays installed but
 * Android does not start it again, not at boot, not for a broadcast, until it is switched on.
 * What Astra Apps switched off is remembered, so one button brings it all back.
 */
object Apps {
    private const val PREFS = "apps"
    private const val KEY_OFF = "switched_off"

    fun list(context: Context): List<AppEntry> {
        val pm = context.packageManager
        val roles = roles(context)
        @Suppress("DEPRECATION")
        val all = pm.getInstalledApplications(PackageManager.MATCH_DISABLED_COMPONENTS or PackageManager.MATCH_UNINSTALLED_PACKAGES)
        return all.filter { it.flags and ApplicationInfo.FLAG_INSTALLED != 0 }.map { ai ->
            val known = Catalog.lookup(ai.packageName)
            val role = roles[ai.packageName]
            val locked = when {
                known.verdict == Verdict.PROTECTED -> known.what
                role != null -> role
                ai.flags and ApplicationInfo.FLAG_PERSISTENT != 0 -> "Android keeps it running at all times (a persistent system app)."
                else -> null
            }
            AppEntry(
                pkg = ai.packageName,
                label = runCatching { ai.loadLabel(pm).toString() }.getOrDefault(ai.packageName),
                system = ai.flags and ApplicationInfo.FLAG_SYSTEM != 0,
                enabled = ai.enabled,
                known = known,
                lockedBecause = locked,
            )
        }.sortedBy { it.label.lowercase() }
    }

    /** Apps the unit is using right now in a role it cannot do without: home, keyboard, accessibility. */
    private fun roles(context: Context): Map<String, String> {
        val out = HashMap<String, String>()
        val cr = context.contentResolver
        Settings.Secure.getString(cr, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES)?.split(':')?.forEach {
            val pkg = it.substringBefore('/')
            if (pkg.isNotBlank()) out[pkg] = "Its accessibility service is on (switching it off would also stop that service)."
        }
        Settings.Secure.getString(cr, Settings.Secure.DEFAULT_INPUT_METHOD)?.substringBefore('/')?.let {
            if (it.isNotBlank()) out[it] = "It is the keyboard in use."
        }
        val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
        context.packageManager.queryIntentActivities(home, 0).forEach {
            val pkg = it.activityInfo.packageName
            if (pkg != "android") out.putIfAbsent(pkg, "It is a home screen: without one the unit has nothing to show after start.")
        }
        return out
    }

    /** Switches [pkg] off (it stops now and does not start again) or back on. True when it worked. */
    fun setEnabled(context: Context, pkg: String, on: Boolean): Boolean {
        val out = Root.run(if (on) "pm enable $pkg" else "pm disable-user --user 0 $pkg") ?: return false
        val ok = out.contains(if (on) "new state: enabled" else "new state: disabled")
        if (ok) {
            val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            val off = prefs.getStringSet(KEY_OFF, emptySet())!!.toMutableSet()
            if (on) off.remove(pkg) else off.add(pkg)
            prefs.edit().putStringSet(KEY_OFF, off).apply()
        }
        return ok
    }

    /** What Astra Apps switched off. */
    fun switchedOff(context: Context): Set<String> =
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getStringSet(KEY_OFF, emptySet())!!

    /** Switches back on everything Astra Apps switched off; returns how many. */
    fun enableAll(context: Context): Int = switchedOff(context).count { setEnabled(context, it, true) }
}
