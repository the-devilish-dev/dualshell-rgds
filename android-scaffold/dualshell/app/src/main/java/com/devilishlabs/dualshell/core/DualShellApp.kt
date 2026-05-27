package com.devilishlabs.dualshell.core

import android.app.Application
import com.devilishlabs.dualshell.root.RootBridge

/**
 * Application singleton. Bootstraps the root bridge, viewmodel registry, and any
 * long-running services (lid listener, IME state).
 */
class DualShellApp : Application() {
    override fun onCreate() {
        super.onCreate()
        RootBridge.init(this)
    }
}
