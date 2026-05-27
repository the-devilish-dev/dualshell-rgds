import React from "react";
import { useShell, ORIENTATIONS } from "@/state/ShellContext";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Circle } from "lucide-react";

/**
 * Visual representation of the physical RG DS controls overlay.
 * Positioned along the bottom of Screen B (vertical) or right edge (book).
 * Holding the on-screen SELECT enables mode switching in <ModeStrip>.
 */
export default function ControlsOverlay() {
  const { selectHeld, setSelectHeld, orientation, games, selectedGameId, setSelectedGameId, mode } = useShell();
  const isBook = orientation === ORIENTATIONS.BOOK;

  const cycleGame = (dir) => {
    if (!games?.length) return;
    const idx = Math.max(0, games.findIndex((g) => g.id === selectedGameId));
    const next = (idx + dir + games.length) % games.length;
    setSelectedGameId(games[next].id);
  };

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: isBook ? "auto" : 0,
        right: 0,
        bottom: isBook ? "auto" : 0,
        top: isBook ? 0 : "auto",
        width: isBook ? 30 : "100%",
        height: isBook ? "100%" : 30,
      }}
      data-testid="controls-overlay"
    >
      <div className="absolute pointer-events-auto"
        style={isBook
          ? { top: "50%", right: -38, transform: "translateY(-50%)" }
          : { left: "50%", bottom: -42, transform: "translateX(-50%)" }
        }
      >
        <div className="aero-glass-soft rounded-2xl px-3 py-2 flex items-center gap-3">
          {/* D-pad */}
          <div className="grid grid-cols-3 grid-rows-3 gap-0.5 w-[78px] h-[78px]">
            <div />
            <DpadBtn onClick={() => mode === "game" && cycleGame(-1)}><ChevronUp size={16}/></DpadBtn>
            <div />
            <DpadBtn><ChevronLeft size={16}/></DpadBtn>
            <div className="flex items-center justify-center"><div className="w-3 h-3 rounded-full bg-black/40 border border-white/10" /></div>
            <DpadBtn><ChevronRight size={16}/></DpadBtn>
            <div />
            <DpadBtn onClick={() => mode === "game" && cycleGame(1)}><ChevronDown size={16}/></DpadBtn>
            <div />
          </div>

          <div className="flex flex-col gap-1 items-center">
            <button
              onMouseDown={() => setSelectHeld(true)}
              onMouseUp={() => setSelectHeld(false)}
              onMouseLeave={() => setSelectHeld(false)}
              onTouchStart={() => setSelectHeld(true)}
              onTouchEnd={() => setSelectHeld(false)}
              className={`aero-btn !py-1 !px-2 text-[10px] tracking-widest ${selectHeld ? "!bg-sky-300" : ""}`}
              data-testid="btn-select"
              title="Hold to switch modes"
            >
              SELECT {selectHeld && "(held)"}
            </button>
            <div className="aero-btn !py-1 !px-2 text-[10px] tracking-widest cursor-default">START</div>
          </div>

          {/* ABXY */}
          <div className="grid grid-cols-3 grid-rows-3 gap-0.5 w-[78px] h-[78px]">
            <div />
            <FaceBtn color="#3aa1ff" label="X" />
            <div />
            <FaceBtn color="#f7c948" label="Y" />
            <div className="flex items-center justify-center"><Circle size={10} className="opacity-50" /></div>
            <FaceBtn color="#e85d75" label="A" />
            <div />
            <FaceBtn color="#5fb86a" label="B" />
            <div />
          </div>
        </div>
      </div>
    </div>
  );
}

function DpadBtn({ children, onClick }) {
  return (
    <button onClick={onClick} className="aero-btn !p-0 !py-0 !px-0 w-[26px] h-[26px] flex items-center justify-center">
      {children}
    </button>
  );
}
function FaceBtn({ color, label }) {
  return (
    <button
      className="w-[24px] h-[24px] rounded-full flex items-center justify-center text-[10px] font-bold"
      style={{
        color: "#08182e",
        background: `radial-gradient(circle at 30% 25%, #ffffff 0%, ${color} 60%, ${color} 100%)`,
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 2px rgba(0,0,0,0.6)",
      }}
    >
      {label}
    </button>
  );
}
