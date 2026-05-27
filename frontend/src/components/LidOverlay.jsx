import React from "react";
import { motion } from "framer-motion";
import { useShell } from "@/state/ShellContext";
import { Power } from "lucide-react";

export default function LidOverlay() {
  const { toggleLid } = useShell();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer"
      style={{
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.96) 70%)",
        backdropFilter: "blur(6px)",
      }}
      onClick={toggleLid}
      data-testid="lid-overlay"
    >
      <div className="aero-glass rounded-2xl px-8 py-6 text-center aero-glow">
        <div className="aero-title text-2xl tracking-widest aero-shadow-text">LID CLOSED</div>
        <div className="text-sm opacity-75 mt-1">Hall switch triggered — displays suspended</div>
        <div className="mt-4 inline-flex items-center gap-2 aero-btn">
          <Power size={14}/> Tap to open lid
        </div>
        <div className="text-[11px] mt-3 opacity-60">Session state, mode, and Termux:X11 instances are persisted in background.</div>
      </div>
    </motion.div>
  );
}
