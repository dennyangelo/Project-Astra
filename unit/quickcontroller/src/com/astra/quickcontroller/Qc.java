package com.astra.quickcontroller;

import android.content.Context;
import android.content.SharedPreferences;

import java.util.ArrayList;
import java.util.List;

/** Settings of the ball, in one SharedPreferences file the service listens to. */
final class Qc {

    static final String PREFS = "qc";
    static final String K_ON = "on";
    static final String K_LOCK = "lock";
    static final String K_MUSIC = "music";
    static final String K_SIZE = "size";          // dp
    static final String K_IDLE_ALPHA = "idle";    // percent
    static final String K_SIDE = "side";          // 0 left, 1 right
    static final String K_Y = "y";                // 0..1 of the free height
    static final String K_ACTIONS = "actions";    // comma list of action ids, in order

    static final String[] ALL = {
            "VOL_UP", "VOL_DOWN", "BRIGHT_UP", "BRIGHT_DOWN", "HOME", "RECENTS", "BACK",
            "PLAY_PAUSE", "NEXT", "PREV", "NOTIFICATIONS", "QUICK_SETTINGS", "SCREENSHOT", "ASTRA"};
    static final String DEFAULT_ACTIONS = "VOL_UP,VOL_DOWN,BRIGHT_UP,BRIGHT_DOWN,BACK";

    private Qc() {
    }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static List<String> actions(Context c) {
        SharedPreferences p = prefs(c);
        String s = p.getString(K_ACTIONS, DEFAULT_ACTIONS);
        if (!p.getBoolean("mig_no_home_recents", false)) {
            // Home and Recents left the ball (Recents is now on the bottom bar); still selectable
            s = ("," + s + ",").replace(",HOME,", ",").replace(",RECENTS,", ",");
            s = s.replaceAll("^,+|,+$", "");
            p.edit().putString(K_ACTIONS, s).putBoolean("mig_no_home_recents", true).apply();
        }
        List<String> out = new ArrayList<>();
        for (String a : s.split(",")) {
            a = a.trim();
            if (a.isEmpty() || out.contains(a)) continue;
            for (String k : ALL) if (k.equals(a)) out.add(a);
        }
        return out;
    }

    static void setActions(Context c, List<String> list) {
        StringBuilder b = new StringBuilder();
        for (String a : list) {
            if (b.length() > 0) b.append(',');
            b.append(a);
        }
        prefs(c).edit().putString(K_ACTIONS, b.toString()).apply();
    }

    static String label(String a) {
        switch (a) {
            case "VOL_UP": return "Volume omhoog";
            case "VOL_DOWN": return "Volume omlaag";
            case "BRIGHT_UP": return "Helderder";
            case "BRIGHT_DOWN": return "Donkerder";
            case "HOME": return "Home";
            case "RECENTS": return "Recente apps";
            case "BACK": return "Terug";
            case "PLAY_PAUSE": return "Afspelen / pauze";
            case "NEXT": return "Volgend nummer";
            case "PREV": return "Vorig nummer";
            case "NOTIFICATIONS": return "Meldingen";
            case "QUICK_SETTINGS": return "Snelle instellingen";
            case "SCREENSHOT": return "Schermafbeelding";
            case "ASTRA": return "Astra openen";
            default: return a;
        }
    }

    /** Actions that keep the menu open (pressed repeatedly). */
    static boolean repeats(String a) {
        return a.startsWith("VOL_") || a.startsWith("BRIGHT_");
    }
}
