import React, { useState } from "react";
import { useShell, MODES } from "@/state/ShellContext";
import { Smartphone, Terminal, Gamepad2, Focus } from "lucide-react";

const MODE_ICONS = [
  { mode: MODES.ANDROID, label: "Android", Icon: Smartphone, hint: "Apps & launcher" },
  { mode: MODES.LINUX, label: "Linux", Icon: Terminal, hint: "Termux:X11 desktop" },
  { mode: MODES.GAME, label: "Game", Icon: Gamepad2, hint: "Daijishō frontend" },
  { mode: MODES.FOCUS, label: "Focus", Icon: Focus, hint: "Single-app deep work" },
];

export default function ModeStrip() {
  const { mode, requestModeChange, selectHeld } = useShell();
  const [shakeMode, setShakeMode] = useState(null);

  const handleClick = (m) => {
    const ok = requestModeChange(m);
    if (!ok) {
      setShakeMode(m);
      setTimeout(() => setShakeMode(null), 320);
    }
  };

  return (
    <div className="aero-taskbar flex items-center gap-2 px-3 py-2" data-testid="mode-strip">
      <div className="aero-orb aero-orb-sm pulse-glow" title="DualShell" />
      <div className="text-[10px] tracking-widest uppercase opacity-80 mr-1 aero-shadow-text">Mode</div>
      {MODE_ICONS.map(({ mode: m, label, Icon, hint }) => {
        const active = mode === m;
        const locked = !selectHeld && !active;
        return (
          <button
            key={m}
            onClick={() => handleClick(m)}
            className={`aero-taskbar-tile ${active ? "active" : ""} ${locked ? "locked" : ""} ${shakeMode === m ? "shake" : ""}`}
            title={`${label} — ${hint}${locked ? " (Hold SELECT to change)" : ""}`}
            data-testid={`mode-tile-${m}`}
          >
            <Icon size={18} color={active ? "#fff" : "#dff0ff"} />
          </button>
        );
      })}
      <div className="ml-auto flex items-center gap-2 text-[10px] tracking-widest uppercase opacity-80">
        <span className={`px-2 py-0.5 rounded-md border ${selectHeld ? "bg-sky-400/30 border-sky-200/60 text-sky-50" : "bg-black/30 border-white/10"}`}>SELECT</span>
      </div>
    </div>
  );
}
