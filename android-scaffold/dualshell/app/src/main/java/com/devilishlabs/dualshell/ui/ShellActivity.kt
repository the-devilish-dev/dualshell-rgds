package com.devilishlabs.dualshell.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import com.devilishlabs.dualshell.display.HingeDisplayManager
import com.devilishlabs.dualshell.display.OrientationTracker
import com.devilishlabs.dualshell.state.ShellViewModel
import com.devilishlabs.dualshell.ui.theme.AeroTheme

class ShellActivity : ComponentActivity() {

    private val vm: ShellViewModel by viewModels()
    private lateinit var orient: OrientationTracker

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        HingeDisplayManager.attach(this, vm)
        orient = OrientationTracker(this, vm).also { it.enable() }
        setContent {
            AeroTheme { ShellRoot(vm = vm) }
        }
    }

    override fun onDestroy() {
        orient.disable()
        super.onDestroy()
    }
}
