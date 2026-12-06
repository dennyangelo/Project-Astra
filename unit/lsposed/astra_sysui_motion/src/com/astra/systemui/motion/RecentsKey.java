package com.astra.systemui.motion;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.os.IBinder;
import android.util.Log;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;

/**
 * The QF bar's back arrow becomes a Recents key: the icon is swapped for a recents
 * square and a tap opens the recent apps (StatusBarManagerService.toggleRecentApps; the
 * bar runs as the system uid, so that is allowed). Back stays reachable as a gesture/key.
 */
final class RecentsKey {
    private static final String TAG = "AstraFx";
    private static final String PKG = "com.qf.navigationbar";

    private RecentsKey() {
    }

    static boolean isBack(View v) {
        int id = v.getId();
        if (id == View.NO_ID) return false;
        Context c = v.getContext();
        return id == c.getResources().getIdentifier("layout_back", "id", PKG)
                || id == c.getResources().getIdentifier("iv_back", "id", PKG);
    }

    /** Swaps the icon; returns the touch handler that opens recents (replaces the stock one). */
    static View.OnTouchListener install(View v) {
        swapIcon(v);
        v.setOnClickListener(null);
        v.setOnLongClickListener(null);
        v.setLongClickable(false);
        return new View.OnTouchListener() {
            @Override
            public boolean onTouch(View view, MotionEvent ev) {
                if (ev.getActionMasked() == MotionEvent.ACTION_UP
                        && ev.getX() >= 0 && ev.getY() >= 0
                        && ev.getX() <= view.getWidth() && ev.getY() <= view.getHeight()) {
                    toggleRecents(view.getContext());
                }
                return true;    // the stock back handler never sees the touch
            }
        };
    }

    private static void swapIcon(View v) {
        final ImageView iv = firstImage(v);
        if (iv == null) {
            Log.w(TAG, "recents key: no icon in " + v);
            return;
        }
        Drawable old = iv.getDrawable();
        if (old instanceof RecentsIcon) return;
        float dp = v.getResources().getDisplayMetrics().density;
        int size = old != null && old.getIntrinsicWidth() > 0 ? old.getIntrinsicWidth() : Math.round(24 * dp);
        final RecentsIcon icon = new RecentsIcon(size, dp);
        iv.setImageTintList(null);
        iv.setImageDrawable(icon);
        // the stock bar re-sets its icons (theme/day-night): put ours back before the frame
        iv.getViewTreeObserver().addOnPreDrawListener(new android.view.ViewTreeObserver.OnPreDrawListener() {
            @Override
            public boolean onPreDraw() {
                if (iv.getDrawable() != icon) {
                    iv.setImageTintList(null);
                    iv.setImageDrawable(icon);
                }
                return true;
            }
        });
        Log.i(TAG, "back key is now recents");
    }

    private static ImageView firstImage(View v) {
        if (v instanceof ImageView) return (ImageView) v;
        if (v instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) {
                ImageView r = firstImage(g.getChildAt(i));
                if (r != null) return r;
            }
        }
        return null;
    }

    static void toggleRecents(Context c) {
        try {
            Class<?> sm = Class.forName("android.os.ServiceManager");
            IBinder b = (IBinder) sm.getMethod("getService", String.class).invoke(null, "statusbar");
            Class<?> stub = Class.forName("com.android.internal.statusbar.IStatusBarService$Stub");
            Object svc = stub.getMethod("asInterface", IBinder.class).invoke(null, b);
            svc.getClass().getMethod("toggleRecentApps").invoke(svc);
            return;
        } catch (Throwable t) {
            Log.w(TAG, "toggleRecentApps: " + t);
        }
        // fallback: the app-switch key
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    Runtime.getRuntime().exec(new String[]{"input", "keyevent", "187"}).waitFor();
                } catch (Throwable ignored) {
                }
            }
        }).start();
    }

    /**
     * Recents in the style of the stock house: solid white, same 34 dp box. A solid front
     * window with an outlined window behind it (top right), separated by a clear gap.
     */
    static final class RecentsIcon extends Drawable {
        private final int mSize;
        private final float mDp;
        private final Paint mFill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mLine = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mClear = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF mR = new RectF();
        private int mAlpha = 255;

        RecentsIcon(int ignored, float dp) {
            mDp = dp;
            mSize = Math.round(34 * dp);
            mFill.setColor(0xFFFFFFFF);
            mLine.setColor(0xFFFFFFFF);
            mLine.setStyle(Paint.Style.STROKE);
            mLine.setStrokeWidth(3.2f * dp);
            mClear.setXfermode(new android.graphics.PorterDuffXfermode(android.graphics.PorterDuff.Mode.CLEAR));
        }

        @Override
        public void draw(Canvas c) {
            android.graphics.Rect b = getBounds();
            float u = Math.min(b.width(), b.height()) / 34f;     // 34 units = the house's box
            float ox = b.exactCenterX() - 17f * u, oy = b.exactCenterY() - 17f * u;
            int sc = c.saveLayerAlpha(b.left, b.top, b.right, b.bottom, mAlpha);
            float r = 4.5f * u;
            // back window (outline)
            mLine.setStrokeWidth(3.2f * u);
            mR.set(ox + 11.6f * u, oy + 3.6f * u, ox + 30.4f * u, oy + 22.4f * u);
            c.drawRoundRect(mR, r, r, mLine);
            // gap around the front window
            mR.set(ox + 1.5f * u, oy + 9.5f * u, ox + 25.5f * u, oy + 33.5f * u);
            c.drawRoundRect(mR, r + 2f * u, r + 2f * u, mClear);
            // front window (solid)
            mR.set(ox + 3.5f * u, oy + 11.5f * u, ox + 23.5f * u, oy + 31.5f * u);
            c.drawRoundRect(mR, r, r, mFill);
            c.restoreToCount(sc);
        }

        @Override
        public int getIntrinsicWidth() {
            return mSize;
        }

        @Override
        public int getIntrinsicHeight() {
            return mSize;
        }

        @Override
        public void setAlpha(int a) {
            mAlpha = a;
            invalidateSelf();
        }

        @Override
        public void setColorFilter(ColorFilter cf) {
            mFill.setColorFilter(cf);
            mLine.setColorFilter(cf);
        }

        @Override
        public int getOpacity() {
            return PixelFormat.TRANSLUCENT;
        }
    }
}
