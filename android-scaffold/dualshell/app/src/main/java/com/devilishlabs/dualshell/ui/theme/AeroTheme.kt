package com.devilishlabs.dualshell.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val AeroDark = darkColorScheme(
    primary = Color(0xFF3A78C4),
    secondary = Color(0xFF6FA6E0),
    background = Color(0xFF07101F),
    surface = Color(0xFF14233B),
    onPrimary = Color.White,
    onBackground = Color(0xFFE8F1FF),
    onSurface = Color(0xFFE8F1FF),
)

@Composable
fun AeroTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = AeroDark, content = content)
}
