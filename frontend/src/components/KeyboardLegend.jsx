import React from "react";
import { useShell } from "@/state/ShellContext";
import { Keyboard } from "lucide-react";

export default function KeyboardLegend() {
  const { focusedScreen, keyboardScreen, focusedInputId } = useShell();
  return (
    <div className="fixed bottom-3 left-3 z-30 aero-glass rounded-xl px-3 py-2 text-xs flex items-center gap-3" data-testid="keyboard-legend">
      <Keyboard size={14} />
      <div>
        <div className="text-[10px] tracking-widest uppercase opacity-70">Keyboard Routing Rule</div>
        <div className="text-[11px]">
          {focusedInputId
            ? <>Input focused on <b>Screen {focusedScreen}</b> → keyboard rendered on <b>Screen {keyboardScreen}</b></>
            : <>Focus an input field on either screen to trigger the soft keyboard on the opposite screen.</>}
        </div>
      </div>
    </div>
  );
}
