package com.astra.systemui.motion;

import android.animation.ValueAnimator;
import android.bluetooth.BluetoothAdapter;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.net.wifi.WifiManager;
import android.os.SystemClock;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.animation.OvershootInterpolator;
import android.view.animation.PathInterpolator;
import android.widget.ImageView;

import java.util.ArrayList;
import java.util.List;

/**
 * The interactive bits of quick settings in the Astra look:
 *
 *  - WiFi / Bluetooth: QF draws them as baked bitmaps that only flip when the
 *    radio has finished switching. They are replaced by a drawn circle that reacts
 *    to the tap at once (optimistic): the red fill blooms out of the centre (or
 *    drains back into it), a spinner runs while the radio is still switching, and
 *    the real state corrects it if the switch does not happen. Lit, the circle's
 *    glow breathes with the bass.
 *  - Every toggle tile: a red ring bursts out of the icon when it is tapped.
 *  - The settings gear: a drawn white gear in a hairline ring, spinning a quarter
 *    turn on press; it winds in as part of the open sequence.
 */
final class QsWidgets {

    private static final int RED = 0xFFFF1A1A;
    private static final PathInterpolator EASE_OUT = new PathInterpolator(0.2f, 0.9f, 0.25f, 1f);

    static final List<Toggle> TOGGLES = new ArrayList<>();
    static ImageView sGear;
    private static float sDp = 1f;

    private QsWidgets() {
    }

    static void install(View qs) {
        sDp = qs.getResources().getDisplayMetrics().density;
        Context ctx = qs.getContext();
        TOGGLES.clear();
        toggle(qs, "wifi_icon", true, ctx);
        toggle(qs, "bt_icon", false, ctx);
        gear(qs);
        tiles(qs);
    }

    /** Per frame from QsFx while QS is on screen. */
    static void frame(float dt) {
        for (Toggle t : TOGGLES) t.step(dt);
    }

    private static View find(View root, String id) {
        int rid = root.getResources().getIdentifier(id, "id", "com.android.systemui");
        return rid != 0 ? root.findViewById(rid) : null;
    }

    /** Runs our animation and then the view's own touch handling (never replaces it). */
    private static void wrapTouch(final View v, final View.OnTouchListener ours) {
        View.OnTouchListener orig = null;
        try {
            java.lang.reflect.Field fi = View.class.getDeclaredField("mListenerInfo");
            fi.setAccessible(true);
            Object info = fi.get(v);
            if (info != null) {
                java.lang.reflect.Field fl = info.getClass().getDeclaredField("mOnTouchListener");
                fl.setAccessible(true);
                orig = (View.OnTouchListener) fl.get(info);
            }
        } catch (Throwable ignored) {
        }
        if (orig instanceof Wrapped) return;   // installed already
        final View.OnTouchListener o = orig;
        v.setOnTouchListener(new Wrapped() {
            @Override
            public boolean onTouch(View view, MotionEvent ev) {
                ours.onTouch(view, ev);
                return o != null && o.onTouch(view, ev);
            }
        });
    }

    private abstract static class Wrapped implements View.OnTouchListener {
    }

    private static boolean isTap(View v, MotionEvent ev) {
        return ev.getActionMasked() == MotionEvent.ACTION_UP
                && ev.getX() >= 0 && ev.getY() >= 0 && ev.getX() <= v.getWidth() && ev.getY() <= v.getHeight();
    }

    private static void press(View v, MotionEvent ev) {
        int a = ev.getActionMasked();
        if (a == MotionEvent.ACTION_DOWN) {
            v.animate().cancel();
            v.animate().scaleX(0.9f).scaleY(0.9f).setDuration(70).setInterpolator(EASE_OUT).start();
        } else if (a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL) {
            v.animate().cancel();
            v.animate().scaleX(1f).scaleY(1f).setDuration(320).setInterpolator(new OvershootInterpolator(2.4f)).start();
        }
    }

    /* =============================================================== toggles */

    private static void toggle(View qs, String id, boolean wifi, Context ctx) {
        View v = find(qs, id);
        if (!(v instanceof ImageView)) return;
        final ImageView iv = (ImageView) v;
        final Toggle t = new Toggle(iv, wifi, ctx.getApplicationContext());
        TOGGLES.add(t);
        iv.setImageAlpha(0);                       // the baked bitmap stays, invisible
        iv.getOverlay().add(t);
        t.setBounds(0, 0, Math.max(1, iv.getWidth()), Math.max(1, iv.getHeight()));
        iv.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View vv, int l, int tp, int r, int b, int ol, int ot, int or, int ob) {
                t.setBounds(0, 0, r - l, b - tp);
            }
        });
        wrapTouch(iv, new View.OnTouchListener() {
            @Override
            public boolean onTouch(View view, MotionEvent ev) {
                press(view, ev);
                if (isTap(view, ev)) t.tap();
                return false;
            }
        });
    }

    static final class Toggle extends Drawable {
        private final ImageView host;
        private final boolean wifi;
        private final Context ctx;
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rim = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint glyph = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint spin = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint burst = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();
        private final RectF arc = new RectF();

        private boolean real, target;
        private long tapAt = -1;
        private float f;          // shown fill 0..1
        private float spinA;      // spinner angle
        private float spinK;      // spinner visibility
        private float burstT = 1f;
        private float poll;

        Toggle(ImageView host, boolean wifi, Context ctx) {
            this.host = host;
            this.wifi = wifi;
            this.ctx = ctx;
            rim.setStyle(Paint.Style.STROKE);
            rim.setStrokeWidth(1.2f * sDp);
            rim.setColor(0xFF2A2A2E);
            glyph.setStyle(Paint.Style.STROKE);
            glyph.setStrokeCap(Paint.Cap.ROUND);
            glyph.setStrokeJoin(Paint.Join.ROUND);
            glyph.setColor(0xFFFFFFFF);
            spin.setStyle(Paint.Style.STROKE);
            spin.setStrokeCap(Paint.Cap.ROUND);
            spin.setStrokeWidth(2.4f * sDp);
            spin.setColor(0xFFFFFFFF);
            burst.setStyle(Paint.Style.STROKE);
            burst.setColor(RED);
            real = target = readOn();
            f = real ? 1f : 0f;
        }

        /** On, or on its way to on. */
        private boolean readOn() {
            try {
                if (wifi) {
                    WifiManager wm = (WifiManager) ctx.getSystemService(Context.WIFI_SERVICE);
                    int s = wm.getWifiState();
                    return s == WifiManager.WIFI_STATE_ENABLED || s == WifiManager.WIFI_STATE_ENABLING;
                }
                BluetoothAdapter a = BluetoothAdapter.getDefaultAdapter();
                int s = a == null ? BluetoothAdapter.STATE_OFF : a.getState();
                return s == BluetoothAdapter.STATE_ON || s == BluetoothAdapter.STATE_TURNING_ON;
            } catch (Throwable t) {
                return real;
            }
        }

        /** Fully switched (not on its way)? */
        private boolean settled() {
            try {
                if (wifi) {
                    int s = ((WifiManager) ctx.getSystemService(Context.WIFI_SERVICE)).getWifiState();
                    return s == WifiManager.WIFI_STATE_ENABLED || s == WifiManager.WIFI_STATE_DISABLED;
                }
                BluetoothAdapter a = BluetoothAdapter.getDefaultAdapter();
                int s = a == null ? BluetoothAdapter.STATE_OFF : a.getState();
                return s == BluetoothAdapter.STATE_ON || s == BluetoothAdapter.STATE_OFF;
            } catch (Throwable t) {
                return true;
            }
        }

        void tap() {
            target = !target;
            tapAt = SystemClock.uptimeMillis();
            burstT = 0f;
            invalidateSelf();
        }

        void step(float dt) {
            poll -= dt;
            if (poll <= 0f) {
                poll = 0.15f;
                real = readOn();
                long since = tapAt < 0 ? Long.MAX_VALUE : SystemClock.uptimeMillis() - tapAt;
                // the radio did not start switching (or gave up): show the truth
                if (real != target && since > 1500) target = real;
                if (real == target && settled()) tapAt = -1;
            }
            float want = target ? 1f : 0f;
            f += (want - f) * (1f - (float) Math.exp(-dt / 0.055f));
            boolean busy = tapAt >= 0;
            spinK += ((busy ? 1f : 0f) - spinK) * (1f - (float) Math.exp(-dt / 0.08f));
            spinA = (spinA + dt * 420f) % 360f;
            if (burstT < 1f) burstT = Math.min(1f, burstT + dt / 0.42f);
            invalidateSelf();
        }

        @Override
        public void draw(Canvas c) {
            Rect b = getBounds();
            float cx = b.exactCenterX(), cy = b.exactCenterY();
            float r = Math.min(b.width(), b.height()) / 2f - 2f * sDp;
            if (r <= 2f) return;
            float e = 1f - (1f - f) * (1f - f);   // ease out

            // music: a red halo breathing with the bass while lit
            float halo = e * (0.18f + 0.6f * QsFx.sBass + 0.5f * QsFx.sKick);
            if (halo > 0.02f) {
                burst.setStrokeWidth(5f * sDp);
                burst.setAlpha(Math.round(255 * Math.min(1f, halo) * 0.45f));
                c.drawCircle(cx, cy, r + 2f * sDp, burst);
            }
            // dark base, then the red blooming out of the centre
            fill.setColor(0xFF0E0E10);
            c.drawCircle(cx, cy, r, fill);
            if (e > 0.004f) {
                fill.setColor(RED);
                c.drawCircle(cx, cy, r * e, fill);
            }
            rim.setAlpha(Math.round(255 * (1f - e)));
            c.drawCircle(cx, cy, r - rim.getStrokeWidth() / 2f, rim);

            // switching: a white arc chasing round the rim
            if (spinK > 0.02f) {
                float in = 4f * sDp;
                arc.set(cx - r + in, cy - r + in, cx + r - in, cy + r - in);
                spin.setAlpha(Math.round(200 * spinK));
                c.drawArc(arc, spinA, 70f, false, spin);
            }
            // tap: a ring bursts out
            if (burstT < 1f) {
                float k = 1f - (1f - burstT) * (1f - burstT) * (1f - burstT);
                burst.setStrokeWidth((3.2f - 2.6f * k) * sDp);
                burst.setAlpha(Math.round(255 * (1f - burstT)));
                c.drawCircle(cx, cy, r * (1f + 0.42f * k), burst);
            }
            // glyph
            float g = r * 0.42f;
            glyph.setStrokeWidth(Math.max(2f, r * 0.075f));
            glyph.setAlpha(255);
            if (wifi) drawWifi(c, cx, cy + g * 0.38f, g);
            else drawBt(c, cx, cy, g);
        }

        private void drawWifi(Canvas c, float cx, float cy, float g) {
            for (int i = 1; i <= 3; i++) {
                float rr = g * (0.42f + 0.3f * i);
                arc.set(cx - rr, cy - rr, cx + rr, cy + rr);
                c.drawArc(arc, 225f, 90f, false, glyph);
            }
            fill.setColor(0xFFFFFFFF);
            c.drawCircle(cx, cy, Math.max(2f, g * 0.12f), fill);
        }

        private void drawBt(Canvas c, float cx, float cy, float g) {
            float h = g, w = g * 0.5f;
            path.rewind();
            path.moveTo(cx - w, cy - h * 0.5f);
            path.lineTo(cx + w, cy + h * 0.5f);
            path.lineTo(cx, cy + h);
            path.lineTo(cx, cy - h);
            path.lineTo(cx + w, cy - h * 0.5f);
            path.lineTo(cx - w, cy + h * 0.5f);
            c.drawPath(path, glyph);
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

    /* ================================================================== gear */

    private static void gear(View qs) {
        View v = find(qs, "iv_settings");
        if (!(v instanceof ImageView)) return;
        sGear = (ImageView) v;
        sGear.setImageDrawable(new GearDrawable());
        sGear.setScaleType(ImageView.ScaleType.FIT_XY);
        wrapTouch(sGear, new View.OnTouchListener() {
            @Override
            public boolean onTouch(View view, MotionEvent ev) {
                press(view, ev);
                if (ev.getActionMasked() == MotionEvent.ACTION_DOWN) {
                    view.animate().rotationBy(90f).setDuration(420)
                            .setInterpolator(new OvershootInterpolator(1.6f)).start();
                }
                return false;
            }
        });
    }

    /** A white gear (8 teeth, open hub) inside a hairline ring. */
    private static final class GearDrawable extends Drawable {
        private final Paint ring = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint body = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();

        GearDrawable() {
            ring.setStyle(Paint.Style.STROKE);
            ring.setColor(0xFF2E2E33);
            body.setStyle(Paint.Style.STROKE);
            body.setStrokeJoin(Paint.Join.ROUND);
            body.setColor(0xFFFFFFFF);
        }

        @Override
        public void draw(Canvas c) {
            Rect b = getBounds();
            float cx = b.exactCenterX(), cy = b.exactCenterY();
            float r = Math.min(b.width(), b.height()) / 2f;
            ring.setStrokeWidth(Math.max(1f, r * 0.05f));
            c.drawCircle(cx, cy, r - ring.getStrokeWidth(), ring);
            float ro = r * 0.56f, ri = r * 0.43f, hole = r * 0.2f;
            int teeth = 8;
            path.rewind();
            for (int i = 0; i < teeth * 4; i++) {
                double a = Math.PI * 2 * i / (teeth * 4) - Math.PI / 2;
                float rr = (i % 4 == 1 || i % 4 == 2) ? ro : ri;
                float x = cx + (float) Math.cos(a) * rr, y = cy + (float) Math.sin(a) * rr;
                if (i == 0) path.moveTo(x, y);
                else path.lineTo(x, y);
            }
            path.close();
            body.setStrokeWidth(Math.max(1.5f, r * 0.09f));
            c.drawPath(path, body);
            c.drawCircle(cx, cy, hole, body);
        }

        @Override
        public int getIntrinsicWidth() {
            return Math.round(36 * sDp);
        }

        @Override
        public int getIntrinsicHeight() {
            return Math.round(36 * sDp);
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

    /* ================================================================= tiles */

    /** Every tile icon gets the red ring burst on tap. */
    static void retile(View qs) {
        try {
            tiles(qs);
        } catch (Throwable ignored) {
        }
    }

    private static void tiles(View v) {
        if (v.getId() == android.R.id.icon && v instanceof ImageView) {
            View tile = v;
            while (tile.getParent() instanceof View && !tile.isClickable()) tile = (View) tile.getParent();
            final View icon = v;
            // A stock Android switch tile (Hotspot) draws a bare glyph where QF's own tiles
            // have a disc in the picture: give it the same disc, red when on.
            // QF's own tiles are baked bitmaps with the disc in them; stock and app tiles
            // (Hotspot, Location, Astra's tiles) are bare vector glyphs.
            Drawable dr = ((ImageView) v).getDrawable();
            boolean bare = dr != null && !baked(dr);
            if (bare && !(v.getBackground() instanceof SwitchDisc)) {
                android.util.Log.i("AstraFx", "qs disc for " + dr.getClass().getSimpleName());
                int pad = Math.round(Math.min(v.getWidth(), v.getHeight()) * 0.27f);
                if (pad <= 0) pad = Math.round(28 * sDp);
                v.setBackground(new SwitchDisc(tile));
                v.setPadding(pad, pad, pad, pad);
                ((ImageView) v).setScaleType(ImageView.ScaleType.FIT_CENTER);
            }
            if (tile.isClickable()) {
                wrapTouch(tile, new View.OnTouchListener() {
                    @Override
                    public boolean onTouch(View view, MotionEvent ev) {
                        if (isTap(view, ev)) burstOn(view, icon);
                        return false;
                    }
                });
            }
        }
        if (v instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) tiles(g.getChildAt(i));
        }
    }

    /** QF's own tiles are bitmaps (often in a state list) with the disc painted in. */
    private static boolean baked(Drawable d) {
        for (int i = 0; i < 4 && d != null; i++) {
            if (d instanceof android.graphics.drawable.BitmapDrawable
                    || d instanceof android.graphics.drawable.NinePatchDrawable) return true;
            if (d instanceof android.graphics.drawable.DrawableContainer
                    || d instanceof android.graphics.drawable.DrawableWrapper) {
                Drawable c = d.getCurrent();
                if (c == d && d instanceof android.graphics.drawable.DrawableWrapper)
                    c = ((android.graphics.drawable.DrawableWrapper) d).getDrawable();
                if (c == d) return false;
                d = c;
                continue;
            }
            return false;
        }
        return false;
    }

    /** The disc behind a stock switch tile's glyph: red when the tile says it is on. */
    private static final class SwitchDisc extends Drawable {
        private final View tile;
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint ring = new Paint(Paint.ANTI_ALIAS_FLAG);

        SwitchDisc(View tile) {
            this.tile = tile;
            ring.setStyle(Paint.Style.STROKE);
            ring.setStrokeWidth(1.4f * sDp);
            ring.setColor(0xFF2A2A2E);
        }

        private boolean on() {
            try {
                android.view.accessibility.AccessibilityNodeInfo n = tile.createAccessibilityNodeInfo();
                boolean c = n.isChecked();
                n.recycle();
                return c;
            } catch (Throwable t) {
                return false;
            }
        }

        @Override
        public void draw(Canvas c) {
            Rect b = getBounds();
            float cx = b.exactCenterX(), cy = b.exactCenterY();
            float r = Math.min(b.width(), b.height()) / 2f - 2f * sDp;
            boolean lit = on();
            fill.setColor(lit ? RED : 0xFF0E0E10);
            c.drawCircle(cx, cy, r, fill);
            if (!lit) c.drawCircle(cx, cy, r - ring.getStrokeWidth() / 2f, ring);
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

    private static void burstOn(final View tile, View icon) {
        int[] a = new int[2], b = new int[2];
        icon.getLocationInWindow(a);
        tile.getLocationInWindow(b);
        final float cx = a[0] - b[0] + icon.getWidth() / 2f, cy = a[1] - b[1] + icon.getHeight() / 2f;
        final float r = Math.min(icon.getWidth(), icon.getHeight()) / 2f - 2f * sDp;
        final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setStyle(Paint.Style.STROKE);
        p.setColor(RED);
        final float[] k = new float[1];
        final Drawable d = new Drawable() {
            @Override
            public void draw(Canvas c) {
                float t = k[0];
                float e = 1f - (1f - t) * (1f - t) * (1f - t);
                p.setStrokeWidth((3.2f - 2.6f * e) * sDp);
                p.setAlpha(Math.round(255 * (1f - t)));
                c.drawCircle(cx, cy, r * (1f + 0.45f * e), p);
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
        };
        d.setBounds(0, 0, tile.getWidth(), tile.getHeight());
        tile.getOverlay().add(d);
        ValueAnimator va = ValueAnimator.ofFloat(0f, 1f);
        va.setDuration(420);
        va.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(ValueAnimator an) {
                k[0] = (float) an.getAnimatedValue();
                d.invalidateSelf();
                tile.invalidate();
            }
        });
        va.addListener(new android.animation.AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(android.animation.Animator an) {
                tile.getOverlay().remove(d);
            }
        });
        va.start();
    }
}
