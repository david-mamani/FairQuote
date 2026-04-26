"use client";

import { motion } from "framer-motion";
import { AlertTriangle, AlertOctagon, CheckCircle, TrendingDown, ChevronRight } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import type { AnalysisResult, LineItem } from "@/lib/types";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

interface ResultsViewProps {
  data: AnalysisResult;
  onGenerateDispute: () => void;
}

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(n);
}

const VERDICT = {
  fair: {
    glassBg: "bg-white/[0.02]",
    borderCls: "border-white/[0.08]",
    badge: "text-emerald-400/80",
    icon: CheckCircle,
    priceColor: "text-white/35",
  },
  overpriced: {
    glassBg: "bg-white/[0.02]",
    borderCls: "border-white/[0.08]",
    badge: "text-red-400",
    icon: TrendingDown,
    priceColor: "text-red-400",
  },
  fraud: {
    glassBg: "bg-red-500/10",
    borderCls: "border-red-500/15",
    badge: "text-red-400",
    icon: AlertOctagon,
    priceColor: "text-red-400",
  },
};

function ItemCard({ item, index }: { item: LineItem; index: number }) {
  const v = VERDICT[item.verdict];
  const Icon = v.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: 0.2 + index * 0.08 }}
    >
      <GlassPanel
        className={`${v.borderCls} w-full`}
        glassBg={v.glassBg}
        contentClassName="p-5"
      >
        {/* Title row */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-[15px] font-medium text-white tracking-tight">
            {item.name}
          </p>
          <div className="flex items-center gap-1.5">
            <Icon className={`w-3.5 h-3.5 ${v.badge}`} strokeWidth={1.5} />
            <span className={`text-[11px] font-medium ${v.badge}`}>
              {item.verdictLabel}
            </span>
          </div>
        </div>

        {/* Price row */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-light text-white/25 uppercase tracking-wider mb-1">
              Billed
            </p>
            <p className={`text-[20px] font-semibold tracking-tight ${v.priceColor}`}>
              {fmt(item.billedPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-light text-white/25 uppercase tracking-wider mb-1">
              Fair Value
            </p>
            <p className="text-[20px] font-semibold tracking-tight text-emerald-400">
              {fmt(item.fairPrice)}
            </p>
          </div>
        </div>

        {item.note && (
          <p className="mt-4 text-[12px] font-light text-white/30 leading-relaxed break-words whitespace-normal">
            {item.note}
          </p>
        )}
      </GlassPanel>
    </motion.div>
  );
}

export function ResultsView({ data, onGenerateDispute }: ResultsViewProps) {
  const flagged = data.items.filter((i) => i.verdict !== "fair").length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={spring}
      className="flex flex-col px-6 pt-6 pb-36"
    >
      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.06 }}
        className="mb-6"
      >
        <GlassPanel
          glassBg="bg-red-500/10"
          className="border-red-500/15"
          contentClassName="p-5 flex items-center gap-4"
        >
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" strokeWidth={1.5} />
          <div>
            <p className="text-[14px] font-semibold text-red-400 tracking-tight">
              CRITICAL: {fmt(data.overchargeAmount)} Overcharge Detected
            </p>
            <p className="text-[12px] font-light text-red-400/50 mt-0.5">
              {flagged} items flagged in your estimate
            </p>
          </div>
        </GlassPanel>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 w-full mb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.12 }}
        >
          <GlassPanel contentClassName="p-5">
            <p className="text-[10px] font-light text-white/30 uppercase tracking-wider mb-2">
              Total Billed
            </p>
            <p className="text-[24px] font-semibold tracking-tight text-white">
              {fmt(data.totalBilled)}
            </p>
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.16 }}
        >
          <GlassPanel contentClassName="p-5">
            <p className="text-[10px] font-light text-emerald-400/40 uppercase tracking-wider mb-2">
              Fair Value
            </p>
            <p className="text-[24px] font-semibold tracking-tight text-emerald-400">
              {fmt(data.fairMarketValue)}
            </p>
          </GlassPanel>
        </motion.div>
      </div>

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, delay: 0.2 }}
        className="text-[11px] font-medium text-white/20 uppercase tracking-[0.15em] mb-4 px-1"
      >
        Itemized Breakdown
      </motion.p>

      {/* Item Cards */}
      <div className="flex flex-col gap-4 w-full">
        {data.items.map((item, i) => (
          <ItemCard key={item.id} item={item} index={i} />
        ))}
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[370px] z-50">
        <motion.button
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onGenerateDispute}
            className="
              relative w-full py-4 rounded-2xl cursor-pointer overflow-hidden
              border border-emerald-400/20
              shadow-[0_0_32px_rgba(52,211,153,0.15)]
              text-[15px] font-semibold text-emerald-300 tracking-tight
              flex items-center justify-center gap-2
              hover:border-emerald-400/30 transition-colors duration-200
            "
          >
            {/* Glass bg layer */}
            <div
              className="absolute inset-0 z-0 bg-emerald-500/15 backdrop-blur-2xl"
              style={{ filter: "url('#liquid-glass')" }}
            />
            {/* Specular layer */}
            <div className="absolute inset-0 z-10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] pointer-events-none" />
            {/* Content */}
            <span className="relative z-20 flex items-center gap-2">
              Generate Dispute Script
              <ChevronRight className="w-4 h-4 text-emerald-300/60" strokeWidth={2} />
            </span>
          </motion.button>
      </div>
    </motion.div>
  );
}
