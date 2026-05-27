package com.devilishlabs.dualshell.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

/**
 * Dead zone between the two physical screens. Maps to FoldingFeature.bounds. UI never
 * renders inside this region.
 */
@Composable
fun HingeBezel(book: Boolean) {
    if (book) {
        Box(Modifier.fillMaxHeight().width(8.dp).background(Color(0xFF050608)))
    } else {
        Box(Modifier.fillMaxWidth().height(8.dp).background(Color(0xFF050608)))
    }
}
