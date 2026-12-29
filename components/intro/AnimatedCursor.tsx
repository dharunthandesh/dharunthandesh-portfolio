"use client";

import React from "react";

interface AnimatedCursorProps {
  cursorRef: React.RefObject<HTMLDivElement | null>;
  rippleKey: number;
}

/**
 * Crisp Windows-style mouse cursor with subtle double-click pulse ripple.
 */
export function AnimatedCursor({ cursorRef, rippleKey }: AnimatedCursorProps) {
  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[80] opacity-0 will-change-transform"
      style={{ transform: "translate3d(52vw, 56vh, 0)" }}
      aria-hidden="true"
    >
      {rippleKey > 0 && (
        <span
          key={rippleKey}
          className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-[#91B8FF] bg-[#4169E1]/20 animate-ping"
          style={{ animationDuration: "0.52s", animationIterationCount: 1 }}
        />
      )}
      <svg
        width="22"
        height="26"
        viewBox="0 0 22 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
      >
        <path
          d="M2.5 1.8L19.4 13.7C20.2 14.2 19.8 15.5 18.8 15.6L11.7 16.4L15.1 23.2C15.4 23.8 15.1 24.6 14.5 24.9L12.7 25.7C12.1 26 11.4 25.7 11.1 25.1L7.8 18.3L3.1 22.7C2.3 23.4 1 22.8 1 21.7V2.8C1 1.8 1.9 1.3 2.5 1.8Z"
          fill="#F5F7FA"
          stroke="#0A0E16"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
