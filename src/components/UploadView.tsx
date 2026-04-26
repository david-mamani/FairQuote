"use client";

import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { UploadCloud } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

interface UploadViewProps {
  onFileSelected: (file: File) => void;
}

export function UploadView({ onFileSelected }: UploadViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files?.[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={spring}
      className="flex flex-col items-center px-6 pt-12 pb-16"
    >
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.08 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-semibold tracking-tight text-white leading-[1.15] text-balance mx-auto text-center">
          Upload your mechanic&apos;s quote.
        </h1>
        <p className="text-[15px] font-light text-white/40 leading-relaxed mt-4 max-w-[280px] mx-auto">
          We&apos;ll reveal the fair price.
        </p>
      </motion.div>

      {/* Dropzone — GlassPanel with click */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...spring, delay: 0.16 }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        className="w-full"
      >
        <GlassPanel
          className="cursor-pointer border-dashed w-full"
          contentClassName="p-8 flex flex-col items-center justify-center gap-6 aspect-[4/3]"
          rounded="rounded-[32px]"
        >
          <div
            role="button"
            tabIndex={0}
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onKeyDown={(e) => e.key === "Enter" && handleClick()}
            className="flex flex-col items-center gap-6 w-full"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
              <UploadCloud className="w-7 h-7 text-white/40" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <p className="text-[15px] font-medium text-white/70">
                Upload your estimate
              </p>
              <p className="text-[13px] font-light text-white/30 mt-1">
                Photo, screenshot, or PDF
              </p>
            </div>
          </div>
        </GlassPanel>
      </motion.div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload repair estimate"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, delay: 0.32 }}
        className="mt-10 text-[11px] font-light text-white/20 tracking-widest uppercase"
      >
        Encrypted &middot; Private &middot; Instant
      </motion.p>
    </motion.div>
  );
}
