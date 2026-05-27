package com.devilishlabs.dualshell.hardware

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

/**
 * Listens for Hall Switch lid events. On the Anbernic RG DS, the exact action string
 * needs to be confirmed at build time — likely one of:
 *  - android.intent.action.DOCK_EVENT
 *  - com.anbernic.hall.LID_CLOSED / LID_OPENED
 *  - android.intent.action.SCREEN_OFF / SCREEN_ON
 *
 * On lid close:    suspend displays, persist session state, keep Termux:X11 alive in background.
 * On lid open:     resume displays, restore exact prior mode/screen assignments/app focus.
 */
class LidReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        Log.i(TAG, "Lid broadcast: ${intent.action}")
        when (intent.action) {
            "com.anbernic.hall.LID_CLOSED", "android.intent.action.SCREEN_OFF" -> {
                LidController.onLidClosed(context)
            }
            "com.anbernic.hall.LID_OPENED", "android.intent.action.SCREEN_ON" -> {
                LidController.onLidOpened(context)
            }
            "android.intent.action.DOCK_EVENT" -> {
                val state = intent.getIntExtra(Intent.EXTRA_DOCK_STATE, -1)
                if (state == Intent.EXTRA_DOCK_STATE_UNDOCKED) LidController.onLidClosed(context)
                else LidController.onLidOpened(context)
            }
        }
    }

    companion object { private const val TAG = "LidReceiver" }
}

object LidController {
    fun onLidClosed(context: Context) {
        // Persist state (SharedPreferences / DataStore) and notify ViewModel.
        // Do NOT kill Termux:X11 — keep process alive in background.
        // Concrete impl: bind to a foreground service that holds the StateFlow.
    }
    fun onLidOpened(context: Context) {
        // Restore last persisted ShellState; resume displays.
    }
}
