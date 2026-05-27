package com.devilishlabs.dualshell.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.weight
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.devilishlabs.dualshell.state.Orientation
import com.devilishlabs.dualshell.state.ShellViewModel
import com.devilishlabs.dualshell.ui.components.ModeStrip
import com.devilishlabs.dualshell.ui.components.HingeBezel

@Composable
fun ShellRoot(vm: ShellViewModel) {
    val state by vm.state.collectAsState()
    val isBook = state.orientation == Orientation.BOOK

    if (isBook) {
        Row(Modifier.fillMaxSize().background(Color.Black)) {
            ScreenContainer(Modifier.weight(1f)) { ScreenAContent(vm) }
            HingeBezel(book = true)
            ScreenContainer(Modifier.weight(1f)) { ScreenBContent(vm) }
        }
    } else {
        Column(Modifier.fillMaxSize().background(Color.Black)) {
            ScreenContainer(Modifier.weight(1f)) { ScreenAContent(vm) }
            HingeBezel(book = false)
            ScreenContainer(Modifier.weight(1f)) {
                Column(Modifier.fillMaxSize()) {
                    Box(Modifier.weight(1f)) { ScreenBContent(vm) }
                    ModeStrip(vm)
                }
            }
        }
    }
}

@Composable private fun ScreenContainer(modifier: Modifier, content: @Composable () -> Unit) {
    Box(modifier.background(Color(0xFF02040A))) { content() }
}

@Composable private fun ScreenAContent(vm: ShellViewModel) {
    val s by vm.state.collectAsState()
    Text("Screen A — ${s.mode}", color = Color(0xFFE8F1FF))
}

@Composable private fun ScreenBContent(vm: ShellViewModel) {
    val s by vm.state.collectAsState()
    Text("Screen B — ${s.mode}", color = Color(0xFFE8F1FF))
}
