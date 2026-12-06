package com.andrerinas.openheadunit.profile

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.view.animation.DecelerateInterpolator
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import com.andrerinas.openheadunit.aap.AapService

class ProfileChooserActivity : Activity() {

    private lateinit var listContainer: LinearLayout
    private lateinit var cardView: LinearLayout

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.argb(185, 0, 0, 0))
            setOnClickListener { finishWithFade() }
        }

        val cardBg = GradientDrawable().apply {
            setColor(Color.parseColor("#050508"))
            cornerRadius = dp(24).toFloat()
            setStroke(dp(1), Color.argb(34, 255, 255, 255))
        }

        cardView = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = cardBg
            setPadding(dp(22), dp(20), dp(22), dp(20))
            isClickable = true
            elevation = dp(18).toFloat()
            scaleX = 0.88f
            scaleY = 0.88f
            alpha = 0f
        }

        val headerRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(0, 0, 0, dp(4))
        }

        val title = TextView(this).apply {
            text = "Choose profile"
            setTextColor(Color.WHITE)
            textSize = 20f
            typeface = Typeface.create("sans-serif-medium", Typeface.BOLD)
            layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
        }
        headerRow.addView(title)

        val closeBtn = TextView(this).apply {
            text = "✕"
            setTextColor(Color.parseColor("#9AA1AB"))
            textSize = 18f
            setPadding(dp(10), dp(4), dp(4), dp(4))
            setOnClickListener { finishWithFade() }
        }
        headerRow.addView(closeBtn)
        cardView.addView(headerRow)

        val subtitle = TextView(this).apply {
            text = "Only the selected phone can connect to Auto"
            setTextColor(Color.parseColor("#8A8F99"))
            textSize = 12.5f
            setPadding(0, 0, 0, dp(14))
        }
        cardView.addView(subtitle)

        val scroll = ScrollView(this).apply {
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply { weight = 1f }
        }
        listContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        scroll.addView(listContainer)
        cardView.addView(scroll)

        val addBtnBg = GradientDrawable().apply {
            setColor(Color.parseColor("#24FF0000"))
            cornerRadius = dp(14).toFloat()
            setStroke(dp(1), Color.parseColor("#FF0000"))
        }
        val addBtn = TextView(this).apply {
            text = "+   Add new phone"
            setTextColor(Color.WHITE)
            textSize = 14.5f
            typeface = Typeface.create("sans-serif-medium", Typeface.BOLD)
            gravity = Gravity.CENTER
            background = addBtnBg
            setPadding(dp(16), dp(13), dp(16), dp(13))
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply { topMargin = dp(14) }
            setOnClickListener {
                ProfileWhitelist.startNewPairingMode(this@ProfileChooserActivity)
                notifyAstraProfileChanged()
                val target = packageManager.getLaunchIntentForPackage("com.astra.dash")?.apply {
                    putExtra("open_pair", true)
                } ?: packageManager.getLaunchIntentForPackage(packageName)
                if (target != null) {
                    target.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    startActivity(target)
                }
                finishWithFade()
            }
        }
        cardView.addView(addBtn)

        val cardParams = LinearLayout.LayoutParams(dp(420), ViewGroup.LayoutParams.WRAP_CONTENT).apply {
            marginStart = dp(24)
            marginEnd = dp(24)
        }
        root.addView(cardView, cardParams)
        setContentView(root)

        populateProfiles()
        cardView.animate()
            .scaleX(1f)
            .scaleY(1f)
            .alpha(1f)
            .setDuration(240)
            .setInterpolator(DecelerateInterpolator(2.4f))
            .start()
    }

    private fun populateProfiles() {
        listContainer.removeAllViews()
        val profiles = ProfileWhitelist.getPairedPhones(this)
        val activeName = ProfileWhitelist.getActiveProfileName(this)
        val pairing = ProfileWhitelist.isPairingMode(this)

        if (profiles.isEmpty()) {
            val empty = TextView(this).apply {
                text = "No saved phones yet. Tap + below to pair a new phone."
                setTextColor(Color.parseColor("#7D838E"))
                textSize = 13.5f
                setPadding(dp(8), dp(16), dp(8), dp(16))
            }
            listContainer.addView(empty)
            return
        }

        profiles.forEach { profile ->
            val isSelected = !pairing && activeName == profile.name
            val rowBg = GradientDrawable().apply {
                setColor(if (isSelected) Color.parseColor("#1AFF0000") else Color.parseColor("#0E0E13"))
                cornerRadius = dp(14).toFloat()
                setStroke(
                    dp(1),
                    if (isSelected) Color.parseColor("#FF0000") else Color.parseColor("#1C1C24")
                )
            }

            val row = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                background = rowBg
                setPadding(dp(16), dp(13), dp(14), dp(13))
                layoutParams = LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                ).apply { bottomMargin = dp(8) }
                setOnClickListener {
                    ProfileWhitelist.selectProfile(this@ProfileChooserActivity, profile)
                    notifyAstraProfileChanged()
                    finishWithFade()
                }
            }

            val dot = View(this).apply {
                background = GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(if (isSelected) Color.parseColor("#FF0000") else Color.parseColor("#3A3F4B"))
                }
                layoutParams = LinearLayout.LayoutParams(dp(10), dp(10)).apply {
                    marginEnd = dp(12)
                }
            }
            row.addView(dot)

            val textCol = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
            }
            textCol.addView(TextView(this).apply {
                text = profile.name
                setTextColor(Color.WHITE)
                textSize = 15f
                typeface = Typeface.create("sans-serif-medium", Typeface.BOLD)
            })
            val detail = buildString {
                if (profile.btMac.isNotBlank()) append(profile.btMac)
                if (profile.lastIp.isNotBlank()) {
                    if (isNotEmpty()) append("  •  ")
                    append(profile.lastIp)
                }
                if (isEmpty()) append("Ready for Astra Link")
            }
            textCol.addView(TextView(this).apply {
                text = detail
                setTextColor(Color.parseColor("#7D838E"))
                textSize = 11.5f
            })
            row.addView(textCol)

            if (isSelected) {
                row.addView(TextView(this).apply {
                    text = "ACTIVE"
                    setTextColor(Color.parseColor("#FF2A2A"))
                    textSize = 11f
                    typeface = Typeface.create("sans-serif-medium", Typeface.BOLD)
                })
            }

            listContainer.addView(row)
        }
    }

    private fun notifyAstraProfileChanged() {
        runCatching {
            sendBroadcast(Intent("com.astra.dash.ACTION_PROFILE_CHANGED").apply {
                setPackage("com.astra.dash")
            })
        }
    }

    private fun finishWithFade() {
        cardView.animate()
            .scaleX(0.9f)
            .scaleY(0.9f)
            .alpha(0f)
            .setDuration(150)
            .withEndAction {
                finish()
                overridePendingTransition(0, 0)
            }
            .start()
    }

    private fun dp(v: Int): Int = (v * resources.displayMetrics.density).toInt()
}
