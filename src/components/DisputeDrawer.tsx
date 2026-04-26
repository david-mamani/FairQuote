"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Copy, Check, X } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

interface DisputeDrawerProps {
  data: AnalysisResult;
  onClose: () => void;
}

export function DisputeDrawer({ data, onClose }: DisputeDrawerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(data.disputeScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = data.disputeScript;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [data.disputeScript]);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="dispute-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
      />

      {/* Drawer */}
      <motion.div
        key="dispute-drawer"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={spring}
        className="fixed bottom-0 left-0 right-0 z-[70] max-w-[420px] mx-auto"
      >
        {/* 3-layer glass panel */}
        <div className="relative overflow-hidden rounded-t-[28px] border border-white/[0.08] border-b-0 shadow-[0_-8px_40px_rgba(0,0,0,0.5)]">
          {/* Layer 1: Glass bg */}
          <div
            className="absolute inset-0 z-0 bg-[#0a0a0f]/90 backdrop-blur-3xl"
            style={{ filter: "url('#liquid-glass')" }}
          />
          {/* Layer 2: Specular */}
          <div className="absolute inset-0 z-10 rounded-t-[28px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] pointer-events-none" />
          {/* Layer 3: Content */}
          <div className="relative z-20">
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-8 h-1 rounded-full bg-white/[0.15]" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-[16px] font-semibold text-white tracking-tight">
                  Dispute Script
                </p>
                <p className="text-[12px] font-light text-white/35 mt-0.5">
                  Ready to send
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center hover:bg-white/[0.1] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-white/40" strokeWidth={1.5} />
              </button>
            </div>

            {/* Script */}
            <div className="px-6 pb-4 max-h-[42vh] overflow-y-auto">
              <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/[0.06]">
                <p className="text-[13px] font-light text-white/60 leading-[1.75] whitespace-pre-wrap">
                  {data.disputeScript}
                </p>
              </div>
            </div>

            {/* Copy button */}
            <div className="px-6 pb-10 pt-3">
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopy}
                className={`
                  w-full py-3.5 rounded-2xl cursor-pointer
                  flex items-center justify-center gap-2
                  text-[14px] font-semibold tracking-tight
                  transition-all duration-200
                  ${
                    copied
                      ? "bg-emerald-500/15 border border-emerald-500/20 text-emerald-400"
                      : "bg-white/[0.05] border border-white/[0.08] text-white/70 hover:bg-white/[0.08]"
                  }
                `}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={1.5} />
                    Copy to Clipboard
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
