package com.devilishlabs.dualshell.hardware

import android.view.KeyEvent
import com.devilishlabs.dualshell.state.ShellViewModel

/**
 * Maps Anbernic RG DS physical controls (D-pad / ABXY / L1-L2 / R1-R2 / SELECT / START)
 * to shell-level intents. Handles Select + tap-mode-icon mode switching.
 */
class ButtonInputManager(private val vm: ShellViewModel) {

    fun onKeyEvent(event: KeyEvent): Boolean {
        when (event.keyCode) {
            KeyEvent.KEYCODE_BUTTON_SELECT -> {
                vm.setSelectHeld(event.action == KeyEvent.ACTION_DOWN)
                return true
            }
        }
        return false
    }
}
