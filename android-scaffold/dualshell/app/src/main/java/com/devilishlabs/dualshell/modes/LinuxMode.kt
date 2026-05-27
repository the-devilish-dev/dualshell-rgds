package com.devilishlabs.dualshell.modes

import android.content.Context
import android.content.Intent

/**
 * Linux Mode — launches two Termux:X11 instances, one per display.
 * Termux:X11 listens for the `com.termux.x11.start` intent (custom). DE recommendation: XFCE.
 */
object LinuxMode {
    private const val TERMUX_X11_PKG = "com.termux.x11"
    private const val TERMUX_X11_ACTION_START = "com.termux.x11.start"

    fun startInstanceOnDisplay(ctx: Context, displayId: Int, sessionName: String) {
        val i = Intent(TERMUX_X11_ACTION_START).apply {
            setPackage(TERMUX_X11_PKG)
            putExtra("display", displayId)
            putExtra("session", sessionName)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        ctx.startActivity(i)
    }

    fun launchBoth(ctx: Context, displayA: Int, displayB: Int) {
        startInstanceOnDisplay(ctx, displayA, "xfce-monitor-1")
        startInstanceOnDisplay(ctx, displayB, "xfce-monitor-2")
    }
}
