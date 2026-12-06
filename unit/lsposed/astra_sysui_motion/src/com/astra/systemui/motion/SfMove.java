package com.astra.systemui.motion;

import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.util.Log;
import android.view.Surface;
import android.view.SurfaceControl;
import android.view.View;

import java.lang.reflect.Method;

/**
 * Moves things in the compositor instead of drawing them again: a window's own surface, or
 * a layer holding a fixed picture, gets a new position in a SurfaceFlinger transaction. On
 * this head unit's GPU a frame of the bar plus a full-screen picture takes longer than a
 * frame, so the picture fell behind; positions cost nothing, and everything set in one
 * transaction lands in the same frame.
 */
final class SfMove {
    private static final String TAG = "AstraFx";
    private static Method sSetPos, sGetVri;
    private static java.lang.reflect.Field sVriSc;

    private SfMove() {
    }

    /** The window surface a view is drawn into, or null. */
    static SurfaceControl surfaceOf(View v) {
        try {
            if (sGetVri == null) {
                sGetVri = View.class.getDeclaredMethod("getViewRootImpl");
                sGetVri.setAccessible(true);
            }
            Object vri = sGetVri.invoke(v);
            if (vri == null) return null;
            if (sVriSc == null) {
                // vendors subclass it (SprdViewRootImpl): the field is in a superclass
                for (Class<?> k = vri.getClass(); k != null && sVriSc == null; k = k.getSuperclass()) {
                    try {
                        sVriSc = k.getDeclaredField("mSurfaceControl");
                    } catch (NoSuchFieldException ignored) {
                    }
                }
                if (sVriSc == null) throw new NoSuchFieldException("mSurfaceControl");
                sVriSc.setAccessible(true);
            }
            SurfaceControl sc = (SurfaceControl) sVriSc.get(vri);
            return sc != null && sc.isValid() ? sc : null;
        } catch (Throwable t) {
            Log.w(TAG, "sf surface: " + t);
            return null;
        }
    }

    static boolean setPosition(SurfaceControl.Transaction t, SurfaceControl sc, float x, float y) {
        try {
            if (sSetPos == null) {
                sSetPos = SurfaceControl.Transaction.class.getDeclaredMethod("setPosition",
                        SurfaceControl.class, float.class, float.class);
                sSetPos.setAccessible(true);
            }
            sSetPos.invoke(t, sc, x, y);
            return true;
        } catch (Throwable e) {
            Log.w(TAG, "sf position: " + e);
            return false;
        }
    }

    /**
     * A child layer of parent holding rows [top, bottom) of src, at y = top, z = layer.
     * Drawn once; afterwards only moved.
     */
    static SurfaceControl picture(SurfaceControl parent, Bitmap src, int w, int top, int bottom, int layer,
                                  SurfaceControl.Transaction t) {
        int h = bottom - top;
        if (h <= 0) return null;
        SurfaceControl sc = null;
        try {
            sc = new SurfaceControl.Builder()
                    .setName("AstraFreezePart")
                    .setBufferSize(w, h)
                    .setFormat(PixelFormat.OPAQUE)
                    .setParent(parent)
                    .build();
            Surface s = new Surface(sc);
            Canvas c = s.lockHardwareCanvas();
            c.drawBitmap(src, new Rect(0, top, w, bottom), new Rect(0, 0, w, h), null);
            s.unlockCanvasAndPost(c);
            s.release();
            setPosition(t, sc, 0, top);
            t.setLayer(sc, layer);
            t.setVisibility(sc, true);
            return sc;
        } catch (Throwable e) {
            Log.w(TAG, "sf picture: " + e);
            if (sc != null) remove(sc);
            return null;
        }
    }

    static void remove(SurfaceControl sc) {
        try {
            SurfaceControl.Transaction t = new SurfaceControl.Transaction();
            t.reparent(sc, null);
            t.apply();
            sc.release();
        } catch (Throwable ignored) {
        }
    }
}
