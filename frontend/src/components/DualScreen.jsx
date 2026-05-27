import React from "react";
import { motion } from "framer-motion";
import { useShell, ORIENTATIONS } from "@/state/ShellContext";
import ScreenA from "@/components/ScreenA";
import ScreenB from "@/components/ScreenB";

export default function DualScreen() {
  const { orientation } = useShell();
  const isBook = orientation === ORIENTATIONS.BOOK;

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 170, damping: 24 }}
      className="absolute"
      style={{
        top: isBook ? 60 : 30,
        left: isBook ? 30 : 50,
        right: isBook ? 30 : 50,
        bottom: isBook ? 60 : 30,
        display: "flex",
        flexDirection: isBook ? "row" : "column",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-testid="dual-screen"
    >
      <motion.div layout className="screen aero-glow" data-testid="screen-a-frame">
        <ScreenA />
      </motion.div>
      <motion.div
        layout
        className={`hinge-bezel ${isBook ? "book" : "vertical"}`}
        style={{
          width: isBook ? 24 : 640,
          height: isBook ? 480 : 24,
        }}
        data-testid="hinge-bezel"
      />
      <motion.div layout className="screen aero-glow" data-testid="screen-b-frame">
        <ScreenB />
      </motion.div>
    </motion.div>
  );
}
