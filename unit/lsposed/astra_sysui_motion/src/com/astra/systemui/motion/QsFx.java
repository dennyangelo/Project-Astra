package com.astra.systemui.motion;

import android.content.res.ColorStateList;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.LinearGradient;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.SweepGradient;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.view.Choreographer;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.SeekBar;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

import de.robv.android.xposed.XposedBridge;

/**
 * Quick settings in the Astra look, with the music in it.
 *
 *  - every card is pure black with a hairline rim; a red light runs along the rim
 *    (two comets): calm and breathing when idle, faster and brighter with the bass,
 *    a red-white flash on every kick and a soft red light falling in from the top;
 *  - opening follows the panel itself: the cards cascade in with the pull
 *    (staggered rise, fade, tilt and scale, all a function of how far the shade
 *    is open), so a slow pull, a flick and a push back all stay glued to the
 *    notification panel; when the panel lands a light runs once around each card.
 * One VisRenderer drives all cards from one frame loop, only while QS is on screen.
 */
final class QsFx {

    private static final int RED = 0xFFFF1A12;

    private static View sQs;
    private static final List<View> sCards = new ArrayList<>();
    private static final VisRenderer sR = new VisRenderer(VisRenderer.MODE_STRIP);
    private static final float[] sBands = new float[SpectrumEngine.BANDS];
    private static SpectrumEngine sEngine;
    private static boolean sLoop, sAcquired;
    private static long sLastNs;
    private static float sFrac;
    private static long sIntroStart = -1;
    private static float sDp = 1f;
    private static View sHeader;
    private static long sSeqStart = -1;
    private static boolean sLapDone;

    // shared per-frame values the card drawables read
    static float sAngle, sBass, sKick, sElec, sAct, sTime;

    private QsFx() {
    }

    static void install(final View qs) {
        sQs = qs;
        sDp = qs.getResources().getDisplayMetrics().density;
        sEngine = SpectrumEngine.get(qs.getContext());
        qs.post(new Runnable() {
            @Override
            public void run() {
                restyle();
            }
        });
        qs.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int r, int b, int ol, int ot, int or, int ob) {
                if (sCards.isEmpty() && r - l > 0) restyle();
            }
        });
    }

    /* ------------------------------------------------------------ restyle */

    private static void restyle() {
        View qs = sQs;
        if (qs == null || qs.getWidth() <= 0) return;
        try {
            blacken(qs, "quick_settings_background");
            blacken(qs, "quick_settings_status_bar_background");
            View grad = find(qs, "quick_settings_gradient_view");
            if (grad != null) grad.setBackground(new ColorDrawable(0));

            sCards.clear();
            collect(qs, qs.getWidth());
            Collections.sort(sCards, new Comparator<View>() {
                @Override
                public int compare(View a, View b) {
                    int[] pa = new int[2], pb = new int[2];
                    a.getLocationOnScreen(pa);
                    b.getLocationOnScreen(pb);
                    return pa[1] != pb[1] ? pa[1] - pb[1] : pa[0] - pb[0];
                }
            });
            for (int i = 0; i < sCards.size(); i++) {
                View c = sCards.get(i);
                float r = 20 * sDp;
                Drawable bg = c.getBackground();
                if (bg instanceof GradientDrawable) {
                    try {
                        float cr = ((GradientDrawable) bg).getCornerRadius();
                        if (cr > 0) r = cr;
                    } catch (Throwable ignored) {
                    }
                }
                c.setBackground(new CardDrawable(r, i));
            }
            darkenSliders(qs);
            QsWidgets.install(qs);
            sHeader = find(qs, "quick_status_bar_system_icons");
            XposedBridge.log("AstraFx qs: " + sCards.size() + " cards restyled");
        } catch (Throwable t) {
            XposedBridge.log("AstraFx qs restyle: " + t);
        }
    }

    private static View find(View root, String id) {
        int rid = root.getResources().getIdentifier(id, "id", "com.android.systemui");
        return rid != 0 ? root.findViewById(rid) : null;
    }

    private static void blacken(View root, String id) {
        View v = find(root, id);
        if (v != null) v.setBackground(new ColorDrawable(0xFF000000));
    }

    /** Outermost views with a background that look like cards. */
    private static void collect(View v, int qsW) {
        if (v.getVisibility() != View.VISIBLE) return;
        int w = v.getWidth(), h = v.getHeight();
        if (v != sQs && v.getBackground() != null && !(v.getBackground() instanceof ColorDrawable)
                && w >= 250 * sDp && h >= 100 * sDp && w < qsW - 10 * sDp) {
            sCards.add(v);
            return;
        }
        if (v instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) collect(g.getChildAt(i), qsW);
        }
    }

    private static void darkenSliders(View v) {
        if (v instanceof SeekBar) {
            SeekBar sb = (SeekBar) v;
            sb.setProgressBackgroundTintList(ColorStateList.valueOf(0xFF151518));

            Drawable pd = sb.getProgressDrawable();
            if (pd instanceof android.graphics.drawable.LayerDrawable) {
                android.graphics.drawable.LayerDrawable ld = (android.graphics.drawable.LayerDrawable) pd;
                Drawable track = ld.findDrawableByLayerId(android.R.id.background);
                // QF's layer list has no background id: the track is its first layer
                if (track == null && ld.getNumberOfLayers() > 1) track = ld.getDrawable(0);
                // QF also fills secondaryProgress full width in the same grey: darken it too
                Drawable sec = ld.findDrawableByLayerId(android.R.id.secondaryProgress);
                if (sec != null) {
                    sec.mutate().setColorFilter(new android.graphics.PorterDuffColorFilter(
                            0xFF151518, android.graphics.PorterDuff.Mode.SRC_IN));
                }
                if (track != null) {
                    track.mutate().setColorFilter(new android.graphics.PorterDuffColorFilter(
                            0xFF151518, android.graphics.PorterDuff.Mode.SRC_IN));
                }
                // the fill in Astra red, not QF's pure #FF0000
                Drawable fill = ld.findDrawableByLayerId(android.R.id.progress);
                if (fill == null && ld.getNumberOfLayers() > 1) fill = ld.getDrawable(ld.getNumberOfLayers() - 1);
                if (fill != null && fill != track && fill != sec) {
                    fill.mutate().setColorFilter(new android.graphics.PorterDuffColorFilter(
                            0xFFFF1A12, android.graphics.PorterDuff.Mode.SRC_IN));
                }
            }
            // the capsule behind the slider (the QF layout draws it on the parent)
            View parent = (View) sb.getParent();
            if (parent != null && parent.getBackground() != null && !(parent.getBackground() instanceof CardDrawable)) {
                parent.getBackground().mutate().setColorFilter(new android.graphics.PorterDuffColorFilter(
                        0xFF151518, android.graphics.PorterDuff.Mode.SRC_IN));
            }
            if (sb.getBackground() != null) {
                sb.getBackground().mutate().setColorFilter(new android.graphics.PorterDuffColorFilter(
                        0xFF151518, android.graphics.PorterDuff.Mode.SRC_IN));
            }
        }
        if (v instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) darkenSliders(g.getChildAt(i));
        }
    }

    /* ----------------------------------------------------------- sequence */

    private static float outCubic(float t) {
        t = Math.max(0f, Math.min(1f, t));
        float u = 1f - t;
        return 1f - u * u * u;
    }

    /** Called with the panel's expansion fraction on every frame of a pull. */
    static void onExpand(float frac) {
        float prev = sFrac;
        sFrac = frac;
        if (frac > 0.001f && prev <= 0.001f) {
            // a new open
            sSeqStart = 0;
            sLapDone = false;
            sIntroStart = -1;
            if (sQs != null) {
                darkenSliders(sQs);
                QsWidgets.retile(sQs);   // tiles added or switched since (their disc, their touch)
            }
        }
        if (frac < 0.6f) sLapDone = false;      // pushed back: lap again on the next landing
        if (frac <= 0.001f) {
            sIntroStart = -1;
            sSeqStart = -1;
        }
        applySequence();
        if (frac > 0.001f) startLoop();
    }

    private static float outBack(float t, float s) {
        t = Math.max(0f, Math.min(1f, t)) - 1f;
        return t * t * ((s + 1f) * t + s) + 1f;
    }

    /**
     * The open sequence as a function of the shade's open fraction f (0..1), so it
     * moves exactly with the notification panel:
     *   header slides down over the first third, the gear winds in;
     *   card i rises out of the depth over its own slice of f (staggered):
     *   rise, fade, scale with a soft overshoot, rotationX 24deg -> 0;
     *   the last card lands when the panel lands, then a light laps each card.
     */
    private static void applySequence() {
        if (sSeqStart < 0) return;
        float f = sFrac;
        int n = sCards.size();
        float span = 0.6f;
        float st = n > 1 ? Math.min(0.07f, (0.97f - span) / (n - 1)) : 0f;
        for (int i = 0; i < n; i++) {
            View c = sCards.get(i);
            float k = Math.max(0f, Math.min(1f, (f - 0.03f - i * st) / span));
            float e = outCubic(k);
            float sc = 0.9f + 0.1f * outBack(k, 1.15f);
            c.setCameraDistance(9000 * sDp);
            c.setPivotY(0f);
            c.setPivotX(c.getWidth() / 2f);
            c.setAlpha(Math.min(1f, e * 1.15f));
            c.setTranslationY((1f - e) * 44 * sDp);
            c.setRotationX((1f - e) * 24f);
            c.setScaleX(sc);
            c.setScaleY(sc);
        }
        if (sHeader != null) {
            float k = outCubic(f / 0.35f);
            sHeader.setAlpha(k);
            sHeader.setTranslationY((1f - k) * -14 * sDp);
        }
        ImageView g = QsWidgets.sGear;
        if (g != null) {
            float k = outCubic((f - 0.05f) / 0.6f);
            g.setRotation(-150f * (1f - k));
            g.setAlpha(k);
        }
        if (!sLapDone && f >= 0.985f) {
            sLapDone = true;
            sIntroStart = android.os.SystemClock.uptimeMillis();
        }
    }

    /** 0..1 progress of the landing light for card i (or -1 when not running). */
    static float intro(int i) {
        if (sIntroStart < 0) return -1f;
        float t = (android.os.SystemClock.uptimeMillis() - sIntroStart) / 1000f - i * 0.07f;
        if (t < 0f) return -1f;
        float k = t / 0.62f;
        return k >= 1f ? -1f : k;
    }

    /* --------------------------------------------------------- frame loop */

    private static final Choreographer.FrameCallback FRAME = new Choreographer.FrameCallback() {
        @Override
        public void doFrame(long ns) {
            View qs = sQs;
            boolean on = qs != null && qs.isShown() && qs.getWindowVisibility() == View.VISIBLE && sFrac > 0.001f;
            if (!on) {
                sLoop = false;
                if (sAcquired) {
                    sEngine.release();
                    sAcquired = false;
                }
                return;
            }
            float dt = sLastNs == 0 ? 1f / 60f : Math.min(0.05f, (ns - sLastNs) / 1e9f);
            sLastNs = ns;
            boolean active = sEngine.isActive();
            if (active) sEngine.read(sBands);
            sR.step(dt, active ? sBands : null, active);
            sTime += dt;
            sBass = sR.bass();
            sKick = sR.kick();
            sElec = sR.elec();
            sAct = active ? Math.min(1f, sAct + dt * 4f) : Math.max(0f, sAct - dt * 2f);
            float speed = 38f + 300f * sR.energy() + 220f * sKick;   // degrees per second
            sAngle = (sAngle + speed * dt) % 360f;
            applySequence();
            QsWidgets.frame(dt);
            for (View c : sCards) {
                Drawable d = c.getBackground();
                if (d instanceof CardDrawable) d.invalidateSelf();
            }
            Choreographer.getInstance().postFrameCallback(this);
        }
    };

    private static void startLoop() {
        if (sLoop || sEngine == null) return;
        sLoop = true;
        sLastNs = 0;
        if (!sAcquired) {
            sEngine.acquire();
            sAcquired = true;
        }
        Choreographer.getInstance().postFrameCallback(FRAME);
    }

    /* ------------------------------------------------------------- card */

    private static final class CardDrawable extends Drawable {
        private final float radius;
        private final int index;
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint hair = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rim = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint flash = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint top = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final Matrix m = new Matrix();
        private SweepGradient comets, head;
        private LinearGradient topGlow;

        CardDrawable(float radius, int index) {
            this.radius = radius;
            this.index = index;
            fill.setColor(0xFF000000);
            // an always-lit thin LED rim, as on Astra's cards and the ball
            hair.setStyle(Paint.Style.STROKE);
            hair.setStrokeWidth(1.2f * sDp);
            hair.setColor(0x59FF1A12);
            rim.setStyle(Paint.Style.STROKE);
            rim.setStrokeWidth(1.6f * sDp);
            flash.setStyle(Paint.Style.STROKE);
            flash.setStrokeWidth(1.4f * sDp);
            flash.setColor(0xFFFF3A1E);
        }

        @Override
        protected void onBoundsChange(Rect b) {
            float cx = b.exactCenterX(), cy = b.exactCenterY();
            int t = 0x00FF1A12;
            comets = new SweepGradient(cx, cy,
                    new int[]{t, t, RED, t, t, RED, t},
                    new float[]{0f, 0.13f, 0.25f, 0.32f, 0.63f, 0.75f, 0.82f});
            head = new SweepGradient(cx, cy,
                    new int[]{t, t, 0xFFFF3A1E, 0xFFFF5A3C, t},
                    new float[]{0f, 0.72f, 0.95f, 0.985f, 1f});
            topGlow = new LinearGradient(0, b.top, 0, b.top + 70 * sDp,
                    new int[]{0x66FF1A12, 0x00FF1A12}, null, Shader.TileMode.CLAMP);
            // OLED black with a faint red light from the top edge
            fill.setShader(new LinearGradient(0, b.top, 0, b.top + Math.min(b.height(), 120 * sDp),
                    new int[]{0xFF140403, 0xFF000000}, null, Shader.TileMode.CLAMP));
        }

        @Override
        public void draw(Canvas c) {
            Rect b = getBounds();
            float in = 0.8f * sDp;
            rect.set(b.left + in, b.top + in, b.right - in, b.bottom - in);
            c.drawRoundRect(rect, radius, radius, fill);
            c.drawRoundRect(rect, radius, radius, hair);

            // light falling in from the top, with the bass
            float tg = 0.12f * sAct * sBass + 0.35f * sKick;
            if (tg > 0.01f && topGlow != null) {
                top.setShader(topGlow);
                top.setAlpha(Math.round(255 * Math.min(1f, tg)));
                c.drawRoundRect(rect, radius, radius, top);
            }

            if (comets != null) {
                float cx = b.exactCenterX(), cy = b.exactCenterY();
                float breath = 0.5f + 0.5f * (float) Math.sin(sTime * 1.7f + index);
                float idle = 1f - sAct;
                float a = idle * (0.28f + 0.17f * breath) + sAct * (0.3f + 0.7f * sBass) + 0.5f * sKick;
                m.setRotate(sAngle + index * 47f, cx, cy);
                comets.setLocalMatrix(m);
                rim.setShader(comets);
                rim.setAlpha(Math.round(255 * Math.min(1f, a)));
                c.drawRoundRect(rect, radius, radius, rim);

                // landing light: one fast lap with a white-hot head
                float it = intro(index);
                if (it >= 0f) {
                    float k = outCubic(it);
                    m.setRotate(-90f + 360f * k - 360f, cx, cy);
                    head.setLocalMatrix(m);
                    rim.setShader(head);
                    rim.setAlpha(Math.round(255 * (1f - it * it)));
                    c.drawRoundRect(rect, radius, radius, rim);
                }
            }
            // kick: the whole rim flares red-white
            float f = sKick * (0.3f + 0.6f * sElec);
            if (f > 0.02f) {
                flash.setAlpha(Math.round(255 * Math.min(1f, f)));
                c.drawRoundRect(rect, radius, radius, flash);
            }
        }

        @Override
        public void setAlpha(int alpha) {
        }

        @Override
        public void setColorFilter(ColorFilter cf) {
        }

        @Override
        public int getOpacity() {
            return PixelFormat.TRANSLUCENT;
        }
    }
}
