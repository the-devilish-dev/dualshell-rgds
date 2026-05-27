import React from "react";
import { useShell } from "@/state/ShellContext";
import { Search } from "lucide-react";

export default function AndroidModeB() {
  const { apps, setSelectedAppId, setOpenAppId, selectedAppId, openAppId, focusInput, inputValues, focusedInputId } = useShell();
  return (
    <div className="w-full h-full flex flex-col" data-testid="android-mode-b">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <span className="aero-title text-xs">Home — DualShell Launcher</span>
        <div className="ml-auto flex items-center gap-2 text-[10px] opacity-80">Screen B · Primary</div>
      </div>

      <div className="p-3 flex items-center gap-2 border-b border-white/8">
        <div className={`flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-black/30 border ${focusedInputId === "search-b" ? "border-sky-300/70 aero-glow" : "border-white/15"}`}>
          <Search size={14}/>
          <input
            className="flex-1 bg-transparent text-[12px] focus:outline-none"
            placeholder="Search apps  — focus to see keyboard appear on Screen A"
            value={inputValues["search-b"] ?? ""}
            onFocus={() => focusInput("B", "search-b")}
            onChange={() => {}}
            data-testid="input-search-b"
          />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-4 gap-3 p-3 overflow-auto aero-scroll">
        {apps.map((a) => {
          const active = a.id === (openAppId || selectedAppId);
          return (
            <button
              key={a.id}
              onClick={() => setSelectedAppId(a.id)}
              onDoubleClick={() => setOpenAppId(a.id)}
              className={`aero-glass-soft rounded-xl p-2 flex flex-col items-center gap-1.5 transition-all border ${active ? "border-sky-300/70 aero-glow" : "border-white/12"} hover:bg-white/12`}
              data-testid={`app-tile-${a.id}`}
              title={`${a.name}\n(double-click to open)`}
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl" style={{ background: `radial-gradient(circle at 30% 25%, #ffffff60, ${a.color}aa)` }}>
                {a.icon}
              </div>
              <div className="text-[11px] text-center leading-tight font-medium">{a.name}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
