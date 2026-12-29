import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080A0F] px-6 text-center">
      <p className="font-mono text-[11px] tracking-[0.26em] text-[#91B8FF] uppercase">
        DIRECTORY ERROR / 404
      </p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] font-bold tracking-[-0.04em] text-[#F1F3F7]">
        File not found<span className="text-[#4169E1]">.</span>
      </h1>
      <p className="mt-4 max-w-md text-[15px] text-[#9BA5B7]">
        The requested candidate record or case study does not exist in this directory.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#4169E1] px-6 text-[13.5px] font-medium text-[#F1F3F7] transition hover:bg-[#5278EB]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Home</span>
      </Link>
    </main>
  );
}
