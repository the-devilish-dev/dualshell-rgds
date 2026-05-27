import React, { useEffect, useState } from "react";
import { useShell, MODES, ORIENTATIONS, LID } from "@/state/ShellContext";
import { Power, Library, MonitorSmartphone, RotateCw } from "lucide-react";

export default function TopBar({ onOpenSessions }) {
  const { orientation, toggleOrientation, toggleLid, lidState, mode, focusedScreen, keyboardScreen } = useShell();
  const [clock, setClock] = useState("");

  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      setClock(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="sticky top-0 z-40 px-4 py-3 flex items-center gap-3 aero-glass border-b border-white/10" data-testid="top-bar">
      <div className="flex items-center gap-2">
        <div className="aero-orb aero-orb-sm" />
        <div>
          <div className="aero-title text-base leading-tight aero-shadow-text">DualShell</div>
          <div className="text-[10px] tracking-wider opacity-70 leading-tight">DEVILISH LABS · RG DS SYSTEM SHELL</div>
        </div>
      </div>

      <div className="mx-4 h-7 w-px bg-white/15" />

      <div className="flex items-center gap-2 text-xs">
        <Pill label="Mode" value={mode.toUpperCase()} />
        <Pill label="Orientation" value={orientation === ORIENTATIONS.VERTICAL ? "VERTICAL" : "BOOK"} />
        <Pill label="Lid" value={lidState === LID.OPEN ? "OPEN" : "CLOSED"} tone={lidState === LID.OPEN ? "good" : "warn"} />
        <Pill label="Focus" value={focusedScreen ? `Screen ${focusedScreen}` : "—"} />
        <Pill label="Keyboard" value={keyboardScreen ? `on Screen ${keyboardScreen}` : "hidden"} tone={keyboardScreen ? "accent" : "muted"} />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="aero-btn aero-btn-ghost" onClick={toggleOrientation} data-testid="btn-orientation">
          <RotateCw size={14} /> Rotate ({orientation === ORIENTATIONS.VERTICAL ? "→ Book" : "→ Vertical"})
        </button>
        <button className="aero-btn aero-btn-ghost" onClick={toggleLid} data-testid="btn-lid">
          <Power size={14} /> {lidState === LID.OPEN ? "Close Lid" : "Open Lid"}
        </button>
        <button className="aero-btn aero-btn-ghost" onClick={onOpenSessions} data-testid="btn-sessions">
          <Library size={14} /> Sessions
        </button>
        <div className="aero-btn aero-btn-ghost" data-testid="clock">
          <MonitorSmartphone size={14} /> {clock}
        </div>
      </div>
    </div>
  );
}

function Pill({ label, value, tone = "default" }) {
  const palette = {
    default: "bg-white/10 border-white/20",
    good: "bg-emerald-400/20 border-emerald-300/40",
    warn: "bg-amber-400/20 border-amber-300/40",
    accent: "bg-sky-400/25 border-sky-200/50",
    muted: "bg-white/5 border-white/10 opacity-70",
  }[tone];
  return (
    <div className={`px-2.5 py-1 rounded-md border ${palette} text-[11px] flex items-center gap-1.5`}>
      <span className="opacity-65">{label}</span>
      <span className="font-semibold tracking-wide">{value}</span>
    </div>
  );
}
