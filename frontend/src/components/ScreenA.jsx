import React from "react";
import { useShell, MODES } from "@/state/ShellContext";
import VirtualKeyboard from "@/components/VirtualKeyboard";
import AndroidModeA from "@/components/modes/AndroidModeA";
import LinuxModeA from "@/components/modes/LinuxModeA";
import GameModeA from "@/components/modes/GameModeA";
import FocusModeA from "@/components/modes/FocusModeA";

export default function ScreenA() {
  const { mode, keyboardScreen } = useShell();
  return (
    <div className="screen-content" data-testid="screen-a">
      <div className="relative w-full h-full">
        {mode === MODES.ANDROID && <AndroidModeA />}
        {mode === MODES.LINUX && <LinuxModeA />}
        {mode === MODES.GAME && <GameModeA />}
        {mode === MODES.FOCUS && <FocusModeA />}
        {keyboardScreen === "A" && (
          <div className="absolute inset-x-0 bottom-0" data-testid="keyboard-on-a">
            <VirtualKeyboard />
          </div>
        )}
      </div>
    </div>
  );
}
