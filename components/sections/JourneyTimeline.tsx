"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlertCircle } from "lucide-react";
import { JOURNEY_ENTRIES } from "@/data/journey";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

gsap.registerPlugin(ScrollTrigger);

export function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (railFillRef.current && sectionRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from(".timeline-item", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".timeline-list",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] bg-[#080A0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="CHAPTER 04"
          eyebrow="TIMELINE & MILESTONES"
          title="The journey so far."
          subtitle="Verified internships, hackathon wins, client deployments, and academic foundations. Entries pending documentation are flagged transparently."
        />

        <div className="timeline-list relative mt-16 pl-7 sm:pl-12">
          {/* Static background rail */}
          <div
            className="absolute bottom-2 left-2 top-2 w-[1.5px] bg-white/[0.1] sm:left-4"
            aria-hidden="true"
          />
          {/* Scroll-illuminated royal-blue rail */}
          <div
            ref={railFillRef}
            className="absolute bottom-2 left-2 top-2 w-[1.5px] origin-top bg-gradient-to-b from-[#4169E1] via-[#91B8FF] to-[#4169E1] sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {JOURNEY_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="timeline-item relative border border-white/[0.08] bg-[#0C1018]/75 p-4 transition hover:border-white/[0.16] sm:p-7"
              >
                {/* Node dot */}
                <span
                  className="absolute -left-[25px] top-8 h-2.5 w-2.5 rounded-full border border-[#91B8FF] bg-[#080A0F] shadow-[0_0_10px_rgba(65,105,225,0.65)] sm:-left-[37px]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                    <span className="text-[#91B8FF]">{entry.period}</span>
                    <span className="text-white/20">/</span>
                    <span className="text-[#8E97A8]">{entry.kind}</span>
                  </div>

                  {entry.needsVerification && (
                    <span className="inline-flex items-center gap-1.5 border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.12em] text-amber-200/90 uppercase">
                      <AlertCircle className="h-3 w-3" />
                      Verify Details
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#F1F3F7] break-words sm:text-[25px]">
                  {entry.title}
                </h3>
                <p className="mt-1 font-mono text-[11.5px] text-[#9BA5B7] break-words sm:text-[12px]">
                  {entry.organization}
                </p>
                <p className="mt-4 max-w-3xl text-[15px] leading-[1.7] text-[#B3BDCE]">
                  {entry.summary}
                </p>

                {entry.details.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-[13.5px] text-[#9BA5B7]">
                    {entry.details.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4169E1]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {entry.photo && (
                  <figure className="mt-5 overflow-hidden border border-white/[0.1] bg-[#080A0F]">
                    <div className="relative aspect-[16/9] max-h-[380px] w-full">
                      <Image
                        src={entry.photo}
                        alt={entry.photoAlt ?? entry.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 900px"
                        className="object-cover object-[50%_26%]"
                      />
                    </div>
                    {entry.photoCaption && (
                      <figcaption className="border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10.5px] text-[#9BA5B7]">
                        {entry.photoCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {entry.verificationNote && (
                  <p className="mt-3 font-mono text-[11px] text-amber-200/70">
                    Note: {entry.verificationNote}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
