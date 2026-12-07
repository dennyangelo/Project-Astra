package com.openauto.dash

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import org.json.JSONObject

internal enum class Modal3DSize(val label: String, val widthDp: Int, val heightDp: Int) {
    COMPACT("Klein", 300, 320),
    STANDARD("Normaal", 410, 440),
    LARGE("Groot", 520, 560),
    FULL("Max", 660, 620)
}

internal data class Modal3DStyle(
    val plateText: String = DEFAULT_PLATE,
    val size: Modal3DSize = Modal3DSize.STANDARD,
    val carColorHex: String = "#0d1016",
    val glowPrimaryHex: String = "#FF1428",
    val glowSecondaryHex: String = "#FF8A94",
    val bgColorHex: String = "#000000",
    val floorColorHex: String = "#040507",
    val angle: String = "low",
    val showPills: Boolean = true,
    val backdropDimAlpha: Float = 0.50f,
    val overlayOnScreen: Boolean = true,
) {
    fun sanitizedPlate(): String = plateText.trim().uppercase().take(10).ifEmpty { DEFAULT_PLATE }

    fun toJsonString(): String = JSONObject().apply {
        put("plate", sanitizedPlate())
        put("carColor", carColorHex)
        put("glowPrimary", glowPrimaryHex)
        put("glowSecondary", glowSecondaryHex)
        put("bgColor", bgColorHex)
        put("floorColor", floorColorHex)
        put("angle", angle)
        put("showPills", showPills)
    }.toString()

    companion object {
        const val DEFAULT_PLATE = "MAXIMUS"
    }
}

/**
 * Single SQLite database backing styling, custom license plate, camera angle,
 * and modal sizing uniformly across all three 3D WebGL modals (Doors, Seatbelts, PDC/Rearcam).
 */
internal object Modal3DStyleDb {
    private const val DB_NAME = "astra_3d_modals.db"
    private const val DB_VERSION = 2
    private const val TABLE = "modal_style"
    private const val ROW_ID = 1L

    private val _style = MutableStateFlow(Modal3DStyle())
    @Volatile private var loaded = false

    fun styleFlow(context: Context): StateFlow<Modal3DStyle> {
        ensureLoaded(context)
        return _style
    }

    fun current(context: Context): Modal3DStyle {
        ensureLoaded(context)
        return _style.value
    }

    fun update(context: Context, transform: (Modal3DStyle) -> Modal3DStyle) {
        ensureLoaded(context)
        val raw = transform(_style.value)
        val next = raw.copy(plateText = raw.plateText.uppercase().take(10))
        val carChanged = next.sanitizedPlate() != _style.value.sanitizedPlate() || next.carColorHex != _style.value.carColorHex
        _style.value = next
        writeRow(context.applicationContext, next)
        if (carChanged) AstraDrive.carStyleChanged()
    }

    @Synchronized
    private fun ensureLoaded(context: Context) {
        if (loaded) return
        loaded = true
        runCatching {
            val helper = Helper(context.applicationContext)
            helper.readableDatabase.use { db ->
                db.rawQuery(
                    "SELECT plate_text, size_name, car_color, glow_primary, glow_secondary, bg_color, floor_color, angle, show_pills, dim_alpha, overlay_on_screen FROM $TABLE WHERE id = ?",
                    arrayOf(ROW_ID.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        val sizeName = c.getString(1)
                        val loadedStyle = Modal3DStyle(
                            plateText = c.getString(0) ?: Modal3DStyle.DEFAULT_PLATE,
                            size = Modal3DSize.entries.firstOrNull { it.name == sizeName } ?: Modal3DSize.STANDARD,
                            carColorHex = c.getString(2) ?: "#0d1016",
                            glowPrimaryHex = c.getString(3) ?: "#FF1428",
                            glowSecondaryHex = c.getString(4) ?: "#FF8A94",
                            bgColorHex = c.getString(5) ?: "#000000",
                            floorColorHex = c.getString(6) ?: "#040507",
                            angle = c.getString(7) ?: "low",
                            showPills = c.getInt(8) != 0,
                            backdropDimAlpha = c.getFloat(9).coerceIn(0f, 0.95f),
                            overlayOnScreen = if (c.columnCount > 10) c.getInt(10) != 0 else true,
                        )
                        _style.value = loadedStyle
                    } else {
                        writeRow(context.applicationContext, _style.value)
                    }
                }
            }
        }
    }

    @Synchronized
    private fun writeRow(context: Context, style: Modal3DStyle) {
        runCatching {
            Helper(context.applicationContext).writableDatabase.use { db ->
                val cv = ContentValues().apply {
                    put("id", ROW_ID)
                    put("plate_text", style.sanitizedPlate())
                    put("size_name", style.size.name)
                    put("car_color", style.carColorHex)
                    put("glow_primary", style.glowPrimaryHex)
                    put("glow_secondary", style.glowSecondaryHex)
                    put("bg_color", style.bgColorHex)
                    put("floor_color", style.floorColorHex)
                    put("angle", style.angle)
                    put("show_pills", if (style.showPills) 1 else 0)
                    put("dim_alpha", style.backdropDimAlpha)
                    put("overlay_on_screen", if (style.overlayOnScreen) 1 else 0)
                }
                db.insertWithOnConflict(TABLE, null, cv, SQLiteDatabase.CONFLICT_REPLACE)
            }
        }
    }

    private class Helper(context: Context) : SQLiteOpenHelper(context, DB_NAME, null, DB_VERSION) {
        override fun onCreate(db: SQLiteDatabase) {
            db.execSQL(
                """
                CREATE TABLE IF NOT EXISTS $TABLE (
                    id INTEGER PRIMARY KEY,
                    plate_text TEXT NOT NULL,
                    size_name TEXT NOT NULL,
                    car_color TEXT NOT NULL,
                    glow_primary TEXT NOT NULL,
                    glow_secondary TEXT NOT NULL,
                    bg_color TEXT NOT NULL,
                    floor_color TEXT NOT NULL,
                    angle TEXT NOT NULL,
                    show_pills INTEGER NOT NULL,
                    dim_alpha REAL NOT NULL,
                    overlay_on_screen INTEGER NOT NULL DEFAULT 1
                )
                """.trimIndent()
            )
        }

        override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
            if (oldVersion < 2) {
                runCatching {
                    db.execSQL("ALTER TABLE $TABLE ADD COLUMN overlay_on_screen INTEGER NOT NULL DEFAULT 1")
                }
            }
        }
    }
}
