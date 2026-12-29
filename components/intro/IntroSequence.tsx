"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";
import { OfficeScene } from "./OfficeScene";
import { FileExplorer } from "./FileExplorer";
import { AnimatedCursor } from "./AnimatedCursor";
import { ScreenPortal, INIT_LINES } from "./ScreenPortal";
import { soundEngine } from "@/lib/audio";
import { cn } from "@/lib/utils";

export type IntroSceneId =
  | "idle"
  | "scene1_arrival"
  | "scene2_workstation"
  | "scene3_discovery"
  | "scene4_portal"
  | "complete";

const SCENE_LABELS: Array<{ id: IntroSceneId; label: string }> = [
  { id: "scene1_arrival", label: "01 ARRIVAL" },
  { id: "scene2_workstation", label: "02 WORKSTATION" },
  { id: "scene3_discovery", label: "03 DISCOVERY" },
  { id: "scene4_portal", label: "04 PORTAL" },
];

export const INTRO_SESSION_KEY = "the-candidate-intro-seen-v1";

interface IntroSequenceProps {
  forcePlay?: boolean;
  onComplete: () => void;
}

/**
 * Orchestrates the ~8-second hybrid cinematic opening sequence:
 * Scene 1 (0-2s): Corporate office arrival
 * Scene 2 (2-4s): Workstation approach & File Explorer reveal
 * Scene 3 (4-6s): Candidate discovery, Royal Blue highlight & double-click
 * Scene 4 (6-8s): Screen zoom, initialization cadence & seamless dissolve
 */
export function IntroSequence({ forcePlay = false, onComplete }: IntroSequenceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const recruiterRef = useRef<HTMLDivElement | null>(null);
  const monitorGlowRef = useRef<HTMLDivElement | null>(null);
  const blurLayerRef = useRef<HTMLDivElement | null>(null);
  const desktopLayerRef = useRef<HTMLDivElement | null>(null);
  const explorerWrapRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const folderRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const [scene, setScene] = useState<IntroSceneId>("scene1_arrival");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusDim, setFocusDim] = useState(false);
  const [opening, setOpening] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [portalOpen, setPortalOpen] = useState(false);
  const [dissolveOut, setDissolveOut] = useState(false);
  const [visibleLineCount, setVisibleLineCount] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [fadingOverlay, setFadingOverlay] = useState(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      /* storage unavailable */
    }
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    soundEngine.stopAmbience();
    setFadingOverlay(true);
    setScene("complete");
    window.setTimeout(() => {
      onComplete();
    }, 520);
  }, [onComplete]);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  // Keyboard Escape skip support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishIntro]);

  useEffect(() => {
    // Respect prefers-reduced-motion unless user explicitly replays
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && !forcePlay) {
      finishIntro();
      return;
    }

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          finishIntro();
        },
      });
      timelineRef.current = tl;

      const moveCursorToRow = (id: string, duration: number, pos?: number | string) => {
        tl.add(() => {
          const row = rowRefs.current[id];
          if (!row || !cursorRef.current) return;
          const rect = row.getBoundingClientRect();
          const targetX = rect.left + Math.min(rect.width * 0.42, 220);
          const targetY = rect.top + rect.height * 0.54;
          gsap.to(cursorRef.current, {
            x: targetX,
            y: targetY,
            duration,
            ease: "power2.out",
          });
        }, pos);
      };

      if (isMobile) {
        // Lightweight mobile sequence (~4.8s): smooth fade to File Explorer -> discovery -> portal
        setScene("scene2_workstation");
        if (desktopLayerRef.current) {
          gsap.set(desktopLayerRef.current, { opacity: 1, scale: 0.96 });
          tl.to(desktopLayerRef.current, { scale: 1, duration: 0.6, ease: "power3.out" }, 0);
        }
        if (explorerWrapRef.current) {
          gsap.set(explorerWrapRef.current, { opacity: 0, y: 18, scale: 0.96 });
          tl.to(explorerWrapRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, 0.2);
        }

        tl.add(() => {
          setScene("scene3_discovery");
          setHoveredId("cand-001");
        }, 0.95);
        tl.add(() => setHoveredId("cand-002"), 1.25);
        tl.add(() => setHoveredId("cand-003"), 1.55);
        tl.add(() => {
          setHoveredId("dharun");
          setSelectedId("dharun");
          setFocusDim(true);
        }, 1.9);
        tl.add(() => {
          soundEngine.playClick(true);
          setOpening(true);
        }, 2.45);
        tl.add(() => {
          setScene("scene4_portal");
          setPortalOpen(true);
          soundEngine.playPortalSwell();
        }, 2.8);

        if (explorerWrapRef.current) {
          tl.to(explorerWrapRef.current, { scale: 1.55, opacity: 0, duration: 0.55, ease: "power3.in" }, 2.75);
        }

        INIT_LINES.forEach((_, idx) => {
          tl.add(() => setVisibleLineCount(idx + 1), 3.05 + idx * 0.26);
        });
        tl.add(() => setDissolveOut(true), 4.6);
        tl.to({}, { duration: 0.35 });
        return;
      }

      // Initial states for full desktop sequence (~8.2s)
      if (cameraRef.current) gsap.set(cameraRef.current, { scale: 1, y: 10, opacity: 0 });
      if (recruiterRef.current) gsap.set(recruiterRef.current, { scale: 1.18, y: 38, opacity: 0 });
      if (desktopLayerRef.current) gsap.set(desktopLayerRef.current, { opacity: 0, scale: 0.88 });
      if (explorerWrapRef.current) gsap.set(explorerWrapRef.current, { opacity: 0, scale: 0.88, y: 20 });
      if (cursorRef.current) {
        gsap.set(cursorRef.current, {
          x: window.innerWidth * 0.56,
          y: window.innerHeight * 0.44,
          opacity: 0,
        });
      }

      // SCENE 1 — THE ARRIVAL (0.0s – 2.1s)
      tl.add(() => setScene("scene1_arrival"), 0);
      if (cameraRef.current) {
        tl.to(cameraRef.current, { opacity: 1, duration: 0.9, ease: "power2.out" }, 0.08);
        tl.to(cameraRef.current, { scale: 1.24, y: -12, duration: 2.0, ease: "power1.inOut" }, 0.1);
      }
      if (recruiterRef.current) {
        tl.to(recruiterRef.current, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0.22);
        // Subtle walking cadence
        tl.to(recruiterRef.current, { scale: 0.86, y: -8, duration: 1.85, ease: "power1.inOut" }, 0.22);
        tl.add(() => soundEngine.playFootstep(), 0.48);
        tl.add(() => soundEngine.playFootstep(), 0.98);
        tl.add(() => soundEngine.playFootstep(), 1.48);
      }

      // SCENE 2 — THE WORKSTATION (2.1s – 4.0s)
      tl.add(() => setScene("scene2_workstation"), 2.05);
      if (cameraRef.current) {
        tl.to(cameraRef.current, { scale: 2.45, y: 28, duration: 1.35, ease: "power3.inOut" }, 2.05);
      }
      if (recruiterRef.current) {
        // Recruiter sits slightly off-center as camera glides over shoulder
        tl.to(recruiterRef.current, { x: -115, y: 78, scale: 1.15, opacity: 0.35, duration: 1.1, ease: "power2.inOut" }, 2.05);
      }
      if (monitorGlowRef.current) {
        tl.to(monitorGlowRef.current, { opacity: 0.95, scale: 1.35, duration: 0.9 }, 2.15);
      }
      if (desktopLayerRef.current) {
        tl.to(desktopLayerRef.current, { opacity: 1, scale: 1, duration: 0.82, ease: "power3.out" }, 2.65);
      }
      if (explorerWrapRef.current) {
        tl.to(explorerWrapRef.current, { opacity: 1, scale: 1, y: 0, duration: 0.62, ease: "power3.out" }, 3.12);
      }

      // SCENE 3 — THE DISCOVERY (4.0s – 6.1s)
      tl.add(() => setScene("scene3_discovery"), 4.0);
      if (cursorRef.current) {
        tl.to(cursorRef.current, { opacity: 1, duration: 0.2 }, 4.02);
      }
      moveCursorToRow("cand-001", 0.34, 4.05);
      tl.add(() => setHoveredId("cand-001"), 4.35);

      moveCursorToRow("cand-002", 0.26, 4.46);
      tl.add(() => setHoveredId("cand-002"), 4.68);

      moveCursorToRow("cand-003", 0.26, 4.78);
      tl.add(() => setHoveredId("cand-003"), 5.0);

      // Pause on DHARUN THANDESH with Royal Blue highlight
      moveCursorToRow("dharun", 0.34, 5.1);
      tl.add(() => {
        setHoveredId("dharun");
        setSelectedId("dharun");
        setFocusDim(true);
      }, 5.42);

      // Double click animation
      tl.add(() => {
        setRippleKey((k) => k + 1);
        soundEngine.playClick(true);
      }, 5.76);
      tl.add(() => {
        setRippleKey((k) => k + 1);
        setOpening(true);
      }, 5.9);

      // SCENE 4 — BEYOND THE RÉSUMÉ (6.1s – 8.3s)
      tl.add(() => {
        setScene("scene4_portal");
        setPortalOpen(true);
        soundEngine.playPortalSwell();
      }, 6.12);
      if (cursorRef.current) {
        tl.to(cursorRef.current, { opacity: 0, duration: 0.18 }, 6.08);
      }
      if (explorerWrapRef.current) {
        tl.to(
          explorerWrapRef.current,
          { scale: 1.9, opacity: 0, duration: 0.68, ease: "power3.in" },
          6.08
        );
      }

      INIT_LINES.forEach((_, idx) => {
        tl.add(() => setVisibleLineCount(idx + 1), 6.32 + idx * 0.28);
      });

      tl.add(() => setDissolveOut(true), 7.88);
      tl.to({}, { duration: 0.42 });
    }, rootRef);

    return () => {
      ctx.revert();
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
      soundEngine.stopAmbience();
    };
  }, [finishIntro, forcePlay]);

  const currentSceneIdx = SCENE_LABELS.findIndex((s) => s.id === scene);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="THE CANDIDATE cinematic opening sequence"
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden bg-[#05070B] transition-opacity duration-500 ease-out",
        fadingOverlay && "pointer-events-none opacity-0"
      )}
    >
      {/* Scene 1 & 2 Physical Office Environment */}
      <OfficeScene
        cameraRef={cameraRef}
        recruiterRef={recruiterRef}
        monitorGlowRef={monitorGlowRef}
        blurLayerRef={blurLayerRef}
      />

      {/* Scene 2 & 3 Windows 11 Inspired Digital Desktop Overlay */}
      <div
        ref={desktopLayerRef}
        className="absolute inset-0 z-[30] flex flex-col items-center justify-center overflow-hidden opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 66% 58% at 50% 56%, rgba(42, 78, 168, 0.38) 0%, rgba(12, 21, 42, 0.96) 52%, #070A11 100%)",
        }}
      >
        {/* Subtle Windows 11 Bloom Petal Curves */}
        <div
          className="pointer-events-none absolute left-1/2 top-[52%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "conic-gradient(from 20deg, rgba(65,105,225,0.55), rgba(145,184,255,0.18), rgba(16,29,62,0.2), rgba(65,105,225,0.55))",
          }}
        />

        {/* File Explorer Window */}
        <div ref={explorerWrapRef} className="relative z-10 w-full max-w-[912px] px-3 sm:px-4 will-change-transform flex justify-center">
          <FileExplorer
            hoveredId={hoveredId}
            selectedId={selectedId}
            focusDim={focusDim}
            opening={opening}
            rowRefs={rowRefs}
            folderRef={folderRef}
          />
        </div>

        {/* Minimal Windows 11 dark taskbar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-10 items-center justify-center border-t border-white/[0.06] bg-[#0B0E14]/82 backdrop-blur-md"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 opacity-70">
            <span className="h-3.5 w-3.5 rounded-[2px] bg-gradient-to-br from-[#91B8FF] to-[#4169E1]" />
            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#2D3546]" />
            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#4169E1]/80 ring-1 ring-[#91B8FF]/40" />
            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#2D3546]" />
          </div>
          <span className="absolute right-4 hidden font-mono text-[10px] text-[#8E97A8] sm:block">
            19:16 IST
          </span>
        </div>
      </div>

      {/* Animated Mouse Cursor */}
      <AnimatedCursor cursorRef={cursorRef} rippleKey={rippleKey} />

      {/* Scene 4 — Portal Mask & Initialization Text */}
      <ScreenPortal
        visibleLineCount={visibleLineCount}
        portalOpen={portalOpen}
        dissolveOut={dissolveOut}
      />

      {/* Discreet Top Controls (Always Immediately Available) */}
      <div className="fixed inset-x-0 top-0 z-[120] flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.22em] text-[#91B8FF]/85 uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4169E1]" />
          <span>THE CANDIDATE</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            className="flex h-8 items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0B0F17]/75 px-3 font-mono text-[10.5px] tracking-[0.12em] text-[#C8D1E2] uppercase backdrop-blur-md transition hover:border-[#91B8FF]/45 hover:text-[#F1F3F7]"
            aria-label={soundOn ? "Mute audio" : "Enable subtle sound design"}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#91B8FF]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#8E97A8]" />
            )}
            <span className="hidden sm:inline">{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>

          <button
            type="button"
            onClick={finishIntro}
            className="flex h-8 items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#0B0F17]/80 px-3.5 font-mono text-[10.5px] tracking-[0.14em] text-[#F1F3F7] uppercase backdrop-blur-md transition hover:border-[#4169E1] hover:bg-[#4169E1]/20"
          >
            <span>Skip Intro</span>
            <span className="hidden text-[9px] text-[#8E97A8] sm:inline">ESC</span>
          </button>
        </div>
      </div>

      {/* Discreet Bottom Scene Progress Bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[110] hidden items-center justify-center gap-6 px-6 md:flex">
        {SCENE_LABELS.map((item, idx) => {
          const active = idx === currentSceneIdx;
          const past = currentSceneIdx > idx;
          return (
            <div key={item.id} className="flex items-center gap-2">
              <span
                className={cn(
                  "h-[2px] w-8 transition-all duration-500",
                  active
                    ? "bg-[#4169E1] shadow-[0_0_8px_#4169E1]"
                    : past
                    ? "bg-[#91B8FF]/60"
                    : "bg-white/15"
                )}
              />
              <span
                className={cn(
                  "font-mono text-[9.5px] tracking-[0.18em] transition-colors duration-300",
                  active
                    ? "text-[#F1F3F7]"
                    : past
                    ? "text-[#91B8FF]/70"
                    : "text-[#6B7487]"
                )}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
