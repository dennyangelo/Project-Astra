package com.astra.systemui.motion;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;

/**
 * Safe area under the bottom bar (astra_nav_safe=1). Apps keep the size they have with the
 * bar up (768x970) all the time, so nothing ever re-lays out and the bar slides freely.
 * When the bar is away, this strip fills the 54 px under the app with the app's own bottom
 * edge carried downwards (each column the colour of the app's last rows), so the app's
 * background seems to continue to the screen edge.
 *
 * A TYPE_PHONE window: above the apps, below the bar, the ball and the status bar. It is
 * refreshed from the app layer (AppFreeze's handle) when the bar leaves and every 400 ms
 * while it is away, so a new app or page gets its own colour.
 */
final class SafeStrip {
    private static final String TAG = "AstraFx";
    private static final int TYPE_PHONE = 2002;
    private static final int SAMPLE_ROWS = 6;

    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static Handler sWork;
    private static StripView sView;
    private static WindowManager sWm;
    private static int sW, sH, sBar;
    private static volatile boolean sActive;

    private SafeStrip() {
    }

    /** Bar is leaving: sample the app's edge now, put the strip up, keep it fresh. */
    static void show(WindowManager wm, Context ctx, int w, int h, int bar) {
        sWm = wm;
        sW = w;
        sH = h;
        sBar = bar;
        if (sWork == null) {
            HandlerThread t = new HandlerThread("AstraSafeStrip");
            t.start();
            sWork = new Handler(t.getLooper());
        }
        if (sView == null) {
            sView = new StripView(ctx);
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT, bar, TYPE_PHONE,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                            | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                            | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                            | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                            | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
                    PixelFormat.OPAQUE);
            lp.gravity = Gravity.TOP | Gravity.LEFT;
            lp.y = h - bar;
            lp.windowAnimations = 0;
            lp.setTitle("AstraSafeStrip");
            try {
                wm.addView(sView, lp);
            } catch (Throwable t) {
                Log.w(TAG, "safe strip window: " + t);
                sView = null;
                return;
            }
        }
        sActive = true;
        sample();                       // synchronous first sample: right colour at once
        sWork.removeCallbacks(TICK);
        sWork.postDelayed(TICK, 400L);
    }

    /** Bar is back over it: stop refreshing (the strip stays, hidden under the bar). */
    static void pause() {
        sActive = false;
        if (sWork != null) sWork.removeCallbacks(TICK);
    }

    private static final Runnable TICK = new Runnable() {
        @Override
        public void run() {
            if (!sActive) return;
            sample();
            sWork.postDelayed(this, 400L);
        }
    };

    private static void sample() {
        try {
            int appBottom = sH - sBar;
            Bitmap hw = AppFreeze.capture(new Rect(0, appBottom - SAMPLE_ROWS, sW, appBottom));
            if (hw == null) return;
            Bitmap sw = hw.copy(Bitmap.Config.ARGB_8888, false);
            hw.recycle();
            int[] px = new int[sW * SAMPLE_ROWS];
            sw.getPixels(px, 0, sW, 0, 0, sW, SAMPLE_ROWS);
            sw.recycle();
            // per column: the average of the last rows (opaque; transparent -> black)
            int[] row = new int[sW];
            for (int x = 0; x < sW; x++) {
                int r = 0, g = 0, b = 0;
                for (int y = 0; y < SAMPLE_ROWS; y++) {
                    int c = px[y * sW + x];
                    int a = (c >>> 24) & 255;
                    r += ((c >> 16) & 255) * a / 255;
                    g += ((c >> 8) & 255) * a / 255;
                    b += (c & 255) * a / 255;
                }
                row[x] = 0xFF000000 | ((r / SAMPLE_ROWS) << 16) | ((g / SAMPLE_ROWS) << 8) | (b / SAMPLE_ROWS);
            }
            // horizontal smoothing (two box passes, radius 12): patterns such as a dotted
            // background must not become stripes; colour areas and gradients stay
            int[] sm = row;
            for (int pass = 0; pass < 2; pass++) {
                int[] out = new int[sW];
                for (int x = 0; x < sW; x++) {
                    int r = 0, g = 0, b = 0, n = 0;
                    for (int k = -12; k <= 12; k++) {
                        int c = sm[Math.max(0, Math.min(sW - 1, x + k))];
                        r += (c >> 16) & 255;
                        g += (c >> 8) & 255;
                        b += c & 255;
                        n++;
                    }
                    out[x] = 0xFF000000 | ((r / n) << 16) | ((g / n) << 8) | (b / n);
                }
                sm = out;
            }
            final Bitmap line = Bitmap.createBitmap(sm, sW, 1, Bitmap.Config.ARGB_8888);
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    if (sView != null) sView.set(line);
                }
            });
        } catch (Throwable t) {
            Log.w(TAG, "safe strip sample: " + t);
        }
    }

    private static final class StripView extends View {
        private Bitmap mLine;
        private final Paint mP = new Paint(Paint.FILTER_BITMAP_FLAG);
        private final Rect mSrc = new Rect(), mDst = new Rect();

        StripView(Context c) {
            super(c);
            setBackgroundColor(0xFF000000);
        }

        void set(Bitmap b) {
            mLine = b;          // the old one may still be in a frame: left to the GC
            invalidate();
        }

        @Override
        protected void onDraw(Canvas c) {
            Bitmap b = mLine;
            if (b == null) return;
            mSrc.set(0, 0, b.getWidth(), 1);
            mDst.set(0, 0, getWidth(), getHeight());
            c.drawBitmap(b, mSrc, mDst, mP);
        }
    }
}
