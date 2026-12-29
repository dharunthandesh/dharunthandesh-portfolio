"use client";

import React from "react";
import Link from "next/link";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080A0F] px-6 text-center">
      <p className="font-mono text-[11px] tracking-[0.24em] text-[#91B8FF] uppercase">
        RUNTIME EXCEPTION
      </p>
      <h1 className="mt-4 font-display text-[36px] font-bold text-[#F1F3F7]">
        Something interrupted the view.
      </h1>
      <div className="mt-7 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-[#4169E1] px-6 py-2.5 text-[13px] font-medium text-[#F1F3F7]"
        >
          Try Again
        </button>
        <Link
          href="/recruiter"
          className="rounded-full border border-white/15 px-6 py-2.5 text-[13px] font-medium text-[#F1F3F7]"
        >
          Open Recruiter Mode
        </Link>
      </div>
    </main>
  );
}
