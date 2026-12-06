package com.astra.systemui.motion;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.provider.Settings;

import de.robv.android.xposed.XC_MethodHook;
import de.robv.android.xposed.XposedBridge;
import de.robv.android.xposed.XposedHelpers;

/**
 * Astra's Settings app (com.astra.dash AllSettingsActivity) as the head unit's
 * settings home: a start of Android's settings home page (the quick settings
 * gear, the Settings icon, "android.settings.SETTINGS") opens it instead.
 * Android's own pages stay: a deep page (Wi-Fi, Display, ...) opens as before,
 * and Astra itself still reaches the original (its "All Android settings" row).
 * Global "astra_settings_redirect" = 0 turns it off; Astra not installed: off.
 */
final class SettingsRedirect {
    static final String KEY = "astra_settings_redirect";
    private static final String ASTRA = "com.astra.dash";
    private static final ComponentName TARGET =
            new ComponentName(ASTRA, "com.openauto.dash.AllSettingsActivity");
    private static final String SETTINGS = "com.android.settings";

    private static long sReadAt;
    private static boolean sOn = true;

    private SettingsRedirect() {
    }

    static void hook(ClassLoader cl) {
        try {
            Class<?> starter = XposedHelpers.findClass("com.android.server.wm.ActivityStarter", cl);
            XposedBridge.hookAllMethods(starter, "execute", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam p) {
                    try {
                        redirect(p.thisObject);
                    } catch (Throwable t) {
                        XposedBridge.log("AstraFx settings redirect err: " + t);
                    }
                }
            });
            XposedBridge.log("AstraFx: settings redirect hooked");
        } catch (Throwable t) {
            XposedBridge.log("AstraFx settings redirect hook err: " + t);
        }
    }

    private static boolean isHome(Intent i) {
        String action = i.getAction();
        ComponentName c = i.getComponent();
        if (c == null) return Settings.ACTION_SETTINGS.equals(action) && (i.getPackage() == null || SETTINGS.equals(i.getPackage()));
        if (!SETTINGS.equals(c.getPackageName())) return false;
        String n = c.getClassName();
        boolean home = n.endsWith(".Settings") || n.endsWith(".SettingsHomepageActivity");
        if (!home) return false;
        // a fragment asked for by extra is a deep page, not the home page
        return i.getStringExtra(":settings:show_fragment") == null
                && (action == null || Intent.ACTION_MAIN.equals(action) || Settings.ACTION_SETTINGS.equals(action));
    }

    private static void redirect(Object starter) {
        Object req = XposedHelpers.getObjectField(starter, "mRequest");
        if (req == null) return;
        Intent intent = (Intent) XposedHelpers.getObjectField(req, "intent");
        if (intent == null || !isHome(intent)) return;
        String caller = (String) XposedHelpers.getObjectField(req, "callingPackage");
        if (ASTRA.equals(caller)) return;
        // only a request Android still resolves itself (activityInfo not yet chosen)
        if (XposedHelpers.getObjectField(req, "activityInfo") != null) return;
        Context ctx = context(starter);
        if (ctx != null && !enabled(ctx)) return;
        if (ctx != null) {
            try {
                ctx.getPackageManager().getActivityInfo(TARGET, 0);
            } catch (Throwable notThere) {
                return;
            }
        }
        Intent to = new Intent(intent);
        to.setComponent(TARGET);
        to.setPackage(null);
        to.setAction(Intent.ACTION_MAIN);
        to.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        setField(req, "intent", to);
        setField(req, "resolvedType", null);
        try {
            setField(req, "ephemeralIntent", new Intent(to));
        } catch (Throwable ignored) {
        }
    }

    private static void setField(Object o, String name, Object v) {
        for (Class<?> k = o.getClass(); k != null; k = k.getSuperclass()) {
            try {
                java.lang.reflect.Field f = k.getDeclaredField(name);
                f.setAccessible(true);
                f.set(o, v);
                return;
            } catch (NoSuchFieldException ignored) {
            } catch (IllegalAccessException e) {
                throw new RuntimeException(e);
            }
        }
        throw new RuntimeException("no field " + name);
    }

    private static Context context(Object starter) {
        try {
            Object svc = XposedHelpers.getObjectField(starter, "mService");
            return (Context) XposedHelpers.getObjectField(svc, "mContext");
        } catch (Throwable t) {
            return null;
        }
    }

    private static boolean enabled(Context ctx) {
        long now = android.os.SystemClock.uptimeMillis();
        if (now - sReadAt > 2000) {
            sReadAt = now;
            sOn = Settings.Global.getInt(ctx.getContentResolver(), KEY, 1) != 0;
        }
        return sOn;
    }
}
