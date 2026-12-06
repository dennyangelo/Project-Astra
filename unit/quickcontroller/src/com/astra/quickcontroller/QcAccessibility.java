package com.astra.quickcontroller;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.view.accessibility.AccessibilityEvent;

/** Only there for the global actions (back, home, recents, shade, screenshot). */
public class QcAccessibility extends AccessibilityService {

    static volatile QcAccessibility sInstance;

    @Override
    protected void onServiceConnected() {
        sInstance = this;
        // the ball itself lives in BallService; make sure it runs
        BallService.start(this);
    }

    @Override
    public boolean onUnbind(Intent intent) {
        sInstance = null;
        return super.onUnbind(intent);
    }

    @Override
    public void onDestroy() {
        sInstance = null;
        super.onDestroy();
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
    }

    @Override
    public void onInterrupt() {
    }
}
