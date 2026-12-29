"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const INIT_LINES = [
  "Opening candidate profile...",
  "Engineering capabilities loaded.",
  "Project archive initialized.",
  "Innovation timeline connected.",
  "Beyond the résumé.",
] as const;

interface ScreenPortalProps {
  visibleLineCount: number;
  portalOpen: boolean;
  dissolveOut: boolean;
}

/**
 * Scene 4 — Controlled royal-blue optical portal mask, sparse light particles,
 * and technical initialization sequence dissolving seamlessly into the homepage.
 */
export function ScreenPortal({
  visibleLineCount,
  portalOpen,
  dissolveOut,
}: ScreenPortalProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-[70] flex items-center justify-center overflow-hidden transition-opacity duration-700 ease-out",
        portalOpen ? "opacity-100" : "opacity-0",
        dissolveOut && "opacity-0"
      )}
      aria-live="polite"
    >
      {/* Subtle dark obsidian veil with expanding radial light aperture */}
      <div
        className="absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: portalOpen
            ? "radial-gradient(circle at 50% 50%, rgba(16, 26, 48, 0.94) 0%, #080A0F 58%, #05070B 100%)"
            : "#080A0F",
        }}
      />

      {/* Elegant expanding royal-blue horizon ring */}
      <div
        className={cn(
          "absolute h-[280px] w-[280px] rounded-full border border-[#91B8FF]/25 transition-all duration-[950ms] ease-out sm:h-[420px] sm:w-[420px]",
          portalOpen ? "scale-[1.7] opacity-40" : "scale-[0.4] opacity-0",
          dissolveOut && "scale-[2.6] opacity-0"
        )}
        style={{
          boxShadow:
            "0 0 90px rgba(65,105,225,0.22), inset 0 0 60px rgba(65,105,225,0.14)",
        }}
      />

      {/* Sparse deterministic light motes (no glitch clutter) */}
      <div className="absolute inset-0 overflow-hidden opacity-60">
        {[
          { left: "24%", top: "32%", size: 2 },
          { left: "72%", top: "28%", size: 2 },
          { left: "38%", top: "68%", size: 1.5 },
          { left: "64%", top: "71%", size: 2 },
          { left: "18%", top: "56%", size: 1.5 },
          { left: "81%", top: "52%", size: 1.5 },
        ].map((p, i) => (
          <span
            key={i}
            className={cn(
              "absolute rounded-full bg-[#91B8FF] transition-transform duration-1000 ease-out",
              portalOpen ? "scale-100 opacity-75" : "scale-0 opacity-0"
            )}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              boxShadow: "0 0 12px rgba(145,184,255,0.9)",
            }}
          />
        ))}
      </div>

      {/* Technical initialization cadence */}
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#91B8FF]/80 uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4169E1] shadow-[0_0_8px_#4169E1]" />
          <span>SYSTEM INITIALIZATION</span>
        </div>

        <ul className="space-y-2.5 font-mono text-[13px] sm:text-[14px]">
          {INIT_LINES.map((line, idx) => {
            const shown = idx < visibleLineCount;
            const isFinal = idx === INIT_LINES.length - 1;
            return (
              <li
                key={line}
                className={cn(
                  "flex items-center gap-3 transition-all duration-300 ease-out",
                  shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  isFinal
                    ? "pt-2 font-display text-[20px] font-medium tracking-[-0.01em] text-[#F1F3F7] sm:text-[24px]"
                    : "text-[#B6C2D9]"
                )}
              >
                {!isFinal && (
                  <span className="h-[1px] w-4 shrink-0 bg-[#4169E1]/80" />
                )}
                <span>{line}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
