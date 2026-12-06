package com.astra.systemui.motion;

import android.animation.Animator;
import android.animation.ValueAnimator;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothProfile;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewPropertyAnimator;
import android.view.animation.PathInterpolator;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.TextView;

import java.util.List;

import de.robv.android.xposed.IXposedHookLoadPackage;
import de.robv.android.xposed.XC_MethodHook;
import de.robv.android.xposed.XposedBridge;
import de.robv.android.xposed.XposedHelpers;
import de.robv.android.xposed.callbacks.XC_LoadPackage;

public class SystemUIMotionHook implements IXposedHookLoadPackage {

    private static final String SYSUI_PKG = "com.android.systemui";
    private static final String NAVBAR_PKG = "com.qf.navigationbar";
    private static final int SLOT_DP = 64;
    private static final int EDGE_DP = 8;
    private static final int RIGHT_PAD_DP = 68;
    private static final int WIFI_INK_HALF_PX = 9;
    private static final int BT_INK_HALF_PX = 7;
    private static final int CAPTION_GAP_PX = 6;
    private static final int TAG_ATTACHED = 0x7f0a9999;
    private static final int TAG_TILE_STATE = 0x7f0a999a;
    private static final int TAG_TILE_ANIM = 0x7f0a999b;

    private static final int COLOR_NEON_RED = 0xFFFF0000;

    private static final int[] BT_PROFILES = {
            BluetoothProfile.HEADSET,
            BluetoothProfile.A2DP,
            19, // HID_DEVICE
            BluetoothProfile.GATT,
            BluetoothProfile.GATT_SERVER,
            11, // A2DP_SINK
            16, // HEADSET_CLIENT
            5   // PAN
    };

    private static final PathInterpolator EASE_OUT = new PathInterpolator(0.22f, 1f, 0.36f, 1f);
    /** Release: a small overshoot, so a key "springs" back instead of sliding. */
    private static final android.view.animation.OvershootInterpolator SPRING =
            new android.view.animation.OvershootInterpolator(2.4f);

    private String lastLoggedState = "";
    private View trackedQs = null;

    @Override
    public void handleLoadPackage(XC_LoadPackage.LoadPackageParam lpparam) throws Throwable {
        if ("android".equals(lpparam.packageName)) {
            SystemServerFx.hook(lpparam.classLoader);
            return;
        }
        if (NAVBAR_PKG.equals(lpparam.packageName)) {
            XposedBridge.log("AstraSystemUIMotion: hooking com.qf.navigationbar");
            hookNavBarButtons();
            NavBarFx.hook(lpparam.classLoader);
            return;
        }
        if (!SYSUI_PKG.equals(lpparam.packageName)) return;
        XposedBridge.log("AstraSystemUIMotion: hooking com.android.systemui");

        hookStatusBarLabels(lpparam.classLoader);
        hookQuickSettingsMotion(lpparam.classLoader);
        hookQsTileColorAndProfile(lpparam.classLoader);
        ShadeFx.hook(lpparam.classLoader);
    }

    private void hookNavBarButtons() {
        try {
            XposedBridge.hookAllMethods(ViewGroup.class, "onAttachedToWindow", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        attachNavTouchRecursive((View) param.thisObject);
                    } catch (Throwable ignored) {
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion nav hook err: " + t);
        }
    }

    private void attachNavTouchRecursive(View v) {
        if (v == null) return;
        boolean track = v.getClass().getName().endsWith("VolumeBarView")
                || v.getClass().getName().endsWith("VolumeWidget");
        if (v.isClickable() && !track && v.getWidth() < 300 && v.getTag(TAG_ATTACHED) == null) {
            v.setTag(TAG_ATTACHED, Boolean.TRUE);
            // Keep the button's own touch listener (the QF volume +/- keys do their
            // stepping and hold-to-repeat in one): ours only adds the animation.
            final View.OnTouchListener orig = RecentsKey.isBack(v) ? RecentsKey.install(v)
                    : existingTouchListener(v);
            v.setOnTouchListener(new View.OnTouchListener() {
                @Override
                public boolean onTouch(View view, MotionEvent ev) {
                    int act = ev.getActionMasked();
                    if (act == MotionEvent.ACTION_DOWN) {
                        // instant: the glow is there on the very first frame
                        view.animate().cancel();
                        view.animate().scaleX(0.9f).scaleY(0.9f)
                                .setDuration(40L).setInterpolator(EASE_OUT).withLayer().start();
                        pressGlow(view, true);
                    } else if (act == MotionEvent.ACTION_UP || act == MotionEvent.ACTION_CANCEL) {
                        view.animate().cancel();
                        view.animate().scaleX(1f).scaleY(1f)
                                .setDuration(220L).setInterpolator(SPRING).withLayer().start();
                        pressGlow(view, false);
                    }
                    return orig != null && orig.onTouch(view, ev);
                }
            });
        }
        if (v instanceof ViewGroup) {
            ViewGroup vg = (ViewGroup) v;
            for (int i = 0; i < vg.getChildCount(); i++) {
                attachNavTouchRecursive(vg.getChildAt(i));
            }
        }
    }

    private static View.OnTouchListener existingTouchListener(View v) {
        try {
            java.lang.reflect.Field fi = View.class.getDeclaredField("mListenerInfo");
            fi.setAccessible(true);
            Object info = fi.get(v);
            if (info == null) return null;
            java.lang.reflect.Field fl = info.getClass().getDeclaredField("mOnTouchListener");
            fl.setAccessible(true);
            return (View.OnTouchListener) fl.get(info);
        } catch (Throwable t) {
            return null;
        }
    }

    private static final int TAG_GLOW = 0x7f0a999c;

    /** Red glow on a nav button: full on press (no fade-in), quick fade on release. */
    private void pressGlow(final View target, boolean down) {
        int w = target.getWidth(), h = target.getHeight();
        if (w <= 0 || h <= 0) return;
        Object tag = target.getTag(TAG_GLOW);
        final android.graphics.drawable.GradientDrawable g;
        if (tag instanceof android.graphics.drawable.GradientDrawable) {
            g = (android.graphics.drawable.GradientDrawable) tag;
        } else {
            g = new android.graphics.drawable.GradientDrawable();
            g.setGradientType(android.graphics.drawable.GradientDrawable.RADIAL_GRADIENT);
            g.setColors(new int[]{0xD0FF1A1A, 0x55FF1A1A, 0x00FF1A1A});
            g.setGradientRadius(Math.max(w, h) * 0.62f);
            target.setTag(TAG_GLOW, g);
            target.getOverlay().add(g);
        }
        g.setBounds(0, 0, w, h);
        Object run = target.getTag(TAG_GLOW + 1);
        if (run instanceof ValueAnimator) ((ValueAnimator) run).cancel();
        if (down) {
            g.setAlpha(255);
            target.invalidate();
            return;
        }
        ValueAnimator va = ValueAnimator.ofInt(255, 0);
        va.setDuration(180L);
        va.setInterpolator(EASE_OUT);
        va.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(ValueAnimator anim) {
                g.setAlpha((Integer) anim.getAnimatedValue());
                target.invalidate();
            }
        });
        target.setTag(TAG_GLOW + 1, va);
        va.start();
    }

    private void sweepRedLight(final View target) {
        if (target == null) return;
        final int w = target.getWidth();
        final int h = target.getHeight();
        if (w <= 0 || h <= 0) return;
        final android.graphics.drawable.GradientDrawable sweep = new android.graphics.drawable.GradientDrawable(
                android.graphics.drawable.GradientDrawable.Orientation.TL_BR,
                new int[]{0xCCFF0000, 0x55FF3333, 0x00FF0000});
        sweep.setCornerRadius(14f * target.getResources().getDisplayMetrics().density);
        sweep.setBounds(0, 0, w, h);
        target.getOverlay().add(sweep);
        ValueAnimator va = ValueAnimator.ofInt(220, 0);
        va.setDuration(320L);
        va.setInterpolator(EASE_OUT);
        va.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(ValueAnimator anim) {
                int a = (Integer) anim.getAnimatedValue();
                sweep.setAlpha(a);
                target.invalidate();
            }
        });
        va.addListener(new android.animation.AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(Animator animation) {
                target.getOverlay().remove(sweep);
            }
        });
        va.start();
    }

    private void hookStatusBarLabels(ClassLoader cl) {
        try {
            Class<?> phoneBarCls = XposedHelpers.findClass(
                    "com.android.systemui.statusbar.phone.PhoneStatusBarView", cl);
            XposedBridge.hookAllMethods(phoneBarCls, "onFinishInflate", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        attachLabelsToBar((ViewGroup) param.thisObject);
                    } catch (Throwable t) {
                        XposedBridge.log("AstraSystemUIMotion attachLabels err: " + t);
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion hookStatusBarLabels err: " + t);
        }
    }

    private void attachLabelsToBar(final ViewGroup bar) {
        if ("attached".equals(bar.getTag(TAG_ATTACHED))) return;
        bar.setTag(TAG_ATTACHED, "attached");
        final Context ctx = bar.getContext();
        final android.content.res.Resources res = ctx.getResources();
        EdgeBackFx.start(ctx.getApplicationContext());
        float density = res.getDisplayMetrics().density;
        int edge = Math.round(EDGE_DP * density);
        // Align left/right status bar contents flush to edges (8dp)
        try {
            int contentsId = res.getIdentifier("status_bar_contents", "id", SYSUI_PKG);
            View contents = contentsId != 0 ? bar.findViewById(contentsId) : null;
            if (contents != null) {
                contents.setPadding(edge, contents.getPaddingTop(), edge, contents.getPaddingBottom());
            }
        } catch (Throwable ignored) {
        }
        // The stock bluetooth / wifi icons sit in SystemUI's fixed 64dp grid with no
        // room for a caption; this bar draws both pairs itself (see placePairs).
        hideStockRadioIcons(ctx);

        final RightPairs rp = new RightPairs();
        rp.bar = bar;
        rp.overlay = new FrameLayout(ctx);
        rp.btIcon = makeGlyph(ctx);
        rp.wifiIcon = makeGlyph(ctx);
        rp.btLabel = makeCaption(ctx);
        rp.wifiLabel = makeCaption(ctx);
        rp.ids = new int[]{
                res.getIdentifier("power_key", "id", SYSUI_PKG),
                res.getIdentifier("recent_apps", "id", SYSUI_PKG)};
        rp.tvVolt = res.getIdentifier("tv_battery_power", "id", SYSUI_PKG);
        rp.ivVolt = res.getIdentifier("iv_battery_power", "id", SYSUI_PKG);
        rp.tvVol = res.getIdentifier("tv_volume", "id", SYSUI_PKG);
        for (View v : new View[]{rp.btIcon, rp.btLabel, rp.wifiIcon, rp.wifiLabel}) {
            rp.overlay.addView(v, new FrameLayout.LayoutParams(1, 1));
        }
        bar.getOverlay().add(rp.overlay);

        bar.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int r, int b,
                                       int ol, int ot, int or, int ob) {
                placePairs(rp);
            }
        });
        bar.getViewTreeObserver().addOnGlobalLayoutListener(
                new android.view.ViewTreeObserver.OnGlobalLayoutListener() {
                    @Override
                    public void onGlobalLayout() {
                        hideKeys(rp);
                    }
                });

        final Handler handler = new Handler(Looper.getMainLooper());
        final Runnable updateTask = new Runnable() {
            @Override
            public void run() {
                if (bar.isAttachedToWindow()) {
                    readRadios(ctx, rp);
                    String st = rp.ssid + "|" + rp.bt + "|" + bar.getWidth() + "x" + bar.getHeight();
                    if (!st.equals(lastLoggedState)) {
                        lastLoggedState = st;
                        XposedBridge.log("AstraSystemUIMotion labels: " + st);
                    }
                    hideKeys(rp);
                    placePairs(rp);
                }
                handler.removeCallbacks(this);
                handler.postDelayed(this, 1500L);
            }
        };

        try {
            IntentFilter filter = new IntentFilter();
            filter.addAction(WifiManager.NETWORK_STATE_CHANGED_ACTION);
            filter.addAction(WifiManager.WIFI_STATE_CHANGED_ACTION);
            filter.addAction(WifiManager.RSSI_CHANGED_ACTION);
            filter.addAction(BluetoothDevice.ACTION_ACL_CONNECTED);
            filter.addAction(BluetoothDevice.ACTION_ACL_DISCONNECTED);
            filter.addAction(BluetoothAdapter.ACTION_STATE_CHANGED);
            ctx.registerReceiver(new BroadcastReceiver() {
                @Override
                public void onReceive(Context context, Intent intent) {
                    handler.removeCallbacks(updateTask);
                    handler.post(updateTask);
                }
            }, filter);
        } catch (Throwable ignored) {
        }
        handler.post(updateTask);
    }

    /** State of the self-drawn "[bt] name   [wifi] ssid" cluster on the right. */
    private static final class RightPairs {
        ViewGroup bar;
        FrameLayout overlay;
        ImageView btIcon, wifiIcon;
        TextView btLabel, wifiLabel;
        int[] ids;
        int tvVolt, ivVolt, tvVol;
        String ssid = "", bt = "";
        int btRes, wifiRes;
        boolean btOn, wifiOn;
    }

    private static final java.util.HashMap<Integer, android.graphics.Rect> INK = new java.util.HashMap<>();

    /** Bounding box of the non-transparent pixels of a drawable rendered at w x h. */
    private static android.graphics.Rect inkBox(android.graphics.drawable.Drawable d, int w, int h) {
        android.graphics.Bitmap bm = android.graphics.Bitmap.createBitmap(Math.max(1, w), Math.max(1, h),
                android.graphics.Bitmap.Config.ARGB_8888);
        android.graphics.Canvas c = new android.graphics.Canvas(bm);
        android.graphics.Rect old = new android.graphics.Rect(d.getBounds());
        d.setBounds(0, 0, w, h);
        d.draw(c);
        d.setBounds(old);
        int l = w, t = h, r = -1, b = -1;
        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                if ((bm.getPixel(x, y) >>> 24) > 40) {
                    if (x < l) l = x;
                    if (x > r) r = x;
                    if (y < t) t = y;
                    if (y > b) b = y;
                }
            }
        }
        bm.recycle();
        if (r < 0) return new android.graphics.Rect(0, 0, w, h);
        return new android.graphics.Rect(l, t, r + 1, b + 1);
    }

    private ImageView makeGlyph(Context ctx) {
        ImageView iv = new ImageView(ctx);
        iv.setScaleType(ImageView.ScaleType.FIT_XY);
        return iv;
    }

    private void hideStockRadioIcons(Context ctx) {
        try {
            String cur = Settings.Secure.getString(ctx.getContentResolver(), "icon_blacklist");
            java.util.LinkedHashSet<String> set = new java.util.LinkedHashSet<>();
            if (!TextUtils.isEmpty(cur)) {
                for (String s : cur.split(",")) if (!s.trim().isEmpty()) set.add(s.trim());
            }
            set.add("cast");
            if (set.add("bluetooth") | set.add("wifi")) {
                Settings.Secure.putString(ctx.getContentResolver(), "icon_blacklist", TextUtils.join(",", set));
            }
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion icon_blacklist: " + t);
        }
    }

    private void hideKeys(RightPairs rp) {
        for (int id : rp.ids) {
            if (id == 0) continue;
            View v = rp.bar.findViewById(id);
            if (v != null && v.getVisibility() != View.GONE) v.setVisibility(View.GONE);
        }
    }

    private void readRadios(Context ctx, RightPairs rp) {
        android.content.res.Resources res = ctx.getResources();
        String ssid = readSsid(ctx);
        int level = 0;
        boolean wifiOn = false;
        try {
            WifiManager wm = (WifiManager) ctx.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            wifiOn = wm != null && wm.isWifiEnabled();
            if (wifiOn && !TextUtils.isEmpty(ssid)) {
                WifiInfo info = wm.getConnectionInfo();
                if (info != null) level = WifiManager.calculateSignalLevel(info.getRssi(), 5);
            }
        } catch (Throwable ignored) {
        }
        rp.wifiOn = wifiOn && !TextUtils.isEmpty(ssid);
        rp.ssid = !wifiOn ? "Off" : TextUtils.isEmpty(ssid) ? "WiFi" : ssid;
        rp.wifiRes = res.getIdentifier("stat_sys_wifi_signal_" + level + "_fully", "drawable", SYSUI_PKG);

        String bt = readBtName(ctx);
        boolean btOn = false;
        try {
            BluetoothAdapter a = BluetoothAdapter.getDefaultAdapter();
            btOn = a != null && a.isEnabled();
        } catch (Throwable ignored) {
        }
        rp.btOn = btOn;
        rp.bt = !btOn ? "Off" : TextUtils.isEmpty(bt) ? "Bluetooth" : bt;
        rp.btRes = res.getIdentifier(TextUtils.isEmpty(bt) ? "stat_sys_data_bluetooth"
                : "stat_sys_data_bluetooth_connected", "drawable", SYSUI_PKG);
    }

    private static int[] posIn(View v, View root) {
        int[] a = new int[2], b = new int[2];
        v.getLocationInWindow(a);
        root.getLocationInWindow(b);
        return new int[]{a[0] - b[0], a[1] - b[1]};
    }

    /** Ink rect (in bar coordinates) of what an ImageView draws. */
    private static android.graphics.Rect drawnInk(ImageView iv, View root) {
        android.graphics.drawable.Drawable d = iv.getDrawable();
        if (d == null || iv.getWidth() <= 0) return null;
        int dw = Math.max(1, d.getIntrinsicWidth()), dh = Math.max(1, d.getIntrinsicHeight());
        android.graphics.Rect ink = inkBox(d.getConstantState() != null ? d.getConstantState().newDrawable().mutate() : d, dw, dh);
        android.graphics.RectF r = new android.graphics.RectF(ink);
        iv.getImageMatrix().mapRect(r);
        int[] p = posIn(iv, root);
        r.offset(p[0] + iv.getPaddingLeft(), p[1] + iv.getPaddingTop());
        return new android.graphics.Rect(Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom));
    }

    /** Left edge of the text ink of a TextView, in bar coordinates. */
    private static int textInkLeft(TextView tv, View root) {
        return textInk(tv, root)[0];
    }

    /** {inkLeft, inkRight, baselineY} of a single-line TextView, in bar coordinates. */
    private static int[] textInk(TextView tv, View root) {
        int[] p = posIn(tv, root);
        float lineLeft = tv.getLayout() != null ? tv.getLayout().getLineLeft(0) : 0f;
        String t = tv.getText().toString();
        android.graphics.Rect b = new android.graphics.Rect();
        tv.getPaint().getTextBounds(t, 0, t.length(), b);
        int x0 = p[0] + tv.getTotalPaddingLeft() + Math.round(lineLeft);
        return new int[]{x0 + b.left, x0 + b.right, p[1] + tv.getBaseline()};
    }

    private void placePairs(RightPairs rp) {
        try {
            ViewGroup bar = rp.bar;
            int w = bar.getWidth();
            int h = bar.getHeight();
            if (w <= 0 || h <= 0) return;
            float density = bar.getResources().getDisplayMetrics().density;
            TextView tvVolt = rp.tvVolt != 0 ? (TextView) bar.findViewById(rp.tvVolt) : null;
            ImageView ivVolt = rp.ivVolt != 0 ? (ImageView) bar.findViewById(rp.ivVolt) : null;
            TextView tvVol = rp.tvVol != 0 ? (TextView) bar.findViewById(rp.tvVol) : null;

            // Reference: the voltage cell "12.2V [battery]" on the left.
            int gap = CAPTION_GAP_PX;
            int groupGap = Math.round(16 * density);
            int rightEnd = w - Math.round(26 * density);
            int inkH = 14;
            int inkCy = h / 2;
            int baseline = -1;
            boolean refOk = tvVolt != null && ivVolt != null && tvVolt.isShown() && ivVolt.isShown()
                    && tvVolt.getWidth() > 0 && tvVolt.getLayout() != null;
            if (refOk) {
                rp.btLabel.setTextSize(TypedValue.COMPLEX_UNIT_PX, tvVolt.getTextSize());
                rp.wifiLabel.setTextSize(TypedValue.COMPLEX_UNIT_PX, tvVolt.getTextSize());
                rp.btLabel.setTypeface(tvVolt.getTypeface());
                rp.wifiLabel.setTypeface(tvVolt.getTypeface());
                rp.btLabel.setTextColor(tvVolt.getCurrentTextColor());
                rp.wifiLabel.setTextColor(tvVolt.getCurrentTextColor());
                int[] ti = textInk(tvVolt, bar);
                baseline = ti[2];
                android.graphics.Rect bat = drawnInk(ivVolt, bar);
                int textRight = ti[1];
                int left = ti[0];
                rightEnd = w - left;
                if (bat != null) {
                    inkH = Math.max(8, bat.height());
                    inkCy = bat.centerY();
                    int g = bat.left - textRight;   // ink to ink
                    if (g >= 2 && g <= 20) gap = g;
                    if (tvVol != null && tvVol.isShown() && tvVol.getLayout() != null) {
                        int gg = textInkLeft(tvVol, bar) - bat.right;
                        if (gg >= 6 && gg <= 60) groupGap = gg;
                    }
                }
            }
            int color = rp.wifiLabel.getCurrentTextColor();

            // right to left: ssid, wifi glyph, gap, bt name, bt glyph
            int x = rightEnd;
            x = placeText(rp.wifiLabel, rp.ssid, 14, x, baseline, h);
            // the scaled glyph's ink edge rounds one pixel short of its box
            x -= gap - 1;
            x = placeGlyph(rp.wifiIcon, rp.wifiRes, x, inkH, inkCy, color, rp.wifiOn);
            x -= groupGap;
            x = placeText(rp.btLabel, rp.bt, 12, x, baseline, h);
            x -= gap - 1;
            placeGlyph(rp.btIcon, rp.btRes, x, inkH, inkCy, color, rp.btOn);
            rp.wifiLabel.setAlpha(rp.wifiOn ? 1f : 0.55f);
            rp.btLabel.setAlpha(rp.btOn ? 1f : 0.55f);

            rp.overlay.measure(
                    View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                    View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY));
            rp.overlay.layout(0, 0, w, h);
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion placePairs: " + t);
        }
    }

    /** Lays a caption out so its ink ends at {@code right}; returns its ink left. */
    private int placeText(TextView tv, String text, int maxChars, int inkRight, int baseline, int barH) {
        String out = text.length() > maxChars ? text.substring(0, maxChars - 1) + "…" : text;
        if (!out.equals(tv.getText().toString())) tv.setText(out);
        tv.setPadding(0, 0, 0, 0);
        tv.setIncludeFontPadding(true);
        tv.setGravity(Gravity.START | Gravity.TOP);
        android.graphics.Paint.FontMetricsInt fm = tv.getPaint().getFontMetricsInt();
        android.graphics.Rect b = new android.graphics.Rect();
        tv.getPaint().getTextBounds(out, 0, out.length(), b);
        int adv = (int) Math.ceil(tv.getPaint().measureText(out));
        int th = fm.bottom - fm.top;
        // with includeFontPadding the first baseline sits at -fm.top inside the view
        int base = baseline >= 0 ? baseline : (barH + (-fm.ascent)) / 2;
        FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) tv.getLayoutParams();
        lp.width = Math.max(adv, b.right) + 2;
        lp.height = th;
        lp.gravity = Gravity.START | Gravity.TOP;
        lp.leftMargin = inkRight - b.right;
        lp.topMargin = base + fm.top;
        tv.setLayoutParams(lp);
        if (tv.getVisibility() != View.VISIBLE) tv.setVisibility(View.VISIBLE);
        return inkRight - b.right + b.left;
    }

    /** Lays a glyph out so its ink ends at {@code right} at ink height inkH; returns its ink left. */
    private int placeGlyph(ImageView iv, int resId, int right, int inkH, int inkCy, int color, boolean on) {
        if (resId == 0) {
            iv.setVisibility(View.GONE);
            return right;
        }
        if (!Integer.valueOf(resId).equals(iv.getTag())) {
            iv.setImageResource(resId);
            iv.setTag(resId);
        }
        android.graphics.drawable.Drawable d = iv.getDrawable();
        int dw = Math.max(1, d.getIntrinsicWidth()), dh = Math.max(1, d.getIntrinsicHeight());
        android.graphics.Rect ink = INK.get(resId);
        if (ink == null) {
            int sw = dw * 4, sh = dh * 4;
            android.graphics.Rect big = inkBox(d.getConstantState() != null
                    ? d.getConstantState().newDrawable().mutate() : d, sw, sh);
            ink = big;
            INK.put(resId, big);
        }
        // ink is measured at 4x the intrinsic size
        float s = inkH / (float) Math.max(1, ink.height());
        int vw = Math.round(dw * 4 * s), vh = Math.round(dh * 4 * s);
        int inkL = Math.round(ink.left * s), inkR = Math.round(ink.right * s);
        int inkT = Math.round(ink.top * s);
        FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) iv.getLayoutParams();
        lp.width = vw;
        lp.height = vh;
        lp.gravity = Gravity.START | Gravity.TOP;
        lp.leftMargin = right - inkR;
        lp.topMargin = inkCy - inkH / 2 - inkT;
        iv.setLayoutParams(lp);
        iv.setImageTintList(ColorStateList.valueOf(color));
        iv.setAlpha(on ? 1f : 0.4f);
        if (iv.getVisibility() != View.VISIBLE) iv.setVisibility(View.VISIBLE);
        return right - (inkR - inkL);
    }

    private void layoutOverlay(ViewGroup bar, FrameLayout overlay) {
        int w = bar.getWidth();
        if (w <= 0) {
            w = bar.getResources().getDisplayMetrics().widthPixels;
        }
        int h = Math.round(65f * bar.getResources().getDisplayMetrics().density);
        overlay.measure(
                View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY));
        overlay.layout(0, 0, w, h);
    }

    private TextView makeCaption(Context ctx) {
        TextView tv = new TextView(ctx);
        tv.setTextColor(0xFFFFFFFF);
        tv.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 12f);
        tv.setTypeface(Typeface.DEFAULT_BOLD);
        tv.setSingleLine(true);
        tv.setEllipsize(TextUtils.TruncateAt.END);
        tv.setVisibility(View.GONE);
        return tv;
    }

    private void addCaption(FrameLayout root, TextView tv, int leftPx, int widthPx) {
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                widthPx, FrameLayout.LayoutParams.WRAP_CONTENT);
        lp.gravity = Gravity.START | Gravity.CENTER_VERTICAL;
        lp.leftMargin = leftPx;
        root.addView(tv, lp);
    }

    private void setCaption(TextView tv, String text, int maxChars) {
        if (TextUtils.isEmpty(text)) {
            if (tv.getVisibility() != View.GONE) tv.setVisibility(View.GONE);
            return;
        }
        String out = text.length() > maxChars ? text.substring(0, maxChars - 1) + "\u2026" : text;
        if (!out.equals(tv.getText().toString())) tv.setText(out);
        if (tv.getVisibility() != View.VISIBLE) tv.setVisibility(View.VISIBLE);
    }

    private String readSsid(Context ctx) {
        try {
            WifiManager wm = (WifiManager) ctx.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wm == null || !wm.isWifiEnabled()) return "";
            WifiInfo info = wm.getConnectionInfo();
            if (info == null) return "";
            String ssid = info.getSSID();
            if (ssid == null || "<unknown ssid>".equals(ssid)) return "";
            if (ssid.startsWith("\"") && ssid.endsWith("\"") && ssid.length() >= 2) {
                ssid = ssid.substring(1, ssid.length() - 1);
            }
            return ssid;
        } catch (Throwable t) {
            return "";
        }
    }

    private String readBtName(Context ctx) {
        try {
            BluetoothManager bm = (BluetoothManager) ctx.getSystemService(Context.BLUETOOTH_SERVICE);
            if (bm == null) return "";
            BluetoothAdapter adapter = bm.getAdapter();
            if (adapter == null || !adapter.isEnabled()) return "";
            for (int profile : BT_PROFILES) {
                try {
                    List<BluetoothDevice> devs = bm.getConnectedDevices(profile);
                    if (devs != null) {
                        for (BluetoothDevice d : devs) {
                            if (d != null && !TextUtils.isEmpty(d.getName())) return d.getName();
                        }
                    }
                } catch (Throwable ignored) {
                }
            }
        } catch (Throwable ignored) {
        }
        return "";
    }

    private void hookQuickSettingsMotion(ClassLoader cl) {
        try {
            // Replace "dark" with "hotspot" in QSTileHost
            Class<?> hostCls = XposedHelpers.findClass(
                    "com.android.systemui.qs.QSTileHost", cl);
            XposedBridge.hookAllMethods(hostCls, "loadTileSpecs", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        @SuppressWarnings("unchecked")
                        List<String> specs = (List<String>) param.getResult();
                        if (specs != null) {
                            for (int i = 0; i < specs.size(); i++) {
                                if ("dark".equals(specs.get(i))) {
                                    specs.set(i, "hotspot");
                                }
                            }
                        }
                    } catch (Throwable ignored) {
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion QSTileHost err: " + t);
        }

        try {
            Class<?> qsCls = XposedHelpers.findClass(
                    "com.android.systemui.qs.QSContainerImpl", cl);
            XposedBridge.hookAllMethods(qsCls, "onFinishInflate", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    trackedQs = (View) param.thisObject;
                    attachTouchScaleRecursive(trackedQs);
                    XposedBridge.log("AstraSystemUIMotion: QSContainerImpl ready");
                }
            });

            Class<?> panelCls = XposedHelpers.findClass(
                    "com.android.systemui.statusbar.phone.PanelView", cl);
            // finger tracking + stretch/streak live in ShadeFx; the fling keeps
            // Android's velocity-matched curve (forcing a fixed duration breaks
            // the hand-off from the finger and reads as a stutter)
            XposedBridge.hookAllMethods(panelCls, "createHeightAnimator", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        Object res = param.getResult();
                        if (res instanceof android.animation.ValueAnimator) {
                            android.animation.ValueAnimator anim = (android.animation.ValueAnimator) res;
                            final View panel = (View) param.thisObject;
                            panel.setLayerType(View.LAYER_TYPE_HARDWARE, null);
                            if (trackedQs != null) trackedQs.setLayerType(View.LAYER_TYPE_HARDWARE, null);
                            anim.addListener(new android.animation.AnimatorListenerAdapter() {
                                @Override
                                public void onAnimationEnd(Animator animation) {
                                    panel.setLayerType(View.LAYER_TYPE_NONE, null);
                                    if (trackedQs != null) trackedQs.setLayerType(View.LAYER_TYPE_NONE, null);
                                }
                            });
                        }
                    } catch (Throwable ignored) {
                    }
                }
            });

            XposedBridge.hookAllMethods(panelCls, "expand", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    if (param.args != null && param.args.length > 0 && param.args[0] instanceof Boolean) {
                        param.args[0] = Boolean.TRUE;
                    }
                }
            });

            XposedBridge.hookAllMethods(panelCls, "collapse", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    if (param.args != null && param.args.length > 0 && param.args[0] instanceof Boolean) {
                        param.args[0] = Boolean.TRUE;
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion QS motion err: " + t);
        }
    }

    private void attachTouchScaleRecursive(View v) {
        if (v == null) return;
        if (v.isClickable() && v.getTag(TAG_ATTACHED) == null) {
            v.setTag(TAG_ATTACHED, Boolean.TRUE);
            v.setOnTouchListener(new View.OnTouchListener() {
                @Override
                public boolean onTouch(View view, MotionEvent ev) {
                    int act = ev.getActionMasked();
                    if (act == MotionEvent.ACTION_DOWN) {
                        view.animate().cancel();
                        view.animate().scaleX(0.93f).scaleY(0.93f)
                                .setDuration(110L).setInterpolator(EASE_OUT).start();
                    } else if (act == MotionEvent.ACTION_UP || act == MotionEvent.ACTION_CANCEL) {
                        view.animate().cancel();
                        view.animate().scaleX(1f).scaleY(1f)
                                .setDuration(360L).setInterpolator(SPRING).start();
                    }
                    return false;
                }
            });
        }
        if (v instanceof ViewGroup) {
            ViewGroup vg = (ViewGroup) v;
            for (int i = 0; i < vg.getChildCount(); i++) {
                attachTouchScaleRecursive(vg.getChildAt(i));
            }
        }
    }

    private void hookQsTileColorAndProfile(ClassLoader cl) {
        try {
            Class<?> tileCls = XposedHelpers.findClass(
                    "com.android.systemui.qs.tileimpl.QSTileBaseView", cl);

            XposedBridge.hookAllMethods(tileCls, "handleStateChanged", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    try {
                        if (param.args == null || param.args.length == 0 || param.args[0] == null) return;
                        Object stateObj = param.args[0];
                        View tile = (View) param.thisObject;
                        // Ensure active circle color is pure neon red
                        try {
                            XposedHelpers.setIntField(tile, "mColorActive", COLOR_NEON_RED);
                        } catch (Throwable ignored) {
                        }
                        CharSequence label = (CharSequence) XposedHelpers.getObjectField(stateObj, "label");
                        if (label != null && label.toString().toLowerCase().contains("profile")) {
                            Context ctx = tile.getContext();
                            boolean linked = false;
                            try {
                                linked = Settings.Global.getInt(ctx.getContentResolver(), "qf_profile_connected", 0) == 1;
                            } catch (Throwable ignored) {
                            }
                            if (!linked && !TextUtils.isEmpty(readBtName(ctx))) {
                                linked = true;
                            }
                            if (!linked) {
                                XposedHelpers.setIntField(stateObj, "state", 1);
                            }
                        }
                    } catch (Throwable ignored) {
                    }
                }

                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        if (param.args == null || param.args.length == 0 || param.args[0] == null) return;
                        final View tile = (View) param.thisObject;
                        int newState = XposedHelpers.getIntField(param.args[0], "state");
                        Object prevObj = tile.getTag(TAG_TILE_STATE);
                        int prevState = prevObj instanceof Integer ? (Integer) prevObj : -1;
                        tile.setTag(TAG_TILE_STATE, newState);

                        if (prevState != -1 && newState != prevState) {
                            animateTileColorTransition(tile, prevState, newState);
                        }
                    } catch (Throwable ignored) {
                    }
                }
            });

            XposedBridge.hookAllMethods(tileCls, "onTouchEvent", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        if (param.args != null && param.args.length > 0 && param.args[0] instanceof MotionEvent) {
                            MotionEvent ev = (MotionEvent) param.args[0];
                            View tile = (View) param.thisObject;
                            if (ev.getActionMasked() == MotionEvent.ACTION_DOWN) {
                                tile.animate().cancel();
                                tile.animate().scaleX(0.92f).scaleY(0.92f).setDuration(90L).start();
                            } else if (ev.getActionMasked() == MotionEvent.ACTION_UP
                                    || ev.getActionMasked() == MotionEvent.ACTION_CANCEL) {
                                tile.animate().cancel();
                                tile.animate().scaleX(1f).scaleY(1f).setDuration(360L)
                                        .setInterpolator(SPRING).start();
                            }
                        }
                    } catch (Throwable ignored) {
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraSystemUIMotion QSTileBaseView err: " + t);
        }
    }

    private void animateTileColorTransition(final View tile, final int fromState, final int toState) {
        tile.post(new Runnable() {
            @Override
            public void run() {
                try {
                    Object oldAnim = tile.getTag(TAG_TILE_ANIM);
                    if (oldAnim instanceof ValueAnimator) {
                        ((ValueAnimator) oldAnim).cancel();
                    }
                    Object oldSysAnim = XposedHelpers.getObjectField(tile, "mAnimator");
                    if (oldSysAnim instanceof ValueAnimator) {
                        ((ValueAnimator) oldSysAnim).cancel();
                    }
                    final ImageView bg = (ImageView) XposedHelpers.getObjectField(tile, "mBg");
                    if (bg == null) return;

                    int inactiveColor = XposedHelpers.getIntField(tile, "mColorInactive");
                    if (inactiveColor == 0) inactiveColor = 0xFF222226;
                    int activeColor = COLOR_NEON_RED;
                    int fromColor = (fromState == 2) ? activeColor : inactiveColor;
                    int toColor = (toState == 2) ? activeColor : inactiveColor;

                    ValueAnimator anim = ValueAnimator.ofArgb(fromColor, toColor);
                    anim.setDuration(toState == 2 ? 340L : 280L);
                    anim.setInterpolator(EASE_OUT);
                    anim.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() {
                        @Override
                        public void onAnimationUpdate(ValueAnimator va) {
                            int c = (Integer) va.getAnimatedValue();
                            bg.setImageTintList(ColorStateList.valueOf(c));
                            if (bg.getDrawable() != null) {
                                bg.getDrawable().setTint(c);
                            }
                        }
                    });
                    tile.setTag(TAG_TILE_ANIM, anim);
                    anim.start();

                    if (toState == 2) {
                        Object frameObj = XposedHelpers.getObjectField(tile, "mIconFrame");
                        if (frameObj instanceof View) {
                            final View frame = (View) frameObj;
                            frame.animate().cancel();
                            frame.setScaleX(0.88f);
                            frame.setScaleY(0.88f);
                            frame.animate().scaleX(1f).scaleY(1f).setDuration(300L)
                                    .setInterpolator(EASE_OUT).start();
                        }
                    }
                } catch (Throwable ignored) {
                }
            }
        });
    }
}
