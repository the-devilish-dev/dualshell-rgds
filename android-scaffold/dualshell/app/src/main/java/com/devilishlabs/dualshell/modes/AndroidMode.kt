package com.devilishlabs.dualshell.modes

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ResolveInfo

/**
 * Android Mode entry point.
 * - Screen B is the primary app surface (launcher dock + app grid).
 * - Screen A renders contextual UI (app metadata / notifications).
 */
object AndroidMode {
    fun listLaunchableApps(ctx: Context): List<ResolveInfo> {
        val pm = ctx.packageManager
        val main = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        return pm.queryIntentActivities(main, 0).sortedBy { it.loadLabel(pm).toString() }
    }

    fun launch(ctx: Context, ri: ResolveInfo) {
        val intent = Intent(Intent.ACTION_MAIN)
            .addCategory(Intent.CATEGORY_LAUNCHER)
            .setClassName(ri.activityInfo.packageName, ri.activityInfo.name)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        ctx.startActivity(intent)
    }
}
