"use client";

import React from "react";
import { cn } from "./utils.ts";

interface BorderBeamProps {
  className?: string;
  /** Seconds for one full seamless loop */
  duration?: number;
  /** Seconds of delay before starting */
  delay?: number;
  reverse?: boolean;
  colorFrom?: string;
  colorTo?: string;
}

/**
 * 120fps GPU-composited border beam using a masked rotating conic gradient.
 * Keyframes live in app.css (`sc-border-beam-spin` / `sc-border-beam-spin-rev`).
 * Parent must have `position: relative` and a border radius.
 */
export function BorderBeam({
  className,
  duration = 5,
  delay = 0,
  reverse = false,
  colorFrom = "#a855f7",
  colorTo = "#38bdf8",
}: BorderBeamProps) {
  const animName = reverse ? "sc-border-beam-spin-rev" : "sc-border-beam-spin";
  const gradient = `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${colorFrom} 295deg, ${colorTo} 335deg, rgba(255,255,255,0.92) 352deg, transparent 360deg)`;

  return (
    <div
      aria-hidden="true"
      data-slot="border-beam"
      className={cn(
        "border-beam pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] motion-reduce:hidden",
        className
      )}
    >
      <div
        className="border-beam-spinner"
        style={{
          background: gradient,
          animation: `${animName} ${duration}s linear ${-delay}s infinite`,
        }}
      />
    </div>
  );
}
