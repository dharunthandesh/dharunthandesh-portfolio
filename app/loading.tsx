import React from "react";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080A0F]">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#91B8FF] uppercase">
        <span className="h-2 w-2 rounded-full bg-[#4169E1] animate-subtle-pulse" />
        <span>Loading record</span>
      </div>
    </div>
  );
}
