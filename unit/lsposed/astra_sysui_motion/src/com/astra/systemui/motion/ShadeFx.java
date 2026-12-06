package com.astra.systemui.motion;

import android.graphics.RectF;
import android.util.Log;
import android.view.View;

import de.robv.android.xposed.XC_MethodHook;
import de.robv.android.xposed.XposedBridge;
import de.robv.android.xposed.XposedHelpers;

/**
 * SystemUI side: the subtle visualizer strips (status bar, quick settings)
 * and the shade motion.
 *
 * Motion: the panel keeps Android's own velocity-matched fling (that is what
 * makes it feel glued to the finger). QS follows the panel's open fraction
 * (QsFx), and the panel's bottom edge carries the music seam, the same light
 * as under the status bar, so the whole shade moves as one piece.
 */
public final class ShadeFx {

    private static final String TAG = "AstraFx";
    private static final int TAG_VIS = 0x7f0a99b0;
    private static final int TAG_EDGE = 0x7f0a99b1;

    private static View sQs;
    private static View sPanel;

    private ShadeFx() {
    }

    public static void hook(ClassLoader cl) {
        hookStrips(cl);
        hookMotion(cl);
    }

    /* ============================================================ strips */

    private static void hookStrips(ClassLoader cl) {
        try {
            Class<?> sb = XposedHelpers.findClass("com.android.systemui.statusbar.phone.PhoneStatusBarView", cl);
            XposedBridge.hookAllMethods(sb, "onFinishInflate", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam p) {
                    addStrip((View) p.thisObject, 9f, 1f, 0.8f);
                    addEdge((View) p.thisObject, 0.9f);
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraFx status strip err: " + t);
        }
        try {
            Class<?> qs = XposedHelpers.findClass("com.android.systemui.qs.QSContainerImpl", cl);
            XposedBridge.hookAllMethods(qs, "onFinishInflate", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam p) {
                    View v = (View) p.thisObject;
                    sQs = v;
                    // the cards themselves carry the music (QsFx); no loose strip under them
                    QsFx.install(v);
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraFx qs strip err: " + t);
        }
    }

    /** Light seam along the host's bottom edge (status bar, QS panel), music-driven. */
    private static void addEdge(final View host, float intensity) {
        if (host.getTag(TAG_EDGE) != null) return;
        FxSettings.init(host.getContext());
        final VisRenderer r = new VisRenderer(VisRenderer.MODE_STRIP);
        final VisDrawable d = new VisDrawable(host, r, SpectrumEngine.get(host.getContext()),
                VisDrawable.KIND_EDGE_BOTTOM, new VisDrawable.Geometry() {
                    @Override
                    public boolean area(RectF dst) {
                        int w = host.getWidth(), hh = host.getHeight();
                        if (w <= 0 || hh <= 4) return false;
                        dst.set(0f, 0f, w, hh);
                        return true;
                    }
                });
        d.setIntensity(intensity);
        host.setTag(TAG_EDGE, d);
        final Runnable apply = new Runnable() {
            @Override
            public void run() {
                int st = FxSettings.style();
                r.setStyle(st == 0 ? 1 : st);
                d.setEnabled(FxSettings.top() && st != 0);
                d.kick();
            }
        };
        apply.run();
        FxSettings.listen(apply);
        host.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int ri, int b, int ol, int ot, int or, int ob) {
                d.setBounds(0, 0, ri - l, b - t);
            }
        });
        host.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
            @Override
            public void onViewAttachedToWindow(View v) {
                d.start();
            }

            @Override
            public void onViewDetachedFromWindow(View v) {
                d.stop();
            }
        });
        d.setBounds(0, 0, Math.max(1, host.getWidth()), Math.max(1, host.getHeight()));
        host.getOverlay().add(d);
        if (host.isAttachedToWindow()) d.start();
    }

    /** A strip of the given height, its bottom inset from the host's bottom. */
    private static void addStrip(final View host, final float h, final float inset, float intensity) {
        if (host.getTag(TAG_VIS) != null) return;
        FxSettings.init(host.getContext());
        final SpectrumEngine engine = SpectrumEngine.get(host.getContext());
        final VisRenderer r = new VisRenderer(VisRenderer.MODE_STRIP);
        final VisDrawable d = new VisDrawable(host, r, engine, true, new VisDrawable.Geometry() {
            @Override
            public boolean area(RectF dst) {
                int w = host.getWidth(), hh = host.getHeight();
                if (w <= 0 || hh <= h) return false;
                dst.set(12f, hh - inset - h, w - 12f, hh - inset);
                return true;
            }
        });
        d.setIntensity(intensity);
        host.setTag(TAG_VIS, d);
        final Runnable apply = new Runnable() {
            @Override
            public void run() {
                int s = FxSettings.style();
                r.setStyle(s == 0 ? 1 : s);
                d.setEnabled(FxSettings.top() && s != 0);
                d.kick();
            }
        };
        apply.run();
        FxSettings.listen(apply);
        host.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int ri, int b, int ol, int ot, int or, int ob) {
                d.setBounds(0, 0, ri - l, b - t);
            }
        });
        host.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
            @Override
            public void onViewAttachedToWindow(View v) {
                d.start();
            }

            @Override
            public void onViewDetachedFromWindow(View v) {
                d.stop();
            }
        });
        d.setBounds(0, 0, Math.max(1, host.getWidth()), Math.max(1, host.getHeight()));
        host.getOverlay().add(d);
        if (host.isAttachedToWindow()) d.start();
        Log.i(TAG, "strip on " + host.getClass().getSimpleName());
    }

    /* ============================================================ motion */

    private static void hookMotion(ClassLoader cl) {
        try {
            Class<?> panelCls = XposedHelpers.findClass("com.android.systemui.statusbar.phone.PanelView", cl);
            XposedBridge.hookAllMethods(panelCls, "setExpandedHeightInternal", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam p) {
                    try {
                        onPanel((View) p.thisObject);
                    } catch (Throwable t) {
                        // motion is cosmetic: never let it break the shade
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraFx motion err: " + t);
        }
    }

    private static volatile float sEdgeY;      // the shade's bottom edge, px in the panel
    private static VisDrawable sShadeEdge;

    /**
     * Every frame of the shade: QS follows the panel (QsFx), and the music seam
     * rides on the panel's bottom edge, the same light as under the status bar.
     */
    private static void onPanel(final View panel) throws Exception {
        float frac = ((Number) NavBarFx.getField(panel, "mExpandedFraction")).floatValue();
        try {
            QsFx.onExpand(frac);
        } catch (Throwable ignored) {
        }
        sEdgeY = ((Number) NavBarFx.getField(panel, "mExpandedHeight")).floatValue();
        if (sPanel != panel) {
            sPanel = panel;
            installShadeEdge(panel);
        }
        if (sShadeEdge != null) sShadeEdge.invalidateSelf();
    }

    private static void installShadeEdge(final View panel) {
        FxSettings.init(panel.getContext());
        final VisRenderer r = new VisRenderer(VisRenderer.MODE_STRIP);
        final VisDrawable d = new VisDrawable(panel, r, SpectrumEngine.get(panel.getContext()),
                VisDrawable.KIND_EDGE_BOTTOM, new VisDrawable.Geometry() {
                    @Override
                    public boolean area(RectF dst) {
                        float y = sEdgeY;
                        int w = panel.getWidth();
                        if (w <= 0 || y < 12f || y > panel.getHeight() - 1f) return false;
                        dst.set(0f, 0f, w, y);
                        return true;
                    }
                });
        sShadeEdge = d;
        final Runnable apply = new Runnable() {
            @Override
            public void run() {
                int st = FxSettings.style();
                r.setStyle(st == 0 ? 1 : st);
                d.setEnabled(FxSettings.motion() && st != 0);
                d.kick();
            }
        };
        apply.run();
        FxSettings.listen(apply);
        panel.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int ri, int b, int ol, int ot, int or, int ob) {
                d.setBounds(0, 0, ri - l, b - t);
            }
        });
        panel.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
            @Override
            public void onViewAttachedToWindow(View v) {
                d.start();
            }

            @Override
            public void onViewDetachedFromWindow(View v) {
                d.stop();
            }
        });
        d.setBounds(0, 0, Math.max(1, panel.getWidth()), Math.max(1, panel.getHeight()));
        panel.getOverlay().add(d);
        if (panel.isAttachedToWindow()) d.start();
        r.ignite();
        Log.i(TAG, "shade edge installed");
    }
}
