"use client";

import { cn } from "@/lib/cn";

/**
 * GlassPanel — 3-layer liquid glass composite.
 *
 * Layer 1 (z-0): Glass background with SVG displacement filter + backdrop blur.
 *                The filter ONLY touches this layer — text stays crisp.
 * Layer 2 (z-10): Specular highlight — inset shadows simulating physical glass edges.
 * Layer 3 (z-20): Crisp content — all children render here, completely unfiltered.
 */

interface GlassPanelProps {
  children: React.ReactNode;
  /** Classes for the outer wrapper (border, rounded, shadow, motion) */
  className?: string;
  /** Classes for the content layer (padding, flex, etc.) */
  contentClassName?: string;
  /** Override the glass background color. Default: bg-white/[0.03] */
  glassBg?: string;
  /** Border radius token to match on the specular layer. Default: rounded-2xl */
  rounded?: string;
  /** Whether to apply the SVG displacement filter to the glass layer */
  displace?: boolean;
}

export function GlassPanel({
  children,
  className,
  contentClassName,
  glassBg = "bg-white/[0.03]",
  rounded = "rounded-2xl",
  displace = true,
}: GlassPanelProps) {
  return (
    <div className={cn("relative overflow-hidden border border-white/10", rounded, className)}>
      {/* Layer 1: Glass Background — distortion is isolated here */}
      <div
        className={cn("absolute inset-0 z-0 backdrop-blur-3xl", glassBg)}
        style={displace ? { filter: "url('#liquid-glass')" } : undefined}
      />

      {/* Layer 2: Specular Highlights */}
      <div
        className={cn(
          "absolute inset-0 z-10 pointer-events-none",
          rounded,
          "shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),inset_0_-1px_1px_rgba(255,255,255,0.05)]"
        )}
      />

      {/* Layer 3: Crisp Content — NO filters */}
      <div className={cn("relative z-20", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
