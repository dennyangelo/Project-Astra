package com.andrerinas.openheadunit.profile

import android.annotation.SuppressLint
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothClass
import android.content.Context
import android.content.Intent
import android.provider.Settings
import com.andrerinas.openheadunit.utils.AppLog
import org.json.JSONArray
import org.json.JSONObject

data class DeviceProfile(
    val id: String,
    val name: String,
    val btMac: String = "",
    val lastIp: String = ""
)

object ProfileWhitelist {
    private const val PREFS = "qf_profile_whitelist"
    private const val KEY_PROFILES = "qf_known_profiles"
    private const val KEY_ACTIVE_NAME = "qf_active_profile_name"
    private const val KEY_ACTIVE_MAC = "qf_active_profile_mac"
    private const val KEY_ACTIVE_IP = "qf_active_profile_ip"
    private const val KEY_PAIRING = "qf_pairing_mode"
    const val ACTION_PROFILE_CHANGED = "com.qf.systemui.REFRESH_PROFILE_TILE"
    const val ACTION_SELECT_PROFILE = "com.andrerinas.headunitrevived.SELECT_PROFILE"

    private fun readSetting(context: Context, key: String, fallback: String = ""): String {
        val global = runCatching { Settings.Global.getString(context.contentResolver, key) }.getOrNull()
        if (!global.isNullOrEmpty()) return global
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(key, fallback) ?: fallback
    }

    private fun writeSetting(context: Context, key: String, value: String) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(key, value).apply()
        runCatching { Settings.Global.putString(context.contentResolver, key, value) }
    }

    fun getKnownProfiles(context: Context): List<DeviceProfile> {
        val raw = readSetting(context, KEY_PROFILES, "[]")
        val list = mutableListOf<DeviceProfile>()
        runCatching {
            val arr = JSONArray(raw)
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                list.add(
                    DeviceProfile(
                        id = obj.optString("id"),
                        name = obj.optString("name", "Phone"),
                        btMac = obj.optString("btMac", ""),
                        lastIp = obj.optString("lastIp", "")
                    )
                )
            }
        }
        return list
    }

    fun saveKnownProfiles(context: Context, profiles: List<DeviceProfile>) {
        val arr = JSONArray()
        profiles.forEach { p ->
            arr.put(JSONObject().apply {
                put("id", p.id)
                put("name", p.name)
                put("btMac", p.btMac)
                put("lastIp", p.lastIp)
            })
        }
        writeSetting(context, KEY_PROFILES, arr.toString())
    }

    @SuppressLint("MissingPermission")
    fun getPairedPhones(context: Context): List<DeviceProfile> {
        val known = getKnownProfiles(context).toMutableList()
        val knownMacs = known.mapNotNull { it.btMac.takeIf(String::isNotBlank)?.uppercase() }.toSet()
        runCatching {
            val adapter = BluetoothAdapter.getDefaultAdapter() ?: return@runCatching
            adapter.bondedDevices?.forEach { dev ->
                val mac = dev.address?.uppercase() ?: return@forEach
                val major = dev.bluetoothClass?.majorDeviceClass
                val isPhone = major == BluetoothClass.Device.Major.PHONE || major == BluetoothClass.Device.Major.UNCATEGORIZED
                if (isPhone && mac !in knownMacs) {
                    val name = dev.name?.takeIf(String::isNotBlank) ?: mac
                    known.add(DeviceProfile(id = "bt_$mac", name = name, btMac = mac, lastIp = ""))
                }
            }
        }
        return known
    }

    fun getActiveProfileName(context: Context): String =
        readSetting(context, KEY_ACTIVE_NAME, "")

    fun getActiveProfileMac(context: Context): String =
        readSetting(context, KEY_ACTIVE_MAC, "")

    fun getActiveProfileIp(context: Context): String =
        readSetting(context, KEY_ACTIVE_IP, "")

    fun isPairingMode(context: Context): Boolean =
        readSetting(context, KEY_PAIRING, "0") == "1"

    fun selectProfile(context: Context, profile: DeviceProfile) {
        val list = getKnownProfiles(context).toMutableList()
        val idx = list.indexOfFirst {
            it.id == profile.id || (profile.btMac.isNotBlank() && it.btMac.equals(profile.btMac, true))
        }
        if (idx >= 0) {
            list[idx] = profile
        } else {
            list.add(profile)
        }
        saveKnownProfiles(context, list)
        writeSetting(context, KEY_ACTIVE_NAME, profile.name)
        writeSetting(context, KEY_ACTIVE_MAC, profile.btMac)
        writeSetting(context, KEY_ACTIVE_IP, profile.lastIp)
        writeSetting(context, KEY_PAIRING, "0")
        notifyChanged(context, profile)
    }

    fun startNewPairingMode(context: Context) {
        writeSetting(context, KEY_PAIRING, "1")
        writeSetting(context, KEY_ACTIVE_NAME, "Add new (+)")
        writeSetting(context, KEY_ACTIVE_MAC, "")
        writeSetting(context, KEY_ACTIVE_IP, "")
        notifyChanged(context, null)
    }

    fun removeProfile(context: Context, profile: DeviceProfile) {
        val updated = getKnownProfiles(context).filterNot { it.id == profile.id }
        saveKnownProfiles(context, updated)
        if (getActiveProfileName(context) == profile.name) {
            writeSetting(context, KEY_ACTIVE_NAME, "")
            writeSetting(context, KEY_ACTIVE_MAC, "")
            writeSetting(context, KEY_ACTIVE_IP, "")
        }
        notifyChanged(context, null)
    }

    private fun notifyChanged(context: Context, selected: DeviceProfile?) {
        context.sendBroadcast(Intent(ACTION_PROFILE_CHANGED))
        context.sendBroadcast(Intent(ACTION_SELECT_PROFILE).apply {
            setPackage(context.packageName)
            putExtra("name", selected?.name ?: "")
            putExtra("mac", selected?.btMac ?: "")
            putExtra("ip", selected?.lastIp ?: "")
            putExtra("pairing", selected == null)
        })
    }

    /**
     * Enforces device profile whitelisting on incoming WirelessServer TCP connections.
     * - When `+` pairing mode is active: rejects already-known profile IPs, accepts & registers new ones.
     * - When a specific profile is selected: accepts only that profile (matching IP or first IP bind).
     */
    fun shouldAcceptSocket(context: Context, remoteIpRaw: String?): Boolean {
        val ip = remoteIpRaw?.trimStart('/') ?: return true
        val known = getKnownProfiles(context)

        if (isPairingMode(context)) {
            val alreadyKnown = known.any { it.lastIp.isNotBlank() && it.lastIp == ip }
            if (alreadyKnown) {
                AppLog.w("ProfileWhitelist: Pairing (+) rejected already-known profile IP $ip")
                return false
            }
            val newProfile = DeviceProfile(
                id = "ip_${ip.replace('.', '_')}",
                name = "Phone (${ip.substringAfterLast('.')})",
                lastIp = ip
            )
            selectProfile(context, newProfile)
            AppLog.i("ProfileWhitelist: Pairing (+) learned and selected new profile $ip")
            return true
        }

        val activeName = getActiveProfileName(context)
        if (activeName.isBlank()) {
            // No profile pinned yet -> allow and remember
            return true
        }

        val activeIp = getActiveProfileIp(context)
        if (activeIp.isNotBlank()) {
            val ok = activeIp == ip
            if (!ok) {
                AppLog.w("ProfileWhitelist: Rejected $ip — only '$activeName' ($activeIp) is whitelisted")
            }
            return ok
        }

        // Active profile selected from BT list without a saved IP yet: bind this IP unless it belongs to another known profile
        val belongsToOther = known.any { it.lastIp == ip && it.name != activeName }
        if (belongsToOther) {
            AppLog.w("ProfileWhitelist: Rejected $ip — belongs to another profile, not '$activeName'")
            return false
        }

        val activeMac = getActiveProfileMac(context)
        selectProfile(
            context,
            DeviceProfile(
                id = if (activeMac.isNotBlank()) "bt_$activeMac" else "ip_${ip.replace('.', '_')}",
                name = activeName,
                btMac = activeMac,
                lastIp = ip
            )
        )
        AppLog.i("ProfileWhitelist: Bound IP $ip to whitelisted profile '$activeName'")
        return true
    }
}
