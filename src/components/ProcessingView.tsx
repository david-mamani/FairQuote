"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getProcessingStages } from "@/lib/services/aiService";
import { GlassPanel } from "@/components/GlassPanel";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

export function ProcessingView() {
  const stages = getProcessingStages();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, [stages.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={spring}
      className="flex flex-col items-center justify-center px-8 py-24 min-h-[65vh]"
    >
      {/* Pulsing Glass Ring */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...spring, delay: 0.06 }}
        className="relative mb-16"
      >
        {/* Outer glow */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-[-24px] rounded-full bg-violet-500/15 blur-3xl"
        />

        {/* Glass ring — 3 layer pattern */}
        <GlassPanel
          className="w-32 h-32 border-white/[0.08]"
          contentClassName="w-full h-full flex items-center justify-center"
          rounded="rounded-full"
        >
          {/* Spinning arc */}
          <div className="absolute inset-3 rounded-full animate-spin-ring z-30">
            <div className="w-full h-full rounded-full border-2 border-transparent border-t-violet-400/50" />
          </div>
          {/* Inner pulse */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-3 h-3 rounded-full bg-violet-400/60"
          />
        </GlassPanel>
      </motion.div>

      {/* Status text */}
      <div className="text-center h-[48px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={stages[idx]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={spring}
            className="text-[15px] font-light text-white/50"
          >
            {stages[idx]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2.5 mt-6">
        {stages.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              backgroundColor: i <= idx ? "rgba(139,92,246,0.6)" : "rgba(255,255,255,0.08)",
              scale: i === idx ? 1.4 : 1,
            }}
            transition={spring}
            className="w-1.5 h-1.5 rounded-full"
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, delay: 0.2 }}
        className="mt-12 text-[10px] font-light text-white/15 tracking-[0.2em] uppercase"
      >
        Analyzing estimate
      </motion.p>
    </motion.div>
  );
}
