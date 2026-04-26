"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shield } from "lucide-react";
import { UploadView } from "@/components/UploadView";
import { ProcessingView } from "@/components/ProcessingView";
import { ResultsView } from "@/components/ResultsView";
import { DisputeDrawer } from "@/components/DisputeDrawer";
import { analyzeEstimate } from "@/lib/services/aiService";
import type { AppState, AnalysisResult } from "@/lib/types";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const ORBS = [
  {
    color: "bg-emerald-500/30",
    size: "w-[500px] h-[500px]",
    pos: "top-[-10%] left-[-20%]",
    dx: [0, 30, -15, 0],
    dy: [0, -25, 20, 0],
  },
  {
    color: "bg-violet-600/30",
    size: "w-[400px] h-[400px]",
    pos: "bottom-[-10%] right-[-10%]",
    dx: [0, -25, 18, 0],
    dy: [0, 35, -20, 0],
  },
  {
    color: "bg-blue-600/20",
    size: "w-[300px] h-[300px]",
    pos: "top-[40%] left-[20%]",
    dx: [0, 20, -30, 0],
    dy: [0, -18, 25, 0],
  },
];

export default function Home() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showDispute, setShowDispute] = useState(false);

  const handleFileSelected = useCallback(async (file: File) => {
    setAppState("processing");
    try {
      const result = await analyzeEstimate(file);
      setAnalysisResult(result);
      setAppState("results");
    } catch {
      setAppState("upload");
    }
  }, []);

  const handleGenerateDispute = useCallback(() => {
    setShowDispute(true);
    setAppState("dispute");
  }, []);

  const handleCloseDispute = useCallback(() => {
    setShowDispute(false);
    setAppState("results");
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507]">
      {/* Background Orbs — large, bright, animated */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        {ORBS.map((orb, i) => (
          <motion.div
            key={i}
            animate={{ x: orb.dx, y: orb.dy }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className={`absolute rounded-full blur-[120px] ${orb.color} ${orb.size} ${orb.pos}`}
          />
        ))}
      </div>

      {/* Mobile Container */}
      <div className="relative max-w-[420px] mx-auto min-h-screen overflow-x-hidden flex flex-col">
        {/* Header — layered glass (no filter on text) */}
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="sticky top-0 z-40"
        >
          <div className="relative overflow-hidden border-b border-white/[0.06]">
            {/* Glass bg layer */}
            <div
              className="absolute inset-0 z-0 bg-[#050507]/50 backdrop-blur-2xl"
              style={{ filter: "url('#liquid-glass')" }}
            />
            {/* Content layer */}
            <div className="relative z-20 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-white/50" strokeWidth={1.5} />
                </div>
                <span className="text-[16px] font-semibold tracking-tight text-white/90">
                  FairQuote
                </span>
              </div>
              <AnimatePresence>
                {(appState === "results" || appState === "dispute") && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={spring}
                    className="px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20"
                  >
                    <span className="text-[10px] font-medium text-red-400 tracking-wide">
                      ISSUES FOUND
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="relative">
          <AnimatePresence mode="wait">
            {appState === "upload" && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={spring}
              >
                <UploadView onFileSelected={handleFileSelected} />
              </motion.div>
            )}
            {appState === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={spring}
              >
                <ProcessingView />
              </motion.div>
            )}
            {(appState === "results" || appState === "dispute") && analysisResult && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={spring}
              >
                <ResultsView
                  data={analysisResult}
                  onGenerateDispute={handleGenerateDispute}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Dispute Drawer */}
      <AnimatePresence>
        {showDispute && analysisResult && (
          <DisputeDrawer data={analysisResult} onClose={handleCloseDispute} />
        )}
      </AnimatePresence>
    </div>
  );
}
