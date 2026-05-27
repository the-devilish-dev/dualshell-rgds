import React from "react";
import { useShell } from "@/state/ShellContext";
import { Monitor } from "lucide-react";

export default function LinuxModeB() {
  const { terminalB, focusInput, focusedInputId, inputValues } = useShell();
  return (
    <div className="w-full h-full flex flex-col" style={{ background: "linear-gradient(180deg,#1a3050 0%,#0a1428 100%)" }} data-testid="linux-mode-b">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <Monitor size={14}/>
        <span className="aero-title text-xs">Termux:X11 — Display :1 (XFCE)</span>
        <div className="ml-auto text-[10px] opacity-80">Screen B → Linux Monitor 2</div>
      </div>
      <div className="flex-1 p-3 grid grid-cols-1 gap-2">
        <div className="aero-glass-soft rounded-lg p-2 flex flex-col">
          <div className="text-[10px] tracking-widest uppercase opacity-70 mb-1">xterm — dualshell@rgds:~</div>
          <div className="aero-terminal rounded-md p-2 flex-1 overflow-auto aero-scroll">
            {terminalB.map((l, i) => <div key={i}>{l}</div>)}
            <div>dualshell@rgds:~$ <span className="blink">█</span></div>
          </div>
        </div>
        <div className="aero-glass-soft rounded-lg p-2">
          <div className="text-[10px] tracking-widest uppercase opacity-70 mb-1">Quick command (focus to see keyboard on Screen A)</div>
          <input
            className={`w-full bg-black/40 border ${focusedInputId === "linux-cmd-b" ? "border-sky-300/70 aero-glow" : "border-white/15"} rounded-md px-2 py-1 text-[12px] font-mono focus:outline-none`}
            value={inputValues["linux-cmd-b"] ?? ""}
            placeholder="e.g., xfce4-panel --restart"
            onFocus={() => focusInput("B", "linux-cmd-b")}
            onChange={() => {}}
            data-testid="input-linux-cmd-b"
          />
        </div>
      </div>
    </div>
  );
}
