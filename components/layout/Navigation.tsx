"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, RotateCcw, Terminal, X } from "lucide-react";
import { useExperience } from "./ExperienceContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/#journey", label: "Journey" },
  { href: "/#contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const isRecruiter = pathname?.startsWith("/recruiter") ?? false;
  const { replayIntro, setCommandOpen, setTerminalOpen } = useExperience();

  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen || isRecruiter
          ? "border-b border-white/[0.08] bg-[#080A0F]/86 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {/* Top scroll progress hairline */}
      <div
        className="h-[1.5px] bg-gradient-to-r from-[#4169E1] via-[#91B8FF] to-[#4169E1] transition-[width] duration-100"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <nav
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        {/* DT. monogram */}
        <Link
          href="/"
          className="font-display text-[19px] font-bold tracking-[-0.04em] text-[#F1F3F7] transition hover:text-[#91B8FF]"
          aria-label="Dharun Thandesh Home"
        >
          DT<span className="text-[#4169E1]">.</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[#A4AEBF] transition hover:text-[#F1F3F7]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {!isRecruiter && (
            <button
              type="button"
              onClick={replayIntro}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-white/[0.1] px-2.5 font-mono text-[10.5px] tracking-[0.06em] text-[#9BA5B7] transition hover:border-[#91B8FF]/35 hover:text-[#F1F3F7] lg:flex"
              title="Replay Intro Sequence"
              aria-label="Replay cinematic intro"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Intro</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] text-[#9BA5B7] transition hover:border-[#91B8FF]/40 hover:text-[#F1F3F7] sm:flex"
            title="Open Developer Terminal (Ctrl+`)"
            aria-label="Open Developer Terminal"
          >
            <Terminal className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex h-8 items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#141923]/65 px-2.5 font-mono text-[10.5px] text-[#B8C2D4] transition hover:border-[#91B8FF]/40 hover:text-[#F1F3F7]"
            aria-label="Open Command Palette"
          >
            <Command className="h-3 w-3 text-[#91B8FF]" />
            <span className="hidden sm:inline">K</span>
          </button>

          <Link
            href={isRecruiter ? "/" : "/recruiter"}
            className={cn(
              "flex h-8 shrink-0 items-center rounded-full border px-2.5 text-[11px] font-medium whitespace-nowrap transition sm:px-3.5 sm:text-[12px]",
              isRecruiter
                ? "border-[#4169E1]/70 bg-[#4169E1]/18 text-[#F1F3F7] hover:bg-[#4169E1]/30"
                : "border-white/[0.18] bg-[#F1F3F7]/[0.05] text-[#F1F3F7] hover:border-[#4169E1] hover:bg-[#4169E1]/18"
            )}
          >
            {isRecruiter ? (
              <>
                <span className="hidden sm:inline">Experience Mode</span>
                <span className="sm:hidden">Portfolio</span>
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Recruiter Mode</span>
                <span className="sm:hidden">Résumé</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] text-[#F1F3F7] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#080A0F]/98 px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/[0.05] pb-2.5 font-display text-[19px] font-medium text-[#F1F3F7]"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {!isRecruiter && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    replayIntro();
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3.5 py-1.5 font-mono text-[11px] text-[#C8D1E2]"
                >
                  <RotateCcw className="h-3 w-3" /> Replay Intro
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setTerminalOpen(true);
                }}
                className="flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3.5 py-1.5 font-mono text-[11px] text-[#C8D1E2]"
              >
                <Terminal className="h-3 w-3" /> Terminal
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
