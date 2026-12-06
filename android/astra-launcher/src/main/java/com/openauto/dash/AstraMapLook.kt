package com.openauto.dash

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.util.Log
import androidx.core.content.ContextCompat
import org.maplibre.android.annotations.Icon
import org.maplibre.android.annotations.IconFactory
import org.maplibre.android.annotations.MarkerOptions
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.style.expressions.Expression
import org.maplibre.android.style.layers.BackgroundLayer
import org.maplibre.android.style.layers.FillExtrusionLayer
import org.maplibre.android.style.layers.FillLayer
import org.maplibre.android.style.layers.LineLayer
import org.maplibre.android.style.layers.PropertyFactory
import org.maplibre.android.style.layers.SymbolLayer
import org.maplibre.android.style.layers.Layer
import org.maplibre.android.maps.Style
import org.maplibre.android.style.layers.Property
import org.maplibre.android.style.light.Position

/**
 * Astra's own map: black ground, every road in a shade of Astra red (the
 * bigger, the brighter), the buildings dark red; only water stays blue.
 * Recolours the layers of the OpenMapTiles styles (OpenFreeMap) in place,
 * by source layer, like the dusk look; a style with other layers keeps its own.
 * The destination is a red house pin; the car stands on the map in 3D (MapCar3D).
 */
internal object AstraMapLook {

    private fun c(hex: String) = Expression.color(android.graphics.Color.parseColor(hex))

    fun apply(style: Style) {
        runCatching {
            for (layer in style.layers) runCatching { paint(layer) }
                .onFailure { Log.w("AstraMapLook", "layer ${layer.id}: ${it.message}") }
        }.onFailure { Log.w("AstraMapLook", "red map not applied: ${it.message}") }
        // A low, warm light from the side: the buildings' walls and roofs part in
        // shade, so the city stands up in 3D instead of reading as flat red blocks.
        runCatching {
            style.light?.apply {
                anchor = Property.ANCHOR_VIEWPORT
                position = Position(1.4f, 210f, 55f)
                setColor("#FFD8D0")
                intensity = 0.55f
            }
        }.onFailure { Log.w("AstraMapLook", "map light: ${it.message}") }
    }

    private fun paint(layer: Layer) {
        when (layer) {
            is BackgroundLayer -> layer.setProperties(PropertyFactory.backgroundColor(c("#070404")))
            is FillLayer -> when (layer.sourceLayer) {
                "water" -> layer.setProperties(PropertyFactory.fillColor(c("#0A2747")), PropertyFactory.fillOpacity(1f))
                "park" -> layer.setProperties(PropertyFactory.fillColor(c("#120707")))
                "landcover" -> layer.setProperties(PropertyFactory.fillColor(c("#0F0606")))
                "landuse" -> layer.setProperties(PropertyFactory.fillColor(c("#100606")))
                "building" -> layer.setProperties(PropertyFactory.fillColor(c("#260B09")), PropertyFactory.fillOutlineColor(c("#2A0E0C")))
                "aeroway" -> layer.setProperties(PropertyFactory.fillColor(c("#1A0A09")))
                else -> {}
            }
            is LineLayer -> when (layer.sourceLayer) {
                "waterway" -> layer.setProperties(PropertyFactory.lineColor(c("#0E3360")))
                "transportation" -> {
                    val casing = "casing" in layer.id || "outline" in layer.id
                    if (casing) layer.setProperties(PropertyFactory.lineColor(c("#1A0403")))
                    else layer.setProperties(
                        PropertyFactory.lineColor(
                            Expression.match(
                                Expression.get("class"), c("#6A120C"),
                                Expression.stop("motorway", c("#FF1A12")),
                                Expression.stop("trunk", c("#E5170F")),
                                Expression.stop("primary", c("#D0160E")),
                                Expression.stop("secondary", c("#A8140D")),
                                Expression.stop("tertiary", c("#8A120C")),
                                Expression.stop("rail", c("#3B2524")),
                                Expression.stop("transit", c("#3B2524")),
                                Expression.stop("path", c("#4A0E0A"))
                            )
                        )
                    )
                    if ("tunnel" in layer.id) layer.setProperties(PropertyFactory.lineOpacity(0.45f))
                }
                "boundary" -> layer.setProperties(PropertyFactory.lineColor(c("#5C1915")))
                "aeroway" -> layer.setProperties(PropertyFactory.lineColor(c("#2A0E0C")))
                "building" -> layer.setProperties(PropertyFactory.lineColor(c("#2A0E0C")))
                else -> {}
            }
            is SymbolLayer -> {
                val water = layer.sourceLayer == "water_name" || layer.sourceLayer == "waterway"
                val road = layer.sourceLayer == "transportation_name"
                layer.setProperties(
                    PropertyFactory.textColor(c(if (water) "#6FA3E0" else if (road) "#E2B8B4" else "#F3E9E8")),
                    PropertyFactory.textHaloColor(c("#000000")),
                    PropertyFactory.textHaloWidth(1.4f)
                )
                // Shop and point icons in the grey of the stock style do not fit: dimmed.
                if (layer.sourceLayer == "poi") layer.setProperties(PropertyFactory.iconOpacity(0.55f))
            }
            is FillExtrusionLayer -> layer.setProperties(
                PropertyFactory.fillExtrusionColor(
                    Expression.interpolate(
                        Expression.linear(), Expression.toNumber(Expression.coalesce(Expression.get("render_height"), Expression.literal(0))),
                        Expression.stop(0, c("#1E0807")), Expression.stop(40, c("#3A0E0B")), Expression.stop(150, c("#6A1712"))
                    )
                ),
                PropertyFactory.fillExtrusionVerticalGradient(true),
                PropertyFactory.fillExtrusionOpacity(0.92f)
            )
            else -> {}
        }
    }

    private var pinIcon: Icon? = null

    /** The red house pin for a destination. */
    fun pin(context: Context): Icon? {
        pinIcon?.let { return it }
        return runCatching {
            val d = ContextCompat.getDrawable(context, R.drawable.map_destination)!!
            val bmp = Bitmap.createBitmap(d.intrinsicWidth, d.intrinsicHeight, Bitmap.Config.ARGB_8888)
            d.setBounds(0, 0, bmp.width, bmp.height)
            d.draw(Canvas(bmp))
            IconFactory.getInstance(context).fromBitmap(bmp)
        }.getOrNull().also { pinIcon = it }
    }

    /** A destination marker: the red pin where there is one, the stock marker otherwise. */
    fun destination(context: Context, at: LatLng): MarkerOptions =
        MarkerOptions().position(at).also { m -> pin(context)?.let { m.icon(it) } }
}
