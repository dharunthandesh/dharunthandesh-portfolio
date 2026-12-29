"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IntroSequence, INTRO_SESSION_KEY } from "@/components/intro/IntroSequence";

interface ExperienceContextValue {
  isIntroActive: boolean;
  hasSeenIntro: boolean;
  replayIntro: () => void;
  isCommandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  isTerminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isRecruiterRoute = pathname?.startsWith("/recruiter") ?? false;
  const isHomeRoute = pathname === "/";

  const [isIntroActive, setIsIntroActive] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [isForceReplay, setIsForceReplay] = useState(false);
  const [hasSeenIntro, setHasSeenIntro] = useState(true);
  const [isCommandOpen, setCommandOpen] = useState(false);
  const [isTerminalOpen, setTerminalOpen] = useState(false);

  // Trigger cinematic intro once per browser session on the homepage only
  useEffect(() => {
    if (!isHomeRoute || isRecruiterRoute) {
      setIsIntroActive(false);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setHasSeenIntro(true);
      setIsIntroActive(false);
      return;
    }

    try {
      const seen = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      if (!seen) {
        setHasSeenIntro(false);
        setIsForceReplay(false);
        setIsIntroActive(true);
      } else {
        setHasSeenIntro(true);
      }
    } catch {
      setHasSeenIntro(true);
    }
  }, [isHomeRoute, isRecruiterRoute]);

  // Global keyboard shortcut: Ctrl/Cmd + K for Command Palette
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "`" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Lock body scroll while intro overlay or modal is open
  useEffect(() => {
    const lock = isIntroActive || isCommandOpen || isTerminalOpen;
    if (lock) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isIntroActive, isCommandOpen, isTerminalOpen]);

  const handleIntroComplete = useCallback(() => {
    setIsIntroActive(false);
    setHasSeenIntro(true);
    setIsForceReplay(false);
  }, []);

  const replayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      /* ignore */
    }
    setIsForceReplay(true);
    setIntroKey((k) => k + 1);
    setIsIntroActive(true);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        isIntroActive,
        hasSeenIntro,
        replayIntro,
        isCommandOpen,
        setCommandOpen,
        isTerminalOpen,
        setTerminalOpen,
      }}
    >
      {children}
      {isIntroActive && (
        <IntroSequence
          key={introKey}
          forcePlay={isForceReplay}
          onComplete={handleIntroComplete}
        />
      )}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
