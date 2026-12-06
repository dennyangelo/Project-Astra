package com.astra.apps

import android.content.Context
import android.content.pm.PackageManager
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import org.json.JSONObject

/** What one app cost over a measurement, all its processes together. */
data class AppUsage(
    /** CPU time used, seconds (all cores). */
    val cpuSeconds: Double = 0.0,
    /** Its highest CPU over one sample, % of one core (8 cores: up to 800%). */
    val peakCpu: Double = 0.0,
    /** Memory (resident), summed over the samples it was running: for the average. */
    val rssKbSum: Long = 0,
    val maxRssKb: Long = 0,
    /** Samples it was running in. */
    val samplesRunning: Int = 0,
    /** Times a process of it started during the measurement (it keeps coming back: a sign). */
    val starts: Int = 0,
) {
    fun avgCpu(wallSeconds: Double): Double = if (wallSeconds > 0) cpuSeconds / wallSeconds * 100 else 0.0
    val avgRssMb: Double get() = if (samplesRunning > 0) rssKbSum.toDouble() / samplesRunning / 1024 else 0.0
}

/**
 * Measures every app's CPU and memory from the process table (`ps` as root, every [INTERVAL_MS]).
 * CPU is the difference in each process's CPU time between two samples, so a process that only
 * lives between two samples is missed: apps that start, work and quit in a flash show as starts.
 */
object Usage {
    const val INTERVAL_MS = 5_000L
    private const val PREFS = "usage"

    class State(
        val running: Boolean = false,
        val startedAt: Long = 0,
        val endsAt: Long = 0,
        /** Wall time covered by samples, seconds. */
        val wallSeconds: Double = 0.0,
        val byPackage: Map<String, AppUsage> = emptyMap(),
    )

    private val _state = MutableStateFlow(State())
    val state: StateFlow<State> = _state

    private class Proc(val pkg: String, val cpu: Double)
    private var last: Map<Int, Proc> = emptyMap()
    private var lastAt = 0L

    fun begin(context: Context, durationMs: Long) {
        val now = System.currentTimeMillis()
        last = emptyMap()
        lastAt = 0
        _state.value = State(running = true, startedAt = now, endsAt = now + durationMs)
        save(context)
    }

    fun end(context: Context) {
        _state.value = State(false, _state.value.startedAt, _state.value.endsAt, _state.value.wallSeconds, _state.value.byPackage)
        save(context)
    }

    /** One sample: reads the process table and adds what changed since the last one. */
    fun sample(context: Context) {
        val table = Root.run("ps -A -o PID,UID,RSS,TIME+,NAME") ?: return
        val pm = context.packageManager
        val now = System.currentTimeMillis()
        val procs = HashMap<Int, Proc>()
        val rss = HashMap<String, Long>()
        for (line in table.lineSequence().drop(1)) {
            val f = line.trim().split(Regex("\\s+"), limit = 5)
            if (f.size < 5) continue
            val pid = f[0].toIntOrNull() ?: continue
            val uid = f[1].toIntOrNull() ?: continue
            val kb = f[2].toLongOrNull() ?: 0
            val cpu = cpuSeconds(f[3]) ?: continue
            val pkg = packageOf(f[4], uid, pm) ?: continue
            procs[pid] = Proc(pkg, cpu)
            rss[pkg] = (rss[pkg] ?: 0) + kb
        }
        val s = _state.value
        if (!s.running) return
        val map = s.byPackage.toMutableMap()
        val dt = if (lastAt > 0) (now - lastAt) / 1000.0 else 0.0
        if (lastAt > 0) {
            val cpuNow = HashMap<String, Double>()
            for ((pid, p) in procs) {
                val before = last[pid]
                if (before == null || before.pkg != p.pkg) {
                    map[p.pkg] = (map[p.pkg] ?: AppUsage()).let { it.copy(starts = it.starts + 1) }
                    continue // its CPU from before it was seen is not this measurement's
                }
                cpuNow[p.pkg] = (cpuNow[p.pkg] ?: 0.0) + (p.cpu - before.cpu).coerceAtLeast(0.0)
            }
            for ((pkg, kb) in rss) {
                val used = cpuNow[pkg] ?: 0.0
                val u = map[pkg] ?: AppUsage()
                map[pkg] = u.copy(
                    cpuSeconds = u.cpuSeconds + used,
                    peakCpu = maxOf(u.peakCpu, if (dt > 0) used / dt * 100 else 0.0),
                    rssKbSum = u.rssKbSum + kb,
                    maxRssKb = maxOf(u.maxRssKb, kb),
                    samplesRunning = u.samplesRunning + 1,
                )
            }
        }
        last = procs
        lastAt = now
        _state.value = State(true, s.startedAt, s.endsAt, s.wallSeconds + dt, map)
        save(context)
    }

    /** "1:02:03.45", "2:03.45" -> seconds. */
    internal fun cpuSeconds(t: String): Double? {
        val parts = t.split(':')
        var s = 0.0
        for (p in parts) s = s * 60 + (p.toDoubleOrNull() ?: return null)
        return s
    }

    private val uidCache = HashMap<Int, String?>()

    /** The app a process belongs to: its name up to ':' when that is an app, else its uid's only app. */
    private fun packageOf(name: String, uid: Int, pm: PackageManager): String? {
        if (uid < 10000 && uid != 1000 && uid != 1001 && uid != 1002) return null // native daemons: not an app
        val base = name.substringBefore(':')
        if (base.contains('.') && runCatching { pm.getApplicationInfo(base, 0) }.isSuccess) return base
        return uidCache.getOrPut(uid) { pm.getPackagesForUid(uid)?.singleOrNull() }
    }

    // ---- kept across restarts of the app

    private fun save(context: Context) {
        val s = _state.value
        val apps = JSONObject()
        for ((pkg, u) in s.byPackage) apps.put(pkg, JSONObject()
            .put("cpu", u.cpuSeconds).put("peak", u.peakCpu).put("rss", u.rssKbSum).put("max", u.maxRssKb)
            .put("n", u.samplesRunning).put("starts", u.starts))
        val o = JSONObject().put("running", s.running).put("start", s.startedAt).put("end", s.endsAt).put("wall", s.wallSeconds).put("apps", apps)
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("state", o.toString()).apply()
    }

    fun load(context: Context) {
        val raw = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("state", null) ?: return
        runCatching {
            val o = JSONObject(raw)
            val apps = o.getJSONObject("apps")
            val map = HashMap<String, AppUsage>()
            for (pkg in apps.keys()) {
                val a = apps.getJSONObject(pkg)
                map[pkg] = AppUsage(a.getDouble("cpu"), a.getDouble("peak"), a.getLong("rss"), a.getLong("max"), a.getInt("n"), a.getInt("starts"))
            }
            // a measurement the app was closed during carries on only through the service
            _state.value = State(o.getBoolean("running") && MeasureService.alive, o.getLong("start"), o.getLong("end"), o.getDouble("wall"), map)
        }
    }
}
