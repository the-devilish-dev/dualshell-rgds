import React, { useEffect, useState } from "react";
import { useShell } from "@/state/ShellContext";

export default function FocusModeA() {
  const { focusActiveScreen, apps, focusAppId, focusInput, inputValues, focusedInputId } = useShell();
  const isActive = focusActiveScreen === "A";
  const app = apps.find((a) => a.id === focusAppId);

  if (!isActive) return <AmbientClock label="Screen A — Ambient" />;

  return (
    <div className="w-full h-full flex flex-col" data-testid="focus-mode-a-active">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <span className="aero-title text-xs">FOCUS — {app?.name}</span>
        <span className="ml-auto text-[10px] opacity-80">Screen A is the active workspace</span>
      </div>
      <FocusWorkspace app={app} focusInput={focusInput} screen="A" inputValues={inputValues} focusedInputId={focusedInputId} />
    </div>
  );
}

export function AmbientClock({ label = "Ambient" }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      setTime(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDate(d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }));
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: "radial-gradient(ellipse at center, #0a1428 0%, #02060f 100%)" }} data-testid="focus-ambient">
      <div className="text-[10px] tracking-widest uppercase opacity-50">{label}</div>
      <div className="aero-title text-7xl font-light tracking-widest mt-3 opacity-80 aero-shadow-text">{time || "—"}</div>
      <div className="text-sm opacity-50 mt-1">{date}</div>
      <div className="text-[10px] opacity-40 mt-6">Screen dimmed — Focus Mode</div>
    </div>
  );
}

export function FocusWorkspace({ app, focusInput, screen, inputValues, focusedInputId }) {
  const id = `focus-input-${screen}`;
  return (
    <div className="flex-1 p-4 flex flex-col gap-3" style={{ background: `radial-gradient(circle at 30% 0%, ${app?.color ?? "#5fa8d3"}33 0%, transparent 70%)` }}>
      <div className="aero-glass-soft rounded-2xl p-4 flex items-center gap-3">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl" style={{ background: `radial-gradient(circle at 30% 25%, #ffffff60, ${app?.color ?? "#5fa8d3"}aa)` }}>
          {app?.icon}
        </div>
        <div>
          <div className="aero-title text-xl aero-shadow-text">{app?.name}</div>
          <div className="text-[12px] opacity-80">{app?.description}</div>
        </div>
      </div>
      <div className="aero-glass-soft rounded-2xl p-3 flex-1 flex flex-col">
        <div className="text-[10px] tracking-widest uppercase opacity-70 mb-2">Deep work canvas — keyboard auto-routes to dimmed screen</div>
        <textarea
          className={`flex-1 rounded-md bg-black/30 border ${focusedInputId === id ? "border-sky-300/70 aero-glow" : "border-white/15"} p-2 text-[12px] resize-none focus:outline-none`}
          value={inputValues[id] ?? ""}
          placeholder="Start typing. The keyboard will appear on the dimmed screen."
          onFocus={() => focusInput(screen, id)}
          onChange={() => {}}
          data-testid={`focus-canvas-${screen}`}
        />
      </div>
    </div>
  );
}
