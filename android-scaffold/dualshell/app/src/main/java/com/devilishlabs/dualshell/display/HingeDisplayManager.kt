package com.devilishlabs.dualshell.display

import android.app.Activity
import android.graphics.Rect
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.window.layout.DisplayFeature
import androidx.window.layout.FoldingFeature
import androidx.window.layout.WindowInfoTracker
import com.devilishlabs.dualshell.state.ShellViewModel
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

/**
 * Uses Jetpack WindowManager to detect FoldingFeature.Type.HINGE on the RG DS dual-screen body
 * and pushes the hinge bounds (dead zone) into ShellViewModel. UI uses these bounds to avoid
 * rendering across the bezel.
 *
 * IMPORTANT (per project brief): do NOT use DisplayManager + Presentation.
 */
object HingeDisplayManager {

    fun attach(activity: Activity, vm: ShellViewModel) {
        (activity as androidx.lifecycle.LifecycleOwner).lifecycleScope.launch {
            activity.repeatOnLifecycle(Lifecycle.State.STARTED) {
                WindowInfoTracker.getOrCreate(activity)
                    .windowLayoutInfo(activity)
                    .collectLatest { info ->
                        val hinge = info.displayFeatures.firstOrNull {
                            it is FoldingFeature && (it as FoldingFeature).isHinge()
                        } as? FoldingFeature
                        if (hinge != null) {
                            val b: Rect = hinge.bounds
                            vm.setHingeBounds(intArrayOf(b.left, b.top, b.right, b.bottom))
                        } else {
                            vm.setHingeBounds(null)
                        }
                    }
            }
        }
    }

    private fun FoldingFeature.isHinge(): Boolean = this.occlusionType == FoldingFeature.OcclusionType.FULL ||
        this.javaClass.simpleName.contains("Hinge", ignoreCase = true) ||
        this.toString().contains("HINGE", ignoreCase = true)

    @Suppress("unused")
    private fun DisplayFeature.boundsOrEmpty(): Rect = (this as? FoldingFeature)?.bounds ?: Rect()
}
