import React from "react";
import { useShell } from "@/state/ShellContext";

const ROW1 = ["1","2","3","4","5","6","7","8","9","0"];
const ROW2 = ["q","w","e","r","t","y","u","i","o","p"];
const ROW3 = ["a","s","d","f","g","h","j","k","l"];
const ROW4 = ["z","x","c","v","b","n","m"];

export default function VirtualKeyboard() {
  const { typeKey, blurInput, focusedScreen } = useShell();

  const renderKey = (k, opts = {}) => (
    <button
      key={k + (opts.label ?? "")}
      className={`aero-key ${opts.wide ? "wide" : ""}`}
      style={{ width: opts.width ?? 34, height: 34 }}
      onClick={() => typeKey(opts.value ?? k)}
      data-testid={`key-${(opts.testid ?? k)}`}
    >
      {opts.label ?? k}
    </button>
  );

  return (
    <div className="aero-glass border-t border-white/20 px-2 py-2 flex flex-col items-center gap-1.5" data-testid="virtual-keyboard">
      <div className="flex items-center justify-between w-full px-1 pb-1">
        <span className="text-[10px] tracking-widest uppercase opacity-80">
          Soft Keyboard — routed to opposite screen of focus ({focusedScreen ? `focus: ${focusedScreen}` : "no focus"})
        </span>
        <button className="aero-btn aero-btn-ghost !py-1 !px-2 text-[10px]" onClick={blurInput} data-testid="key-dismiss">Dismiss</button>
      </div>
      <div className="flex gap-1">{ROW1.map((k) => renderKey(k))}</div>
      <div className="flex gap-1">{ROW2.map((k) => renderKey(k))}</div>
      <div className="flex gap-1">{ROW3.map((k) => renderKey(k))}</div>
      <div className="flex gap-1">
        {renderKey("shift", { width: 52, label: "⇧", value: "", testid: "shift" })}
        {ROW4.map((k) => renderKey(k))}
        {renderKey("back", { width: 52, label: "⌫", value: "BACKSPACE", testid: "backspace" })}
      </div>
      <div className="flex gap-1">
        {renderKey("sym", { width: 50, label: "&123", value: "", testid: "sym" })}
        {renderKey(".", { width: 34 })}
        {renderKey("space", { width: 220, label: "— space —", value: "SPACE", testid: "space" })}
        {renderKey(",", { width: 34 })}
        {renderKey("enter", { width: 72, label: "↵", value: "ENTER", testid: "enter" })}
      </div>
    </div>
  );
}
