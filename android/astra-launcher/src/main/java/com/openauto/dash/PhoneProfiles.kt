package com.openauto.dash

import android.content.Context
import android.content.Intent
import android.provider.Settings
import org.json.JSONArray
import org.json.JSONObject

/*
 * One list of phones, for everything that used to keep its own.
 *
 * The firmware's Quick Settings tile has its "Choose profile" list
 * (`qf_known_profiles`, `qf_active_profile_name`), Astra Link its own pairings
 * ([PairedPhone]), and the YouTube account binding its own prefs. A phone
 * paired with the QR code showed up in one of them and not the others, and a
 * phone paired twice (the companion reinstalled) showed up as two connections.
 *
 * [PhoneProfiles] reads all of them as one list, writes the firmware's keys as
 * the firmware reads them - so the Quick Settings tile, the unit's own profile
 * screen and Astra agree - and keeps one entry per phone, the newest.
 */

/** A phone in the firmware's `qf_known_profiles` list, as the firmware stores it. */
internal data class KnownProfile(
    val id: String = "",
    val name: String = "",
    val btMac: String = "",
    val lastIp: String = ""
) {
    /** The name as matching goes: trimmed, any case. */
    val key: String get() = name.trim().lowercase()

    /**
     * The same phone, however it was spelled: by name, or by an address it was
     * last seen at. Two entries under one name are one phone (the companion
     * reinstalled on it, a code scanned twice).
     */
    fun samePhoneAs(other: KnownProfile): Boolean {
        if (name.isBlank() || other.name.isBlank()) return false
        if (key == other.key) return true
        if (lastIp.isNotBlank() && lastIp == other.lastIp) return true
        return btMac.isNotBlank() && btMac == other.btMac
    }

    /** This entry, the newer one, with whatever the older one knew that it does not. */
    fun mergedUnderNewer(newer: KnownProfile): KnownProfile = newer.copy(
        id = newer.id.ifBlank { id },
        name = newer.name.ifBlank { name },
        btMac = newer.btMac.ifBlank { btMac },
        lastIp = newer.lastIp.ifBlank { lastIp }
    )
}

/**
 * [incoming] in the list, as one entry per phone: a pairing whose name (or
 * address) it shares is dropped rather than left beside it as a second
 * connection - the older code could only be refused.
 */
internal fun mergeNewestProfile(existing: List<KnownProfile>, incoming: KnownProfile): List<KnownProfile> =
    newestPerPhone(existing.filterNot { it.samePhoneAs(incoming) } + incoming)

/**
 * Every phone once, the newest kept. The firmware appends a phone it learns
 * again, so a later entry is the newer one (and the one whose code works).
 */
internal fun newestPerPhone(profiles: List<KnownProfile>): List<KnownProfile> {
    val kept = ArrayList<KnownProfile>(profiles.size)
    profiles.forEach { profile ->
        val at = kept.indexOfFirst { it.samePhoneAs(profile) }
        if (at >= 0) kept[at] = kept[at].mergedUnderNewer(profile) else kept += profile
    }
    return kept
}

/** One phone in the profile picker: the firmware's list, Astra Link's pairings and the Google account. */
internal data class PhoneProfile(
    val name: String,
    val id: String,
    val btMac: String,
    val ip: String,
    /** Astra Link has it paired on this unit (a code of this unit's was scanned on it). */
    val linked: Boolean,
    /** When that pairing was made; 0 for a phone only the firmware knows. */
    val pairedAt: Long,
    /** The phone the driver chose: the one that connects, its YouTube account that opens. */
    val active: Boolean,
    /** The Google (Gmail) account its YouTube and YouTube Music open with; empty when none is bound. */
    val google: String,
    /** Its pairing was removed on the phone: it has to be paired again. */
    val forgotten: Boolean
)

internal object PhoneProfiles {
    private const val KEY_PROFILES = "qf_known_profiles"
    private const val KEY_ACTIVE = "qf_active_profile_name"
    private const val KEY_ACTIVE_IP = "qf_active_profile_ip"
    private const val KEY_CONNECTED = "qf_profile_connected"
    private const val KEY_PAIRING = "qf_pairing_mode"
    private const val ACTION_REFRESH_TILE = "com.qf.systemui.REFRESH_PROFILE_TILE"

    /** The firmware's list, as it stands. */
    fun known(context: Context): List<KnownProfile> {
        val raw = runCatching { Settings.Global.getString(context.contentResolver, KEY_PROFILES) }.getOrNull()
        if (raw.isNullOrBlank()) return emptyList()
        val arr = runCatching { JSONArray(raw) }.getOrNull() ?: return emptyList()
        return (0 until arr.length()).mapNotNull { i ->
            val obj = runCatching { arr.getJSONObject(i) }.getOrNull() ?: return@mapNotNull null
            val name = obj.optString("name").trim()
            if (name.isEmpty()) return@mapNotNull null
            KnownProfile(
                id = obj.optString("id"),
                name = name,
                btMac = obj.optString("btMac"),
                lastIp = obj.optString("lastIp")
            )
        }
    }

    private fun save(context: Context, profiles: List<KnownProfile>) {
        val arr = JSONArray()
        profiles.forEach { p ->
            arr.put(
                JSONObject().apply {
                    put("id", p.id)
                    put("name", p.name)
                    put("btMac", p.btMac)
                    put("lastIp", p.lastIp)
                }
            )
        }
        Settings.Global.putString(context.contentResolver, KEY_PROFILES, arr.toString())
    }

    /** An id for a phone the firmware has not named yet: stable across pairings of one name. */
    internal fun idFor(name: String): String =
        "astra_" + name.trim().lowercase().replace(Regex("[^a-z0-9]"), "_")

    /** The profile the driver chose, or null when any paired phone may connect. */
    fun activeProfile(context: Context): String? = runCatching {
        Settings.Global.getString(context.contentResolver, KEY_ACTIVE)
    }.getOrNull()?.trim()?.takeIf { it.isNotEmpty() }

    /**
     * A phone linked with Astra Link is added to the firmware's list too, so the
     * Quick Settings tile, the unit's own profile screen and this one show the
     * same phones - and one entry each, the newest.
     */
    fun register(context: Context, deviceName: String, ipAddress: String = "") {
        val cleanName = deviceName.trim().ifBlank { "Phone" }
        val cleanIp = ipAddress.trimStart('/')
        runCatching {
            val incoming = KnownProfile(id = idFor(cleanName), name = cleanName, btMac = "", lastIp = cleanIp)
            save(context, mergeNewestProfile(known(context), incoming))
            val cr = context.contentResolver
            Settings.Global.putInt(cr, KEY_CONNECTED, 1)
            // Paired by code, or the first phone: it is the profile in use. Any other
            // phone connecting does not take over from the one the driver chose.
            val pairing = Settings.Global.getString(cr, KEY_PAIRING) == "1"
            val active = activeProfile(context)
            if (pairing || active.isNullOrBlank()) {
                choose(context, cleanName, cleanIp)
            } else {
                context.sendBroadcast(Intent(ACTION_REFRESH_TILE))
                CarSyncConfig.syncYouTubeAccountForProfile(context, active)
            }
        }
    }

    /**
     * Makes [name] the profile in use: the phone that connects, and the one whose
     * Google account YouTube and YouTube Music open with. Written where the
     * firmware reads it, so its Quick Settings tile follows at once.
     */
    fun choose(context: Context, name: String, ip: String = "") {
        val cleanName = name.trim().ifBlank { return }
        runCatching {
            val cr = context.contentResolver
            Settings.Global.putString(cr, KEY_ACTIVE, cleanName)
            // Its address; a phone only the firmware knows keeps the one it had.
            val known = known(context).firstOrNull { it.key == cleanName.lowercase() }
            Settings.Global.putString(cr, KEY_ACTIVE_IP, ip.trim().trimStart('/').ifBlank { known?.lastIp.orEmpty() })
            Settings.Global.putString(cr, KEY_PAIRING, "0")
            Settings.Global.putInt(cr, KEY_CONNECTED, 1)
            context.sendBroadcast(Intent(ACTION_REFRESH_TILE))
        }
        // The account bound to it takes over now, not at the next start of YouTube.
        CarSyncConfig.syncYouTubeAccountForProfile(context, cleanName)
    }

    /** The account bound to a profile; empty when none is bound. */
    fun google(context: Context, name: String): String = CarSyncConfig.savedGoogleAccountForProfile(context, name)

    /**
     * The phone list the picker shows: the firmware's phones and Astra Link's
     * pairings as one, one row each, the profile in use first.
     */
    fun profiles(context: Context, phones: List<PairedPhone>): List<PhoneProfile> {
        val active = activeProfile(context)
        // A phone paired twice (the companion reinstalled) is one phone: the newest.
        val pairings = phones.filter { it.name.isNotBlank() }
            .groupBy { it.name.trim().lowercase() }
            .mapValues { (_, same) -> same.maxByOrNull { it.pairedAt }!! }
        val rows = LinkedHashMap<String, PhoneProfile>()
        known(context).forEach { k ->
            val pairing = pairings[k.key]
            rows[k.key] = PhoneProfile(
                name = k.name, id = k.id.ifBlank { pairing?.id.orEmpty() }, btMac = k.btMac, ip = k.lastIp,
                linked = pairing != null, pairedAt = pairing?.pairedAt ?: 0L,
                active = false, google = google(context, k.name), forgotten = pairing?.forgotten == true
            )
        }
        pairings.forEach { (key, pairing) ->
            // Paired with Astra Link before the firmware's list was written: still a profile of its own.
            if (rows.containsKey(key)) return@forEach
            rows[key] = PhoneProfile(
                name = pairing.name.trim(), id = pairing.id, btMac = "", ip = "",
                linked = true, pairedAt = pairing.pairedAt, active = false,
                google = google(context, pairing.name), forgotten = pairing.forgotten
            )
        }
        return rows.values
            .map { it.copy(active = it.name.trim().equals(active.orEmpty(), ignoreCase = true)) }
            .sortedWith(
                compareByDescending<PhoneProfile> { it.active }
                    .thenByDescending { it.linked }
                    .thenBy { it.name.lowercase() }
            )
    }
}
