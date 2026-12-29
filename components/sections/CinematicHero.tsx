"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ASSET_MANIFEST } from "@/lib/assets";
import { useExperience } from "@/components/layout/ExperienceContext";

export function CinematicHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { isIntroActive } = useExperience();

  useEffect(() => {
    if (isIntroActive) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".hero-portrait-frame", {
        scale: 1.04,
        opacity: 0,
        duration: 1.15,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isIntroActive]);

  return (
        <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-x-clip overflow-y-hidden bg-[#080A0F] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Restrained studio key light & royal-blue atmospheric rim */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] h-[640px] w-[640px] rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(65,105,225,0.8) 0%, rgba(145,184,255,0.2) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080A0F] to-transparent"
        aria-hidden="true"
      />

      {/* Subtle vertical architectural hairline grid */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1400px] opacity-[0.045]"
        aria-hidden="true"
      >
        <div className="grid h-full grid-cols-4 border-x border-white">
          <div className="border-r border-white" />
          <div className="border-r border-white" />
          <div className="border-r border-white" />
          <div />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.22fr_0.78fr] lg:gap-8 lg:px-12">
        {/* Left editorial title stack */}
        <div className="order-2 lg:order-1">
          <div className="hero-reveal mb-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4169E1] shadow-[0_0_8px_#4169E1]" />
              {PROFILE.experienceTitle}
            </span>
            <span className="text-white/20">/</span>
            <span className="flex items-center gap-1.5 text-[#9BA5B7]">
              <MapPin className="h-3 w-3 text-[#91B8FF]" />
              {PROFILE.locationShort}
            </span>
          </div>

          {/* Movie-title headline */}
          <h1 className="hero-reveal font-display text-[clamp(2.55rem,10.2vw,8.4rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[#F1F3F7] break-words">
            <span className="block">{PROFILE.firstName}</span>
            <span className="block text-[#F1F3F7]">
              THANDESH<span className="text-[#4169E1]">.</span>
            </span>
          </h1>

          {/* Role & statement */}
          <div className="hero-reveal mt-8 max-w-xl space-y-3 border-l border-[#4169E1]/55 pl-5 sm:mt-10 sm:pl-6">
            <p className="font-display text-[clamp(1.2rem,2.3vw,1.65rem)] font-medium tracking-[-0.015em] text-[#E6ECF6]">
              {PROFILE.roleLine}
            </p>
            <p className="text-[15px] leading-[1.68] text-[#98A2B3] sm:text-[16px]">
              {PROFILE.statement}
            </p>
          </div>

          {/* CTAs */}
          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
            <a
              href="#work"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#4169E1] px-5 text-[13px] font-medium text-[#F1F3F7] shadow-[0_12px_32px_rgba(65,105,225,0.3)] transition hover:bg-[#5278EB] sm:h-12 sm:gap-2.5 sm:px-7 sm:text-[13.5px]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <Link
              href="/recruiter"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.02] px-5 text-[13px] font-medium text-[#F1F3F7] transition hover:border-[#91B8FF]/55 hover:bg-[#141923]/80 sm:h-12 sm:px-7 sm:text-[13.5px]"
            >
              <span>View Résumé</span>
              <ArrowUpRight className="h-4 w-4 text-[#91B8FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Discreet verified metadata strip */}
          <div className="hero-reveal mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
            {PROFILE.highlights.map((item) => (
              <div key={item.label}>
                <p className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#F1F3F7]">
                  {item.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-[#7E889B] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right cinematic monochrome portrait with subtle royal-blue rim lighting */}
        <div className="hero-portrait-frame order-1 flex flex-col items-center lg:order-2 lg:items-end">
          <div className="relative aspect-[4/5] w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px]">
            {/* Ambient royal-blue rim glow behind shoulders */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 68% 36%, rgba(65,105,225,0.48) 0%, rgba(145,184,255,0.14) 38%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* Architectural corner frame ticks */}
            <div className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l border-t border-[#91B8FF]/45" />
            <div className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 border-r border-t border-[#91B8FF]/45" />
            <div className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b border-l border-[#91B8FF]/45" />
            <div className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b border-r border-[#91B8FF]/45" />

            <div className="relative h-full w-full overflow-hidden border border-white/[0.09] bg-[#0B0F17]">
              <Image
                src={ASSET_MANIFEST.portraitPrimary.path}
                alt="Portrait of Dharun Thandesh"
                fill
                priority
                sizes="(max-width: 768px) 340px, (max-width: 1200px) 390px, 440px"
                className="portrait-vignette object-cover object-top grayscale contrast-[1.18] brightness-[0.86]"
              />
              {/* Subtle cool blue rim-light wash */}
              <div
                className="pointer-events-none absolute inset-0 mix-blend-screen opacity-55"
                style={{
                  background:
                    "radial-gradient(circle at 88% 28%, rgba(65,105,225,0.62) 0%, rgba(145,184,255,0.14) 34%, transparent 62%)",
                }}
              />
              {/* Dark studio fade around edges & bottom */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,10,15,0.22) 0%, rgba(8,10,15,0) 32%, rgba(8,10,15,0.68) 78%, rgba(8,10,15,0.96) 100%)",
                }}
              />
              {/* Bottom archival frame label */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3.5 font-mono text-[9.5px] tracking-[0.2em] text-[#9BA5B7]/85 uppercase">
                <span>FILE / DT-01</span>
                <span className="text-[#91B8FF]">13.08° N · 80.27° E</span>
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-[440px] text-center font-mono text-[10px] tracking-[0.14em] text-[#788296] lg:text-right">
            {PROFILE.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
