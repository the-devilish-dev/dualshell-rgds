import React from "react";
import { useShell } from "@/state/ShellContext";
import { Library, ChevronRight } from "lucide-react";

export default function GameModeB() {
  const { games, selectedGameId, setSelectedGameId } = useShell();
  return (
    <div className="w-full h-full flex flex-col" data-testid="game-mode-b">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <Library size={14}/>
        <span className="aero-title text-xs">Daijishō — Library</span>
        <span className="ml-auto text-[10px] opacity-80">{games.length} titles</span>
      </div>
      <div className="flex-1 overflow-auto aero-scroll p-2 space-y-1">
        {games.map((g) => {
          const active = g.id === selectedGameId;
          return (
            <button
              key={g.id}
              onClick={() => setSelectedGameId(g.id)}
              className={`w-full flex items-center gap-3 p-2 rounded-xl text-left border transition-all
                ${active ? "border-sky-300/70 aero-glow bg-white/10" : "border-white/10 bg-white/4 hover:bg-white/10"}`}
              data-testid={`game-row-${g.id}`}
            >
              <div className="w-12 h-12 rounded-lg flex-shrink-0" style={{ background: g.artwork, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4)" }} />
              <div className="flex-1">
                <div className="text-[12px] font-semibold leading-tight">{g.title}</div>
                <div className="text-[10px] opacity-70">{g.system} · {g.year} · {g.developer}</div>
              </div>
              {active && <ChevronRight size={14} className="opacity-80"/>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
