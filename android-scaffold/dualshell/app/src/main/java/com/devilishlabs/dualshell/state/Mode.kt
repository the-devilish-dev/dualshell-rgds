package com.devilishlabs.dualshell.state

enum class Mode { ANDROID, LINUX, GAME, FOCUS }

enum class Orientation { VERTICAL, BOOK }

enum class LidState { OPEN, CLOSED }

enum class ScreenId { A, B }

/**
 * The full, serializable shell state.
 * Survives orientation changes, lid close, and process restart (via SavedStateHandle).
 */
data class ShellState(
    val mode: Mode = Mode.ANDROID,
    val orientation: Orientation = Orientation.VERTICAL,
    val lid: LidState = LidState.OPEN,
    val focusActiveScreen: ScreenId = ScreenId.B,
    val selectHeld: Boolean = false,
    val hingeBoundsPx: IntArray? = null
) {
    override fun equals(other: Any?): Boolean = this === other ||
        (other is ShellState && mode == other.mode && orientation == other.orientation &&
         lid == other.lid && focusActiveScreen == other.focusActiveScreen &&
         selectHeld == other.selectHeld)

    override fun hashCode(): Int {
        var r = mode.hashCode()
        r = 31 * r + orientation.hashCode()
        r = 31 * r + lid.hashCode()
        r = 31 * r + focusActiveScreen.hashCode()
        r = 31 * r + selectHeld.hashCode()
        return r
    }
}
