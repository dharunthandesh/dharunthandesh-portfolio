import React from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Trophy } from "lucide-react";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.08] bg-[#080A0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="RECOGNITION"
          eyebrow="AWARDS & HONORS"
          title="Achievements."
          subtitle="National innovation wins, startup recognition, and competitive engineering milestones earned across 30+ hackathons."
        />

        {/* Two flagship honors side by side */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* 1. VYOMA Innovation Challenge — ₹12,00,000 */}
          <article className="flex flex-col overflow-hidden border border-[#4169E1]/35 bg-[#0C1018]/90">
            <div className="relative h-[250px] w-full bg-[#F4F6FA] sm:h-[360px]">
              <Image
                src="/assets/projects/avera-vyoma-poster.jpg"
                alt="Official announcement poster for Team Sahyak Mitra AVERA winning ₹12,00,000 at VYOMA Innovation Challenge"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-contain p-3"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                  <Trophy className="h-3.5 w-3.5 text-[#91B8FF]" />
                  <span className="text-[#91B8FF]">First Prize · ₹12,00,000</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#8E97A8]">Sep 2026</span>
                </div>

                <h3 className="mt-4 font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F1F3F7] break-words sm:text-[26px]">
                  VYOMA Innovation Challenge ’26
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#B3BDCE]">
                  Secured First Prize and a <strong className="text-[#F1F3F7]">₹12 lakh cash prize</strong> at the national finale held at IIIT-Delhi, conducted by Digital India BHASHINI Division (MeitY) in collaboration with Current AI and Kalpa Impact. Recognized in national press coverage (PIB, DD News, and Bhashini).
                </p>
              </div>

              <p className="mt-5 border-t border-white/[0.07] pt-4 font-mono text-[11px] text-[#8E97A8]">
                Team Sahyak Mitra · AVERA · IIIT-Delhi Finale
              </p>
            </div>
          </article>

          {/* 2. SRM Easwari Student Startup Award */}
          <article className="flex flex-col overflow-hidden border border-white/[0.1] bg-[#0C1018]/90">
            <div className="relative h-[240px] w-full bg-[#080A0F] sm:h-[360px]">
              <Image
                src="/assets/projects/avera-startup-award-chairman.jpg"
                alt="Team AVERA receiving the SRM Easwari Student Startup Award from the Chairman at Easwari Startup Peravai – Brand Experience"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-[50%_26%]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,10,15,0.12) 0%, rgba(8,10,15,0.55) 100%)",
                }}
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                  <Award className="h-3.5 w-3.5 text-[#91B8FF]" />
                  <span className="text-[#91B8FF]">Student Startup Award</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#8E97A8]">2026</span>
                </div>

                <h3 className="mt-4 font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F1F3F7] break-words sm:text-[26px]">
                  SRM Easwari Student Startup Award
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#B3BDCE]">
                  Presented by our Chairman as part of <strong className="text-[#F1F3F7]">Easwari Startup Peravai – Brand Experience</strong>. Receiving a startup award as a second-year student alongside inspiring entrepreneurs and creators following the September VYOMA win.
                </p>

                {/* Supporting award moments */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08]">
                    <Image
                      src="/assets/projects/avera-startup-award-team.jpg"
                      alt="Team AVERA with Student Startup Award trophy and certificate"
                      fill
                      sizes="300px"
                      className="object-cover object-[50%_24%]"
                    />
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08]">
                    <Image
                      src="/assets/projects/avera-startup-award-stage.jpg"
                      alt="Team AVERA on stage at Easwari Startup Peravai – Brand Experience"
                      fill
                      sizes="300px"
                      className="object-cover object-[50%_24%]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[11px] text-[#8E97A8]">
                <span>Easwari Startup Peravai · Brand Experience</span>
                <a
                  href="https://www.linkedin.com/in/easwari-startup-peravai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#91B8FF] transition hover:text-[#F1F3F7]"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Additional verified honors strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Vishwakarma Awards",
              value: "Top 10",
              detail: "Stage 4 National Semi-Finalist · 1,000+ teams (Helmet GPT)",
            },
            {
              label: "KONE Elevate Challenge",
              value: "Top 30",
              detail: "National Top 30 · 1,000+ teams (Circuit2Sim)",
            },
            {
              label: "ORIGIN 2026 (SIMATS)",
              value: "Runner-up",
              detail: "National Hackathon · Cross-functional AI build",
            },
            {
              label: "Hackathons & Credentials",
              value: "30+ / 15+",
              detail: "7+ national finalists · 15+ certificates · 120+ LeetCode",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-white/[0.08] bg-[#0C1018]/75 p-5"
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#91B8FF] uppercase">
                {item.label}
              </p>
              <p className="mt-2 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F1F3F7]">
                {item.value}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#8E97A8]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
