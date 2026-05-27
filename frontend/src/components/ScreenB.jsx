import React from "react";
import { useShell, MODES } from "@/state/ShellContext";
import VirtualKeyboard from "@/components/VirtualKeyboard";
import ModeStrip from "@/components/ModeStrip";
import AndroidModeB from "@/components/modes/AndroidModeB";
import LinuxModeB from "@/components/modes/LinuxModeB";
import GameModeB from "@/components/modes/GameModeB";
import FocusModeB from "@/components/modes/FocusModeB";

export default function ScreenB() {
  const { mode, keyboardScreen } = useShell();
  return (
    <div className="screen-content" data-testid="screen-b">
      <div className="relative w-full h-full flex flex-col">
        <div className="flex-1 relative overflow-hidden">
          {mode === MODES.ANDROID && <AndroidModeB />}
          {mode === MODES.LINUX && <LinuxModeB />}
          {mode === MODES.GAME && <GameModeB />}
          {mode === MODES.FOCUS && <FocusModeB />}
          {keyboardScreen === "B" && (
            <div className="absolute inset-x-0 bottom-0" data-testid="keyboard-on-b">
              <VirtualKeyboard />
            </div>
          )}
        </div>
        <ModeStrip />
      </div>
    </div>
  );
}
