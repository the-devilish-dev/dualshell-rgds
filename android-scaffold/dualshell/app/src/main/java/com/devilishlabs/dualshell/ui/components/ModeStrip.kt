package com.devilishlabs.dualshell.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.PhoneAndroid
import androidx.compose.material.icons.filled.Terminal
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material.icons.filled.CenterFocusStrong
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.devilishlabs.dualshell.state.Mode
import com.devilishlabs.dualshell.state.ShellViewModel

/**
 * Vista-taskbar style mode strip. Sits along the hinge-edge of Screen B.
 * Holding Select unlocks mode switching.
 */
@Composable
fun ModeStrip(vm: ShellViewModel) {
    val s by vm.state.collectAsState()
    Row(
        Modifier
            .fillMaxWidth()
            .background(
                Brush.verticalGradient(
                    listOf(
                        Color(0x4DA0C8FA),
                        Color(0xB314345E)
                    )
                )
            )
            .padding(8.dp),
        horizontalArrangement = Arrangement.spacedBy(6.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Tile(active = s.mode == Mode.ANDROID, enabled = s.selectHeld || s.mode == Mode.ANDROID) {
            vm.requestModeChange(Mode.ANDROID)
        } icon@{ Icon(Icons.Default.PhoneAndroid, null, tint = Color.White) }
        Tile(active = s.mode == Mode.LINUX, enabled = s.selectHeld || s.mode == Mode.LINUX) {
            vm.requestModeChange(Mode.LINUX)
        } icon@{ Icon(Icons.Default.Terminal, null, tint = Color.White) }
        Tile(active = s.mode == Mode.GAME, enabled = s.selectHeld || s.mode == Mode.GAME) {
            vm.requestModeChange(Mode.GAME)
        } icon@{ Icon(Icons.Default.SportsEsports, null, tint = Color.White) }
        Tile(active = s.mode == Mode.FOCUS, enabled = s.selectHeld || s.mode == Mode.FOCUS) {
            vm.requestModeChange(Mode.FOCUS)
        } icon@{ Icon(Icons.Default.CenterFocusStrong, null, tint = Color.White) }
    }
}

@Composable
private fun Tile(active: Boolean, enabled: Boolean, onClick: () -> Unit, icon: @Composable () -> Unit) {
    val bg = if (active) Color(0xCC50A0F0) else Color(0x33FFFFFF)
    Row(
        Modifier
            .size(42.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(bg)
            .clickable(enabled = enabled, onClick = onClick),
        horizontalArrangement = Arrangement.Center,
        verticalAlignment = Alignment.CenterVertically
    ) {
        icon()
    }
}
