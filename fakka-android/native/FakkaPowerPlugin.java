package com.elmoghazy.fakka;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** يخلي التذكير يوصل في ميعاده: استثناء من توفير البطارية، وصفحة التشغيل التلقائي على شاومي */
@CapacitorPlugin(name = "FakkaPower")
public class FakkaPowerPlugin extends Plugin {

    @PluginMethod
    public void status(PluginCall call) {
        Context c = getContext();
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        boolean ignoring = Build.VERSION.SDK_INT < 23 || (pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName()));
        String maker = Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase();
        JSObject r = new JSObject();
        r.put("ignoring", ignoring);
        r.put("xiaomi", maker.contains("xiaomi") || maker.contains("redmi") || maker.contains("poco"));
        call.resolve(r);
    }

    @PluginMethod
    public void requestIgnore(PluginCall call) {
        String pkg = getContext().getPackageName();
        if (Build.VERSION.SDK_INT >= 23) {
            if (open(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + pkg)))
                || open(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS))) { call.resolve(); return; }
        }
        open(appDetails());
        call.resolve();
    }

    @PluginMethod
    public void openAutostart(PluginCall call) {
        Intent i = new Intent();
        i.setComponent(new ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"));
        if (!open(i)) open(appDetails());
        call.resolve();
    }

    @PluginMethod
    public void openAppSettings(PluginCall call) {
        open(appDetails());
        call.resolve();
    }

    private Intent appDetails() {
        return new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
    }

    private boolean open(Intent i) {
        try {
            Activity a = getActivity();
            if (a != null) a.startActivity(i);
            else { i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); getContext().startActivity(i); }
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
