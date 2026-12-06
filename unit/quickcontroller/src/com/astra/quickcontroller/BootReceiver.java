package com.astra.quickcontroller;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Always on: start the ball at boot and after an update of this app. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context ctx, Intent intent) {
        BallService.start(ctx);
    }
}
