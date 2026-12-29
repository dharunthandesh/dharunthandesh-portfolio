"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperience } from "./ExperienceContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronizes Lenis smooth scrolling cleanly with GSAP ScrollTrigger.
 * Disabled on Recruiter Mode and when reduced-motion is preferred.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isIntroActive, isCommandOpen, isTerminalOpen } = useExperience();
  const disabledRoute = pathname?.startsWith("/recruiter") ?? false;

  useEffect(() => {
    if (disabledRoute || isIntroActive || isCommandOpen || isTerminalOpen) {
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [disabledRoute, isIntroActive, isCommandOpen, isTerminalOpen]);

  return <>{children}</>;
}
