import React from "react";
import { useShell } from "@/state/ShellContext";
import { Bell, Inbox, Cpu, Wifi, Battery } from "lucide-react";

export default function AndroidModeA() {
  const { apps, selectedAppId, openAppId, notifications, focusInput, inputValues, focusedInputId } = useShell();
  const selected = apps.find((a) => a.id === (openAppId || selectedAppId));
  return (
    <div className="w-full h-full flex flex-col" data-testid="android-mode-a">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <Bell size={14}/>
        <span className="aero-title text-xs">Notifications & Context</span>
        <div className="ml-auto flex items-center gap-2 text-[10px] opacity-80">
          <Wifi size={12}/> <Cpu size={12}/> <Battery size={12}/> 84%
        </div>
      </div>

      <div className="flex-1 p-3 grid grid-cols-2 gap-3 overflow-auto aero-scroll">
        <div className="aero-glass-soft rounded-xl p-3">
          <div className="text-[10px] tracking-widest uppercase opacity-70 mb-2">Selected App</div>
          {selected ? (
            <div>
              <div className="text-2xl">{selected.icon}</div>
              <div className="aero-title text-sm mt-1">{selected.name}</div>
              <div className="text-[11px] opacity-70">{selected.category}</div>
              <div className="text-[11px] mt-2 opacity-85 leading-snug">{selected.description}</div>
            </div>
          ) : <div className="text-xs opacity-60">No app selected on Screen B.</div>}
        </div>

        <div className="aero-glass-soft rounded-xl p-3">
          <div className="text-[10px] tracking-widest uppercase opacity-70 mb-2 flex items-center gap-2"><Inbox size={12}/> Notifications</div>
          <ul className="space-y-1.5">
            {notifications.map((n) => (
              <li key={n.id} className="flex items-center gap-2 p-2 rounded-lg bg-white/6 border border-white/10">
                <div className="w-2 h-2 rounded-full" style={{ background: n.color }} />
                <div className="flex-1">
                  <div className="text-[12px] font-semibold">{n.app}</div>
                  <div className="text-[11px] opacity-75">{n.title}</div>
                </div>
                <div className="text-[10px] opacity-50">{n.time}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="aero-glass-soft rounded-xl p-3 col-span-2">
          <div className="text-[10px] tracking-widest uppercase opacity-70 mb-2">Notes (try focusing this to see keyboard appear on Screen B)</div>
          <textarea
            className={`w-full h-24 rounded-md bg-black/30 border ${focusedInputId === "notes-a" ? "border-sky-300/70 aero-glow" : "border-white/15"} p-2 text-[12px] resize-none focus:outline-none`}
            value={inputValues["notes-a"] ?? ""}
            placeholder="Click here → keyboard appears on the OPPOSITE screen."
            onFocus={() => focusInput("A", "notes-a")}
            onChange={() => {}}
            data-testid="input-notes-a"
          />
        </div>
      </div>
    </div>
  );
}
