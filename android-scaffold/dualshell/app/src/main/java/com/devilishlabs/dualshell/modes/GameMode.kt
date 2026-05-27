package com.devilishlabs.dualshell.modes

import android.content.Context
import android.content.Intent

/**
 * Game Mode — hands off to Daijishō (preferred) or EmulationStation as fallback.
 * Library list renders on Screen B; selected game artwork/metadata on Screen A.
 */
object GameMode {
    private const val DAIJISHO_PKG = "com.magneticchen.daijishou"
    private const val ES_PKG = "org.es.app"

    enum class Frontend { DAIJISHO, EMULATION_STATION }

    fun launch(ctx: Context, frontend: Frontend) {
        val pkg = if (frontend == Frontend.DAIJISHO) DAIJISHO_PKG else ES_PKG
        val i = ctx.packageManager.getLaunchIntentForPackage(pkg) ?: return
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        ctx.startActivity(i)
    }
}
