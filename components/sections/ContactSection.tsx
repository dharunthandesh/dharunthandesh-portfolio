"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/components/layout/ExperienceContext";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { replayIntro, setTerminalOpen } = useExperience();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#080A0F] pt-24 pb-16 sm:pt-32"
    >
      {/* Subtle bottom atmospheric glow */}
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(65,105,225,0.85) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#91B8FF] uppercase">
          <span className="text-[#4169E1]">CHAPTER 05</span>
          <span className="h-[1px] w-8 bg-white/15" aria-hidden="true" />
          <span className="text-[#9BA5B7]">THE NEXT CHAPTER</span>
        </div>

        <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.15rem,6.5vw,5.4rem)] font-bold leading-[1.0] tracking-[-0.036em] text-[#F1F3F7] break-words">
          Let&apos;s build something that matters<span className="text-[#4169E1]">.</span>
        </h2>

        <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#9BA5B7]">
          {PROFILE.availability}. Reach out directly for engineering roles, research prototypes, or ambitious early-stage builds.
        </p>

        {/* Opportunity lanes */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.opportunityLanes.map((lane, idx) => (
            <div
              key={lane.title}
              className="border border-white/[0.09] bg-[#0C1018]/75 p-6"
            >
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#91B8FF]">
                0{idx + 1}
              </p>
              <h3 className="mt-3 font-display text-[20px] font-semibold text-[#F1F3F7]">
                {lane.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#9BA5B7]">
                {lane.description}
              </p>
            </div>
          ))}
        </div>

        {/* Direct contact & actions bar */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center justify-between border border-[#4169E1]/45 bg-[#4169E1]/10 px-5 py-4 text-left transition hover:bg-[#4169E1]/20"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#91B8FF]" />
              <span className="truncate font-mono text-[12px] text-[#F1F3F7]">
                {copied ? "Copied email!" : PROFILE.email}
              </span>
            </span>
            {copied ? (
              <Check className="h-4 w-4 shrink-0 text-[#91B8FF]" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-[#9BA5B7]" />
            )}
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-white/[0.1] bg-[#0C1018]/80 px-5 py-4 transition hover:border-[#91B8FF]/45"
          >
            <span className="flex items-center gap-3 text-[13.5px] font-medium text-[#F1F3F7]">
              <Linkedin className="h-4 w-4 text-[#91B8FF]" />
              LinkedIn
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#8E97A8]" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-white/[0.1] bg-[#0C1018]/80 px-5 py-4 transition hover:border-[#91B8FF]/45"
          >
            <span className="flex items-center gap-3 text-[13.5px] font-medium text-[#F1F3F7]">
              <Github className="h-4 w-4 text-[#91B8FF]" />
              GitHub
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#8E97A8]" />
          </a>

          <Link
            href="/recruiter"
            className="flex items-center justify-between border border-white/[0.1] bg-[#0C1018]/80 px-5 py-4 transition hover:border-[#91B8FF]/45"
          >
            <span className="flex items-center gap-3 text-[13.5px] font-medium text-[#F1F3F7]">
              <FileText className="h-4 w-4 text-[#91B8FF]" />
              Résumé / Recruiter Mode
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#8E97A8]" />
          </Link>
        </div>

        {/* Minimal footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 font-mono text-[11px] text-[#7E889B] sm:flex-row sm:items-center">
          <div>
            <span className="text-[#F1F3F7]">DHARUN THANDESH</span> · {PROFILE.locationShort} · {PROFILE.timezone}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex items-center gap-1.5 transition hover:text-[#F1F3F7]"
            >
              <RotateCcw className="h-3 w-3" /> Replay Intro
            </button>
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="inline-flex items-center gap-1.5 transition hover:text-[#F1F3F7]"
            >
              <Terminal className="h-3 w-3" /> Open Terminal
            </button>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
