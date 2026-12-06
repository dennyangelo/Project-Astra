package com.openauto.dash.link

/** Functional bucket so complementary types (camera + jam) coexist while duplicates within a bucket merge. */
enum class TrafficGroup { ENFORCEMENT, INCIDENT, FLOW }

/**
 * What a road report is, as the car shows it: its own icon and words, the
 * cameras first. The names travel in [TrafficReport.kind].
 */
enum class TrafficKind {
    SECTION, MOBILE_CAMERA, RED_LIGHT, FIXED_CAMERA, POLICE, WRONG_WAY, EMERGENCY,
    ACCIDENT, HAZARD, ROADWORKS, CLOSURE, JAM;

    /** The cameras and the police: what the driver slows down for. */
    val enforcement: Boolean get() = this in setOf(SECTION, MOBILE_CAMERA, RED_LIGHT, FIXED_CAMERA, POLICE)

    val group: TrafficGroup
        get() = when {
            enforcement -> TrafficGroup.ENFORCEMENT
            this in setOf(ROADWORKS, CLOSURE, JAM) -> TrafficGroup.FLOW
            else -> TrafficGroup.INCIDENT
        }

    companion object {
        fun of(name: String?): TrafficKind? = entries.firstOrNull { it.name == name }

        /**
         * Fusion ranking across complementary apps:
         * - Corroborated ("Waze + Flitsmeister") takes top priority (5).
         * - Flitsmeister leads all speed cameras / police ([TrafficGroup.ENFORCEMENT]).
         * - Waze is the primary base for general traffic, jams, hazards, and incidents.
         */
        fun sourcePriority(source: String, kind: TrafficKind): Int {
            val s = source.lowercase()
            val isFlits = "flitsmeister" in s
            val isWaze = "waze" in s
            if (isFlits && isWaze) return 5
            return when (kind.group) {
                TrafficGroup.ENFORCEMENT -> when {
                    isFlits -> 4
                    isWaze -> 3
                    "osm" in s || "openstreetmap" in s -> 2
                    else -> 1
                }
                TrafficGroup.INCIDENT, TrafficGroup.FLOW -> when {
                    isWaze -> 4
                    isFlits -> 3
                    "ndw" in s -> 2
                    else -> 1
                }
            }
        }

        /** Combines source labels when Waze and Flitsmeister both confirm the same spot. */
        fun combineSources(a: String, b: String): String {
            val combined = "$a $b".lowercase()
            return if ("waze" in combined && "flitsmeister" in combined) {
                "Waze + Flitsmeister"
            } else {
                a.ifBlank { b }
            }
        }
    }
}

/**
 * Reads a road report out of the text Flitsmeister or Waze shows (their
 * notification, or their screen): which [TrafficKind] it is, and how far
 * ahead when the text says. Dutch, English, German and French words, as those
 * apps word them. Pure, so both sides share it and it can be tested.
 */
object TrafficText {
    /** The apps whose reports are read; matched by package name. */
    fun isSource(packageName: String): Boolean {
        val p = packageName.lowercase()
        return p == "com.waze" || "flitsmeister" in p || "blitzer" in p || "coyote" in p || "radarbot" in p
    }

    data class Hit(val kind: TrafficKind, val distanceM: Int?)

    // In order: the first that matches wins (a section control is also a "controle").
    private val WORDS: List<Pair<TrafficKind, List<String>>> = listOf(
        TrafficKind.SECTION to listOf(
            "trajectcontrole", "trajectcontroles", "section control", "average speed", "average speed camera",
            "abschnittskontrolle", "streckenradar", "radar tronçon", "contrôle de section", "tronçon"
        ),
        TrafficKind.MOBILE_CAMERA to listOf(
            "mobiele flitser", "mobiele flitsers", "mobiele controle", "mobiele snelheidscontrole", "radarcontrole",
            "lasercontrole", "laserpistool", "lasergun", "snelheidscontrole", "snelheidscontroles", "flitsauto", "flitsbus",
            "mobile camera", "mobile speed camera", "speed trap", "speed check", "mobiler blitzer", "mobile blitzer",
            "geschwindigkeitskontrolle", "radar mobile", "contrôle mobile"
        ),
        TrafficKind.RED_LIGHT to listOf(
            "roodlichtcamera", "roodlicht camera", "red light camera", "red-light camera", "rotlichtblitzer",
            "rotlichtkamera", "radar feu rouge"
        ),
        TrafficKind.FIXED_CAMERA to listOf(
            "flitser", "flitsers", "flitspaal", "flitspalen", "flitscamera", "speed camera", "speed cam", "speed cameras",
            "camera", "blitzer", "radar", "radar fixe", "starenkasten"
        ),
        TrafficKind.POLICE to listOf(
            "politie", "politiecontrole", "police", "police reported", "cop", "cops", "polizei", "polizeikontrolle",
            "gendarmerie", "verkeerscontrole", "alcoholcontrole"
        ),
        TrafficKind.WRONG_WAY to listOf("spookrijder", "wrong-way driver", "wrong way driver", "falschfahrer", "geisterfahrer", "contresens"),
        TrafficKind.EMERGENCY to listOf(
            "hulpdienst", "hulpdiensten", "ambulance", "brandweer", "emergency vehicle", "einsatzfahrzeug",
            "rettungsgasse", "véhicule d'urgence"
        ),
        TrafficKind.ACCIDENT to listOf("ongeluk", "ongeval", "aanrijding", "accident", "crash", "unfall", "collision"),
        TrafficKind.HAZARD to listOf(
            "gevaar", "gevaarlijke situatie", "voorwerp op de weg", "object op de weg", "pech", "pechgeval",
            "stilstaand voertuig", "voertuig op de vluchtstrook", "gladheid", "hazard", "object on road", "object on the road",
            "vehicle stopped", "stopped vehicle", "car stopped", "pothole", "gefahr", "gefahrenstelle", "panne",
            "liegengebliebenes fahrzeug", "danger", "obstacle"
        ),
        TrafficKind.ROADWORKS to listOf("wegwerkzaamheden", "werkzaamheden", "roadworks", "road works", "construction", "baustelle", "travaux"),
        TrafficKind.CLOSURE to listOf("weg afgesloten", "afgesloten", "road closed", "closure", "gesperrt", "sperrung", "route fermée"),
        TrafficKind.JAM to listOf("file", "filestaart", "staart van de file", "traffic jam", "heavy traffic", "stau", "stauende", "bouchon", "embouteillage")
    )

    /** Words that say a thing was reported ahead: on a screen, what makes a report a report, not a menu button. */
    private val REPORTED = listOf(
        "gemeld", "verderop", "voor je", "voor u", "nadert", "reported", "ahead", "approaching",
        "gemeldet", "voraus", "signalé", "à venir", "achtung", "let op", "attention", "warning", "waarschuwing"
    )

    /** What is never a report: the apps saying they run. */
    private val IGNORED = listOf(
        "is actief", "draait", "is running", "running in the background", "en cours d'exécution", "läuft",
        "tap to", "tik om", "rijmodus", "driving mode", "navigation"
    )

    private val DISTANCE = Regex("""(\d+(?:[.,]\d+)?)\s*(km|m|mi|ft|yd)\b""", RegexOption.IGNORE_CASE)
    private val patterns = WORDS.map { (kind, words) ->
        kind to Regex("""(?<![\p{L}])(""" + words.sortedByDescending { it.length }.joinToString("|") { Regex.escape(it) } + """)(?![\p{L}])""", RegexOption.IGNORE_CASE)
    }

    /**
     * The report in [text], or null. [strict]: the text is a piece of an app's
     * screen, where a bare "Police" may be a button of its report menu; it
     * then also has to say it was reported, or how far ahead.
     */
    fun read(text: String, strict: Boolean = false): Hit? {
        val t = text.trim()
        if (t.length < 3 || t.length > 240) return null
        val low = t.lowercase()
        if (IGNORED.any { it in low }) return null
        val kind = patterns.firstOrNull { it.second.containsMatchIn(t) }?.first ?: return null
        val distance = distanceM(t)
        if (strict && distance == null && REPORTED.none { it in low }) return null
        return Hit(kind, distance)
    }

    /** The first distance in [text], in metres. */
    fun distanceM(text: String): Int? {
        val m = DISTANCE.find(text) ?: return null
        val n = m.groupValues[1].replace(',', '.').toDoubleOrNull() ?: return null
        val metres = when (m.groupValues[2].lowercase()) {
            "km" -> n * 1000
            "mi" -> n * 1609.344
            "ft" -> n * 0.3048
            "yd" -> n * 0.9144
            else -> n
        }
        return metres.toInt().takeIf { it in 1..50_000 }
    }
}
