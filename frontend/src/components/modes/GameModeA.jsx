import React from "react";
import { useShell } from "@/state/ShellContext";
import { Gamepad2, Calendar, Users, Building2, Star } from "lucide-react";

export default function GameModeA() {
  const { games, selectedGameId } = useShell();
  const g = games.find((x) => x.id === selectedGameId) || games[0];
  if (!g) return null;
  return (
    <div className="w-full h-full flex flex-col" data-testid="game-mode-a">
      <div className="aero-titlebar px-3 py-1.5 flex items-center gap-2">
        <Gamepad2 size={14}/>
        <span className="aero-title text-xs">Now Viewing</span>
        <span className="ml-auto text-[10px] opacity-80">{g.system}</span>
      </div>
      <div className="flex-1 p-3 flex flex-col gap-3 overflow-auto aero-scroll">
        <div className="rounded-xl overflow-hidden aero-glow-strong" style={{ height: 200 }}>
          <div className="w-full h-full relative" style={{ background: g.artwork }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.55) 100%)" }} />
            <div className="absolute bottom-2 left-2 right-2 text-white">
              <div className="aero-title text-lg leading-tight aero-shadow-text">{g.title}</div>
              <div className="text-[11px] opacity-90">{g.developer} · {g.year}</div>
            </div>
          </div>
        </div>
        <div className="aero-glass-soft rounded-xl p-3">
          <div className="text-[11px] leading-snug opacity-90">{g.description}</div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Stat icon={<Calendar size={12}/>} label="Year" value={g.year} />
          <Stat icon={<Users size={12}/>} label="Players" value={g.players} />
          <Stat icon={<Building2 size={12}/>} label="Developer" value={g.developer} />
          <Stat icon={<Star size={12}/>} label="Play Count" value={g.play_count} />
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="aero-glass-soft rounded-lg p-2 flex items-center gap-2">
      <div className="opacity-70">{icon}</div>
      <div className="flex-1">
        <div className="text-[10px] tracking-widest uppercase opacity-65">{label}</div>
        <div className="text-[12px] font-semibold leading-tight">{value}</div>
      </div>
    </div>
  );
}
