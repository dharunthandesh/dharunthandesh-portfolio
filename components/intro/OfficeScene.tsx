"use client";

import React, { useEffect, useRef } from "react";
import { ASSET_MANIFEST } from "@/lib/assets";

interface OfficeSceneProps {
  /** Ref assigned to the camera container for GSAP dolly/zoom transforms */
  cameraRef: React.RefObject<HTMLDivElement | null>;
  /** Ref assigned to the third-person recruiter silhouette group */
  recruiterRef: React.RefObject<HTMLDivElement | null>;
  /** Ref assigned to the workstation monitor glow anchor */
  monitorGlowRef: React.RefObject<HTMLDivElement | null>;
  /** Ref assigned to the office scene blur veil */
  blurLayerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Layered architectural corporate office arrival sequence (Scene 1 -> Scene 2).
 * Automatically upgrades to <video> when `officeArrivalWebm` is toggled available
 * in `lib/assets.ts`.
 */
export function OfficeScene({
  cameraRef,
  recruiterRef,
  monitorGlowRef,
  blurLayerRef,
}: OfficeSceneProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasVideo = ASSET_MANIFEST.officeArrivalWebm.available;

  useEffect(() => {
    if (hasVideo && videoRef.current) {
      videoRef.current.play().catch(() => {
        /* fallback gracefully if autoplay is blocked */
      });
    }
  }, [hasVideo]);

  return (
    <div
      ref={blurLayerRef}
      className="absolute inset-0 overflow-hidden bg-[#05070B]"
      aria-hidden="true"
    >
      <div
        ref={cameraRef}
        className="relative h-full w-full origin-[50%_46%] will-change-transform"
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover opacity-90"
            muted
            playsInline
            preload="metadata"
            poster={
              ASSET_MANIFEST.officePoster.available
                ? ASSET_MANIFEST.officePoster.path
                : undefined
            }
          >
            <source src={ASSET_MANIFEST.officeArrivalWebm.path} type="video/webm" />
            {ASSET_MANIFEST.officeArrivalMp4.available && (
              <source src={ASSET_MANIFEST.officeArrivalMp4.path} type="video/mp4" />
            )}
          </video>
        ) : (
          <>
            {/* Ambient ceiling-to-floor architectural lighting */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(28, 49, 92, 0.42) 0%, rgba(12, 18, 30, 0.72) 48%, #04060A 100%)",
              }}
            />

            {/* Distant panoramic glass facade with cool twilight skyline */}
            <div className="absolute inset-x-[10%] top-[10%] bottom-[38%] overflow-hidden border border-[#91B8FF]/10 bg-gradient-to-b from-[#091224] via-[#0B162B] to-[#060A12]">
              {/* Vertical curtain-wall mullions */}
              <div className="absolute inset-0 grid grid-cols-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="border-r border-[#04060A]/90 last:border-r-0"
                  />
                ))}
              </div>
              {/* Subtle city bokeh lights through rain-tinted glass */}
              <div className="absolute inset-x-0 bottom-0 h-[55%] opacity-55">
                <div className="absolute bottom-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#91B8FF]/55 blur-[1px]" />
                <div className="absolute bottom-[26%] left-[16%] h-1 w-1 rounded-full bg-[#F1F3F7]/40 blur-[1px]" />
                <div className="absolute bottom-[14%] left-[29%] h-2 w-2 rounded-full bg-[#4169E1]/50 blur-[2px]" />
                <div className="absolute bottom-[32%] left-[44%] h-1.5 w-1.5 rounded-full bg-[#91B8FF]/45 blur-[1px]" />
                <div className="absolute bottom-[22%] left-[63%] h-2 w-2 rounded-full bg-[#91B8FF]/35 blur-[2px]" />
                <div className="absolute bottom-[16%] left-[74%] h-1.5 w-1.5 rounded-full bg-[#F1F3F7]/30 blur-[1px]" />
                <div className="absolute bottom-[28%] left-[86%] h-1.5 w-1.5 rounded-full bg-[#4169E1]/45 blur-[2px]" />
              </div>
              {/* Subtle horizontal skyline horizon haze */}
              <div
                className="absolute inset-x-0 bottom-0 h-[40%]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(65,105,225,0.16), rgba(8,10,15,0))",
                }}
              />
            </div>

            {/* Volumetric light shafts angled from glass wall across floor */}
            <div
              className="pointer-events-none absolute -top-[10%] left-[18%] h-[115%] w-[26%] -skew-x-[18deg] opacity-[0.14]"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(145,184,255,0.65), rgba(65,105,225,0.12) 60%, transparent 92%)",
              }}
            />
            <div
              className="pointer-events-none absolute -top-[10%] right-[16%] h-[115%] w-[22%] skew-x-[16deg] opacity-[0.11]"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(145,184,255,0.55), rgba(65,105,225,0.08) 58%, transparent 90%)",
              }}
            />

            {/* Ceiling acoustic baffles & recessed linear cool fixtures */}
            <div className="absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b from-[#030407] via-[#070B13] to-transparent">
              <div className="mx-auto mt-[3.5%] h-[2px] w-[26%] bg-gradient-to-r from-transparent via-[#91B8FF]/35 to-transparent blur-[1px]" />
              <div className="mx-auto mt-[3%] h-[1.5px] w-[38%] bg-gradient-to-r from-transparent via-[#91B8FF]/22 to-transparent blur-[1px]" />
            </div>

            {/* Perspective side walls */}
            <div
              className="absolute inset-y-0 left-0 w-[14%]"
              style={{
                background:
                  "linear-gradient(to right, #030407 0%, #090E18 70%, rgba(15,24,42,0.15) 100%)",
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-[14%]"
              style={{
                background:
                  "linear-gradient(to left, #030407 0%, #090E18 70%, rgba(15,24,42,0.15) 100%)",
              }}
            />

            {/* Polished dark slate floor with perspective grid & monitor reflection */}
            <div
              className="absolute inset-x-0 bottom-0 h-[40%]"
              style={{
                background:
                  "linear-gradient(to bottom, #070B12 0%, #05070B 48%, #020305 100%)",
                perspective: "520px",
              }}
            >
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(145,184,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,184,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "90px 44px",
                  transform: "rotateX(62deg) scale(1.6)",
                  transformOrigin: "50% 0%",
                }}
              />
              {/* Soft floor reflection of monitor glow */}
              <div
                className="absolute top-0 left-1/2 h-[65%] w-[34%] -translate-x-1/2 opacity-35 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at top, rgba(65,105,225,0.45), transparent 72%)",
                }}
              />
            </div>

            {/* Executive workstation desk & illuminated ultrawide monitor */}
            <div className="absolute top-[37%] left-1/2 w-[clamp(220px,30vw,420px)] -translate-x-1/2">
              {/* Monitor ambient halo */}
              <div
                ref={monitorGlowRef}
                className="absolute -inset-x-16 -top-12 bottom-6 rounded-full opacity-55 blur-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse, rgba(65,105,225,0.52) 0%, rgba(145,184,255,0.12) 45%, transparent 72%)",
                }}
              />
              {/* Monitor bezel */}
              <div className="relative mx-auto aspect-[16/9] w-[72%] rounded-[4px] border border-[#91B8FF]/28 bg-[#0A1120] p-[3px] shadow-[0_0_55px_rgba(65,105,225,0.35)]">
                <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-gradient-to-br from-[#0F244D] via-[#0B162E] to-[#070B14]">
                  {/* Faint preview of Windows 11 desktop bloom */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_58%,rgba(65,105,225,0.55),transparent_62%)]" />
                  <div className="absolute inset-[14%] rounded-[2px] border border-[#91B8FF]/20 bg-[#0F131B]/80" />
                  <div className="absolute inset-x-0 bottom-0 h-[10%] bg-[#090C12]/90" />
                </div>
              </div>
              {/* Monitor stand neck */}
              <div className="mx-auto h-5 w-3 bg-gradient-to-b from-[#1E2534] to-[#0D1119]" />
              {/* Desk surface plane */}
              <div className="relative h-4 w-full rounded-t-[2px] border-t border-[#91B8FF]/20 bg-gradient-to-b from-[#151B28] to-[#090C13] shadow-[0_18px_36px_rgba(0,0,0,0.85)]" />
              {/* Desk legs & shadow */}
              <div className="flex justify-between px-4">
                <div className="h-24 w-2 bg-gradient-to-b from-[#0E131D] to-[#05070B]" />
                <div className="h-24 w-2 bg-gradient-to-b from-[#0E131D] to-[#05070B]" />
              </div>
            </div>

            {/* Subtle desk chair behind desk / foreground edge */}
            <div className="absolute top-[51%] left-1/2 h-24 w-[clamp(62px,7vw,92px)] -translate-x-1/2 opacity-90">
              <div className="mx-auto h-16 w-[84%] rounded-t-2xl border-t border-[#91B8FF]/12 bg-gradient-to-b from-[#141A26] to-[#080B11]" />
              <div className="mx-auto h-8 w-2 bg-[#0B0F17]" />
            </div>

            {/* Third-person recruiter silhouette walking smoothly toward workstation */}
            <div
              ref={recruiterRef}
              className="pointer-events-none absolute bottom-[4%] left-1/2 h-[clamp(240px,42vh,460px)] w-[clamp(110px,15vw,210px)] -translate-x-1/2 will-change-transform"
              style={{
                filter: "drop-shadow(0 0 28px rgba(8,10,15,0.95))",
              }}
            >
              <svg
                viewBox="0 0 220 440"
                className="h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="suitGrad" x1="110" y1="75" x2="110" y2="435" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#141C2B" />
                    <stop offset="42%" stopColor="#090D15" />
                    <stop offset="100%" stopColor="#040508" />
                  </linearGradient>
                  <linearGradient id="rimLeft" x1="26" y1="90" x2="72" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#91B8FF" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="rimRight" x1="194" y1="90" x2="148" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#91B8FF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Head silhouette */}
                <ellipse cx="110" cy="54" rx="26" ry="30" fill="#0B101A" />
                <path
                  d="M86 46C86 30 96 22 110 22C124 22 134 30 134 46"
                  stroke="#91B8FF"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />
                {/* Neck */}
                <rect x="97" y="76" width="26" height="22" rx="8" fill="#080B12" />
                {/* Tailored coat shoulders & torso */}
                <path
                  d="M36 130C40 104 66 92 94 90H126C154 92 180 104 184 130L196 268C197 279 189 286 178 286H164L154 205V418C154 428 145 434 136 434H118V300H102V434H84C75 434 66 428 66 418V205L56 286H42C31 286 23 279 24 268L36 130Z"
                  fill="url(#suitGrad)"
                />
                {/* Cool blue rim light along shoulders */}
                <path
                  d="M36 130C40 104 66 92 94 90"
                  stroke="url(#rimLeft)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M184 130C180 104 154 92 126 90"
                  stroke="url(#rimRight)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Subtle center seam */}
                <line x1="110" y1="100" x2="110" y2="275" stroke="#1E293D" strokeOpacity="0.45" strokeWidth="1" />
              </svg>
            </div>
          </>
        )}

        {/* Cinematic dark vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 78% at 50% 48%, transparent 36%, rgba(4,6,10,0.88) 100%)",
          }}
        />
      </div>

      {/* Subtle cinematic letterbox bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[5.5vh] bg-[#04060A]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[5.5vh] bg-[#04060A]" />
    </div>
  );
}
