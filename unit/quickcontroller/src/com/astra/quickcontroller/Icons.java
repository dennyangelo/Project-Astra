package com.astra.quickcontroller;

import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;

/** Line icons drawn in code (sharp at every size), in a box of size s around (cx, cy). */
final class Icons {

    private static final Path P = new Path();
    private static final RectF R = new RectF();

    private Icons() {
    }

    /** stroke = line paint (STROKE), fill = same colour (FILL). */
    static void draw(Canvas c, String a, float cx, float cy, float s, Paint stroke, Paint fill) {
        float u = s / 24f;              // 24-unit grid like Material icons
        stroke.setStrokeWidth(2f * u);
        c.save();
        c.translate(cx - 12f * u, cy - 12f * u);
        c.scale(u, u);
        stroke.setStrokeWidth(2f);
        switch (a) {
            case "VOL_UP": speaker(c, stroke, fill); plus(c, stroke, 18.5f, 12f, true); break;
            case "VOL_DOWN": speaker(c, stroke, fill); plus(c, stroke, 18.5f, 12f, false); break;
            case "BRIGHT_UP": sun(c, stroke, fill, 4.2f, 8.4f, 10.6f); break;
            case "BRIGHT_DOWN": sun(c, stroke, fill, 3.6f, 7f, 8.4f); break;
            case "HOME":
                P.rewind();
                P.moveTo(4f, 11f); P.lineTo(12f, 4f); P.lineTo(20f, 11f);
                P.moveTo(6.5f, 9.5f); P.lineTo(6.5f, 20f); P.lineTo(17.5f, 20f); P.lineTo(17.5f, 9.5f);
                c.drawPath(P, stroke);
                break;
            case "RECENTS":
                R.set(5f, 5f, 19f, 19f);
                c.drawRoundRect(R, 3f, 3f, stroke);
                break;
            case "BACK":
                P.rewind();
                P.moveTo(15.5f, 4.5f); P.lineTo(7.5f, 12f); P.lineTo(15.5f, 19.5f);
                c.drawPath(P, stroke);
                break;
            case "PLAY_PAUSE":
                P.rewind();
                P.moveTo(4f, 6f); P.lineTo(12f, 12f); P.lineTo(4f, 18f); P.close();
                c.drawPath(P, fill);
                c.drawRect(14.5f, 6f, 16.5f, 18f, fill);
                c.drawRect(18.5f, 6f, 20.5f, 18f, fill);
                break;
            case "NEXT":
                P.rewind();
                P.moveTo(5f, 6f); P.lineTo(12f, 12f); P.lineTo(5f, 18f); P.close();
                P.moveTo(11f, 6f); P.lineTo(18f, 12f); P.lineTo(11f, 18f); P.close();
                c.drawPath(P, fill);
                c.drawRect(18f, 6f, 20f, 18f, fill);
                break;
            case "PREV":
                P.rewind();
                P.moveTo(19f, 6f); P.lineTo(12f, 12f); P.lineTo(19f, 18f); P.close();
                P.moveTo(13f, 6f); P.lineTo(6f, 12f); P.lineTo(13f, 18f); P.close();
                c.drawPath(P, fill);
                c.drawRect(4f, 6f, 6f, 18f, fill);
                break;
            case "NOTIFICATIONS":
                P.rewind();
                P.moveTo(6f, 17f); P.lineTo(6f, 11f);
                P.cubicTo(6f, 7f, 8.5f, 4.5f, 12f, 4.5f);
                P.cubicTo(15.5f, 4.5f, 18f, 7f, 18f, 11f);
                P.lineTo(18f, 17f); P.lineTo(19.5f, 18.5f); P.lineTo(4.5f, 18.5f); P.close();
                c.drawPath(P, stroke);
                c.drawCircle(12f, 21f, 1.6f, fill);
                break;
            case "QUICK_SETTINGS":
                R.set(3.5f, 5f, 20.5f, 11f);
                c.drawRoundRect(R, 3f, 3f, stroke);
                c.drawCircle(17.5f, 8f, 1.8f, fill);
                R.set(3.5f, 13f, 20.5f, 19f);
                c.drawRoundRect(R, 3f, 3f, stroke);
                c.drawCircle(6.5f, 16f, 1.8f, fill);
                break;
            case "SCREENSHOT":
                P.rewind();
                P.moveTo(4f, 9f); P.lineTo(4f, 4f); P.lineTo(9f, 4f);
                P.moveTo(15f, 4f); P.lineTo(20f, 4f); P.lineTo(20f, 9f);
                P.moveTo(20f, 15f); P.lineTo(20f, 20f); P.lineTo(15f, 20f);
                P.moveTo(9f, 20f); P.lineTo(4f, 20f); P.lineTo(4f, 15f);
                c.drawPath(P, stroke);
                c.drawCircle(12f, 12f, 2.6f, fill);
                break;
            case "ASTRA":
                P.rewind();
                P.moveTo(12f, 3f);
                P.quadTo(13f, 11f, 21f, 12f);
                P.quadTo(13f, 13f, 12f, 21f);
                P.quadTo(11f, 13f, 3f, 12f);
                P.quadTo(11f, 11f, 12f, 3f);
                P.close();
                c.drawPath(P, fill);
                break;
            case "CLOSE":
                c.drawLine(7f, 7f, 17f, 17f, stroke);
                c.drawLine(17f, 7f, 7f, 17f, stroke);
                break;
            default:
                c.drawCircle(12f, 12f, 3f, fill);
                break;
        }
        c.restore();
    }

    private static void speaker(Canvas c, Paint stroke, Paint fill) {
        P.rewind();
        P.moveTo(3f, 9.5f); P.lineTo(6.5f, 9.5f); P.lineTo(11f, 5.5f); P.lineTo(11f, 18.5f);
        P.lineTo(6.5f, 14.5f); P.lineTo(3f, 14.5f); P.close();
        c.drawPath(P, fill);
    }

    private static void plus(Canvas c, Paint stroke, float x, float y, boolean plus) {
        c.drawLine(x - 3.5f, y, x + 3.5f, y, stroke);
        if (plus) c.drawLine(x, y - 3.5f, x, y + 3.5f, stroke);
    }

    private static void sun(Canvas c, Paint stroke, Paint fill, float core, float r0, float r1) {
        c.drawCircle(12f, 12f, core, fill);
        for (int i = 0; i < 8; i++) {
            double ang = Math.PI / 4 * i;
            float cs = (float) Math.cos(ang), sn = (float) Math.sin(ang);
            c.drawLine(12f + cs * r0, 12f + sn * r0, 12f + cs * r1, 12f + sn * r1, stroke);
        }
    }
}
