package com.devilishlabs.dualshell.modes

import com.devilishlabs.dualshell.state.ScreenId

/**
 * Focus Mode — one screen ambient/dim, the other runs a single app fullscreen.
 * Long-press the mode strip icon to enter (handled at UI layer).
 */
data class FocusModeConfig(
    val activeScreen: ScreenId = ScreenId.B,
    val ambientBrightness: Float = 0.05f,
    val singleAppPackage: String? = null
)
