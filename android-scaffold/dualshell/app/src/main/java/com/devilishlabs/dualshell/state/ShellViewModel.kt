package com.devilishlabs.dualshell.state

import androidx.lifecycle.SavedStateHandle
import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

/**
 * Central StateFlow holder for the entire shell. All UI and the IME observe this.
 */
class ShellViewModel(
    private val saved: SavedStateHandle = SavedStateHandle()
) : ViewModel() {

    private val _state = MutableStateFlow(ShellState())
    val state: StateFlow<ShellState> = _state.asStateFlow()

    fun requestModeChange(target: Mode): Boolean {
        val s = _state.value
        if (!s.selectHeld && target != s.mode) return false
        _state.update { it.copy(mode = target) }
        return true
    }

    fun setOrientation(o: Orientation) {
        _state.update { it.copy(orientation = o) }
    }

    fun setLid(l: LidState) {
        _state.update { it.copy(lid = l) }
    }

    fun setSelectHeld(held: Boolean) {
        _state.update { it.copy(selectHeld = held) }
    }

    fun setHingeBounds(bounds: IntArray?) {
        _state.update { it.copy(hingeBoundsPx = bounds) }
    }

    fun setFocusActiveScreen(s: ScreenId) {
        _state.update { it.copy(focusActiveScreen = s) }
    }
}
