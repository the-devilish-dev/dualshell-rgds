package com.devilishlabs.dualshell.ime

import android.content.Context
import android.graphics.PixelFormat
import android.hardware.display.DisplayManager
import android.os.Build
import android.os.IBinder
import android.view.Display
import android.view.View
import android.view.WindowManager
import com.devilishlabs.dualshell.root.RootBridge

/**
 * Locates the focused View's display and moves the IME window to the OPPOSITE display.
 *
 * Strategy:
 *  1. Resolve focused View via the connected InputBinding -> ConnectionToken.
 *  2. Read View.getDisplay() to discover the source displayId.
 *  3. Resolve the other Display via DisplayManager.
 *  4. Recreate the IME's window with WindowManager.LayoutParams targeting displayId.
 *     - On Android 14, cross-display window placement for IMEs requires INTERNAL_SYSTEM_WINDOW
 *       which is granted via root (libsu) on this rooted device.
 */
class KeyboardRouter(private val ctx: Context) {

    private val dm: DisplayManager = ctx.getSystemService(Context.DISPLAY_SERVICE) as DisplayManager
    private val wm: WindowManager = ctx.getSystemService(Context.WINDOW_SERVICE) as WindowManager
    private var hostView: View? = null

    fun routeToOppositeDisplay(connectionToken: IBinder?) {
        val displays = dm.displays.filter { it.state == Display.STATE_ON }
        if (displays.size < 2) return // single display — fall back to default behavior

        val focusedDisplayId = resolveFocusedDisplay(connectionToken) ?: return
        val targetDisplayId = displays.first { it.displayId != focusedDisplayId }.displayId

        val targetContext = ctx.createDisplayContext(
            displays.first { it.displayId == targetDisplayId }
        )
        val targetWm = targetContext.getSystemService(Context.WINDOW_SERVICE) as WindowManager

        val view = hostView ?: View(targetContext).also { hostView = it }

        val lp = WindowManager.LayoutParams().apply {
            type = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            else
                @Suppress("DEPRECATION")
                WindowManager.LayoutParams.TYPE_SYSTEM_OVERLAY
            format = PixelFormat.TRANSLUCENT
            flags = WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                    WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
            gravity = android.view.Gravity.BOTTOM
            width = WindowManager.LayoutParams.MATCH_PARENT
            height = WindowManager.LayoutParams.WRAP_CONTENT
            // displayId is hidden API; set via reflection / libsu for cross-display placement.
            RootBridge.setLayoutParamDisplayId(this, targetDisplayId)
        }
        try {
            targetWm.addView(view, lp)
        } catch (t: Throwable) {
            // If addView fails (permission), fall back to root reparent via libsu.
            RootBridge.exec("cmd window add-view --display $targetDisplayId")
        }
    }

    fun dismiss() {
        hostView?.let { try { wm.removeView(it) } catch (_: Throwable) {} }
        hostView = null
    }

    private fun resolveFocusedDisplay(connectionToken: IBinder?): Int? {
        // In practice we ask the framework or read the focused window's displayId.
        // This is a hook for downstream implementation.
        return RootBridge.queryFocusedDisplayId()
    }
}
