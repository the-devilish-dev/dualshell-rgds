package com.devilishlabs.dualshell.root

import android.content.Context
import android.util.Log
import android.view.WindowManager
import com.topjohnwu.superuser.Shell

/**
 * Thin libsu wrapper for the root-level operations DualShell needs:
 *   - Place IME window on non-default display via hidden displayId field.
 *   - Query system focused-window displayId.
 *   - Reparent windows across displays as a fallback.
 */
object RootBridge {
    private const val TAG = "RootBridge"

    fun init(ctx: Context) {
        Shell.enableVerboseLogging = false
        Shell.setDefaultBuilder(
            Shell.Builder.create()
                .setFlags(Shell.FLAG_REDIRECT_STDERR)
                .setTimeout(10)
        )
        Shell.getShell { shell ->
            Log.i(TAG, "Root available: ${shell.isRoot}")
        }
    }

    fun exec(cmd: String): List<String> {
        return try {
            val r = Shell.cmd(cmd).exec()
            r.out
        } catch (t: Throwable) {
            Log.w(TAG, "exec failed: $cmd", t)
            emptyList()
        }
    }

    /** Hidden API: WindowManager.LayoutParams has a `displayId` field on AOSP. */
    fun setLayoutParamDisplayId(lp: WindowManager.LayoutParams, displayId: Int) {
        try {
            val f = WindowManager.LayoutParams::class.java.getDeclaredField("displayId")
            f.isAccessible = true
            f.setInt(lp, displayId)
        } catch (t: Throwable) {
            Log.w(TAG, "displayId reflection failed; falling back to root reparent")
        }
    }

    /** Query the displayId of the currently focused window via `dumpsys window`. */
    fun queryFocusedDisplayId(): Int? {
        val out = exec("dumpsys window | grep -E 'mFocusedDisplayId|mCurrentFocus'")
        val line = out.firstOrNull { it.contains("mFocusedDisplayId") } ?: return null
        return line.substringAfter("mFocusedDisplayId=").trim().toIntOrNull()
    }
}
