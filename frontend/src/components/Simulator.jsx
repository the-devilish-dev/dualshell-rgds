import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useShell, MODES, ORIENTATIONS, LID } from "@/state/ShellContext";
import TopBar from "@/components/TopBar";
import DualScreen from "@/components/DualScreen";
import ControlsOverlay from "@/components/ControlsOverlay";
import SessionPanel from "@/components/SessionPanel";
import LidOverlay from "@/components/LidOverlay";
import KeyboardLegend from "@/components/KeyboardLegend";

export default function Simulator() {
  const { loaded, orientation, lidState } = useShell();
  const [sessionsOpen, setSessionsOpen] = useState(false);

  // Scale device to fit viewport (device is much larger than screen on small displays)
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const compute = () => {
      // Device size in vertical: ~ 720 x 1100 ; in book: ~ 1380 x 580
      const w = window.innerWidth;
      const h = window.innerHeight;
      const targetW = orientation === ORIENTATIONS.VERTICAL ? 740 : 1380;
      const targetH = orientation === ORIENTATIONS.VERTICAL ? 1110 : 600;
      const headerH = 64;
      const padding = 32;
      const availW = w - padding;
      const availH = h - headerH - padding;
      const s = Math.min(availW / targetW, availH / targetH, 1.05);
      setScale(Math.max(0.35, s));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [orientation]);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="aero-glass rounded-2xl px-8 py-6 aero-glow" data-testid="loader">
          <div className="aero-title text-xl tracking-wider aero-shadow-text">DualShell</div>
          <div className="text-sm opacity-70 mt-1">Initializing dual-display shell...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen flex flex-col">
      <TopBar onOpenSessions={() => setSessionsOpen(true)} />
      <div className="flex-1 flex items-center justify-center" data-testid="sim-stage">
        <motion.div
          style={{ scale }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          className="relative"
        >
          <DeviceFrame>
            <DualScreen />
            <ControlsOverlay />
          </DeviceFrame>
          <AnimatePresence>{lidState === LID.CLOSED && <LidOverlay />}</AnimatePresence>
        </motion.div>
      </div>
      <KeyboardLegend />
      <SessionPanel open={sessionsOpen} onClose={() => setSessionsOpen(false)} />
    </div>
  );
}

function DeviceFrame({ children }) {
  const { orientation } = useShell();
  const isBook = orientation === ORIENTATIONS.BOOK;
  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 180, damping: 22 }}
      className="device-chassis"
      style={{
        width: isBook ? 1380 : 740,
        height: isBook ? 600 : 1110,
      }}
      data-testid="device-chassis"
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 device-brand">DEVILISH LABS • RG DS</div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 device-brand">DUAL SHELL • GAMMAOS LITE</div>
      {children}
    </motion.div>
  );
}
