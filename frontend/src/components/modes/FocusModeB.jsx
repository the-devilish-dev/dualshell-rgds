import React from "react";
import { useShell } from "@/state/ShellContext";
import { AmbientClock, FocusWorkspace } from "@/components/modes/FocusModeA";
import { ArrowLeftRight } from "lucide-react";

export default function FocusModeB() {
  const { focusActiveScreen, setFocusActiveScreen, apps, focusAppId, setFocusAppId, focusInput, inputValues, focusedInputId } = useShell();
  const isActive = focusActiveScreen === "B";
  const app = apps.find((a) => a.id === focusAppId);

  if (!isActive) {
    return (
      <div className="relative w-full h-full">
        <AmbientClock label="Screen B — Ambient" />
        <button
          className="absolute top-2 right-2 aero-btn !py-1 !px-2 text-[10px]"
          onClick={() => setFocusActiveScreen("B")}
          data-testid="focus-switch-active-b"
        >
          <ArrowLeftRight size={12}/> Make B Active
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col" data-testid="focus-mode-b-active">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <span className="aero-title text-xs">FOCUS — {app?.name}</span>
        <select
          value={focusAppId}
          onChange={(e) => setFocusAppId(e.target.value)}
          className="ml-auto bg-white/30 text-[10px] rounded px-2 py-0.5 text-[#06223f]"
          data-testid="focus-app-picker"
        >
          {apps.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <button
          onClick={() => setFocusActiveScreen("A")}
          className="aero-btn !py-1 !px-2 text-[10px]"
          data-testid="focus-switch-active-a"
        >
          <ArrowLeftRight size={12}/> Active → A
        </button>
      </div>
      <FocusWorkspace app={app} focusInput={focusInput} screen="B" inputValues={inputValues} focusedInputId={focusedInputId} />
    </div>
  );
}
