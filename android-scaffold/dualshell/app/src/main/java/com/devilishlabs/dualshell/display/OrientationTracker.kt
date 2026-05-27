package com.devilishlabs.dualshell.display

import android.content.Context
import android.view.OrientationEventListener
import com.devilishlabs.dualshell.state.Orientation
import com.devilishlabs.dualshell.state.ShellViewModel

/**
 * Drives Vertical vs. Book detection using OrientationEventListener (NOT configChanges).
 * Vertical ≈ device upright in portrait; Book ≈ device rotated 90° with hinge horizontal.
 */
class OrientationTracker(context: Context, private val vm: ShellViewModel) :
    OrientationEventListener(context) {

    override fun onOrientationChanged(rotation: Int) {
        if (rotation == ORIENTATION_UNKNOWN) return
        val o = when (rotation) {
            in 45..134 -> Orientation.BOOK
            in 135..224 -> Orientation.VERTICAL
            in 225..314 -> Orientation.BOOK
            else -> Orientation.VERTICAL
        }
        vm.setOrientation(o)
    }
}
