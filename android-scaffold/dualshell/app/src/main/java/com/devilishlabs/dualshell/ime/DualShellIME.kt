package com.devilishlabs.dualshell.ime

import android.inputmethodservice.InputMethodService
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.inputmethod.EditorInfo
import com.devilishlabs.dualshell.R
import com.devilishlabs.dualshell.ime.KeyboardRouter

/**
 * Custom IME enforcing the opposite-screen rule.
 *
 * Behavior:
 *  - When the framework requests show, we ask KeyboardRouter to determine which DISPLAY
 *    holds the currently focused EditText (via View.getDisplay()).
 *  - We then reparent / move the keyboard window to the OPPOSITE display using
 *    WindowManager.LayoutParams with the correct displayId (requires root for
 *    INTERNAL_SYSTEM_WINDOW on Android 14).
 */
class DualShellIME : InputMethodService() {

    private lateinit var router: KeyboardRouter

    override fun onCreate() {
        super.onCreate()
        router = KeyboardRouter(this)
    }

    override fun onCreateInputView(): View {
        val inflater = LayoutInflater.from(this)
        // keyboard_layout.xml is a placeholder Compose-or-XML layout.
        return inflater.inflate(R.layout.keyboard_layout, null)
    }

    override fun onStartInputView(info: EditorInfo, restarting: Boolean) {
        super.onStartInputView(info, restarting)
        // Defer to router to place the IME window on the opposite display.
        router.routeToOppositeDisplay(currentInputBinding?.connectionToken)
    }

    override fun onFinishInputView(finishingInput: Boolean) {
        router.dismiss()
        super.onFinishInputView(finishingInput)
    }
}
