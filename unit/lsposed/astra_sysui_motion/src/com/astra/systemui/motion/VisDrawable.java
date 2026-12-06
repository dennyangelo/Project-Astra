package com.astra.systemui.motion;

import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.PixelFormat;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.os.Handler;
import android.os.Looper;
import android.view.Choreographer;
import android.view.View;

/**
 * Hosts a {@link VisRenderer} in a view's overlay and drives it from the
 * Choreographer, so it is paced exactly to vsync (60fps on the 7862).
 *
 * It sleeps when nothing moves: no music, the volume spring at rest and the
 * fade finished -> the frame callback is replaced by a 300ms poll, which only
 * checks whether music started. An idle head unit therefore draws nothing.
 */
public class VisDrawable extends Drawable implements Choreographer.FrameCallback {

    public interface Geometry {
        /** Fill dst with the area to draw in (host coordinates); false = skip. */
        boolean area(RectF dst);
    }

    private final View mHost;
    private final VisRenderer mR;
    private final SpectrumEngine mEngine;
    private final Geometry mGeo;
    public static final int KIND_NAV = 0;
    public static final int KIND_STRIP = 1;
    public static final int KIND_EDGE_TOP = 2;
    public static final int KIND_EDGE_BOTTOM = 3;

    private final int mKind;
    private boolean mPaused;
    private boolean mOdd;
    private final float[] mBands = new float[SpectrumEngine.BANDS];
    private final RectF mArea = new RectF();
    private final Handler mMain = new Handler(Looper.getMainLooper());
    private boolean mRunning;   // engine acquired
    private boolean mFraming;   // choreographer callback posted
    private long mLastNs;
    private float mIntensity = 1f;
    private boolean mEnabled = true;

    public VisDrawable(View host, VisRenderer r, SpectrumEngine engine, boolean strip, Geometry geo) {
        this(host, r, engine, strip ? KIND_STRIP : KIND_NAV, geo);
    }

    public VisDrawable(View host, VisRenderer r, SpectrumEngine engine, int kind, Geometry geo) {
        mHost = host;
        mR = r;
        mEngine = engine;
        mKind = kind;
        mGeo = geo;
    }

    /** Stop drawing while the host is off screen (e.g. the bar slid away). */
    public void setPaused(boolean paused) {
        if (mPaused == paused) return;
        mPaused = paused;
        if (!paused) kick();
    }

    public VisRenderer renderer() {
        return mR;
    }

    public void setIntensity(float i) {
        mIntensity = i;
    }

    public void setEnabled(boolean on) {
        mEnabled = on;
        invalidateSelf();
    }

    public void start() {
        if (mRunning) return;
        mRunning = true;
        mEngine.acquire();
        kick();
    }

    public void stop() {
        if (!mRunning) return;
        mRunning = false;
        mEngine.release();
        mMain.removeCallbacks(mPoll);
        if (mFraming) {
            Choreographer.getInstance().removeFrameCallback(this);
            mFraming = false;
        }
    }

    /** Wake the frame loop (volume change, style change, music start). */
    public void kick() {
        if (!mRunning || mFraming || mPaused) return;
        mMain.removeCallbacks(mPoll);
        mFraming = true;
        mLastNs = 0L;
        Choreographer.getInstance().postFrameCallback(this);
    }

    private final Runnable mPoll = new Runnable() {
        @Override
        public void run() {
            if (!mRunning) return;
            if (visible()) kick();
            else mMain.postDelayed(this, 300L);
        }
    };

    @Override
    public void doFrame(long ns) {
        mFraming = false;
        if (!mRunning) return;
        float dt = mLastNs == 0L ? 1f / 60f : (ns - mLastNs) / 1e9f;
        mLastNs = ns;
        boolean active = mEnabled && mEngine.isActive();
        if (active) mEngine.read(mBands);
        mR.step(dt, active ? mBands : null, active);
        // the idle scene is slow: 30fps is plenty and halves the cost
        mOdd = !mOdd;
        if (!mR.isIdle() || mOdd) invalidateSelf();
        if ((active || mR.animating()) && visible()) {
            mFraming = true;
            Choreographer.getInstance().postFrameCallback(this);
        } else {
            mMain.postDelayed(mPoll, 300L);
        }
    }

    /** On screen for real: a hidden status bar window keeps its views "shown". */
    private boolean visible() {
        return !mPaused && mHost.isShown() && mHost.getWindowVisibility() == View.VISIBLE;
    }

    @Override
    public void draw(Canvas c) {
        if (!mEnabled) return;
        if (!mGeo.area(mArea)) return;
        switch (mKind) {
            case KIND_STRIP: mR.drawStrip(c, mArea, mIntensity); break;
            case KIND_EDGE_TOP: mR.drawEdge(c, mArea, true, mIntensity); break;
            case KIND_EDGE_BOTTOM: mR.drawEdge(c, mArea, false, mIntensity); break;
            default: mR.drawNav(c, mArea); break;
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
