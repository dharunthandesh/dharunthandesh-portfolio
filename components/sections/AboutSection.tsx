import React from "react";
import { GraduationCap, Globe, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ChapterHeading } from "@/components/ui/ChapterHeading";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-[#080A0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="CHAPTER 01"
          eyebrow="IDENTITY & FOCUS"
          title="The person behind the code."
          subtitle="Aspiring AI Systems Engineer building grounded, practical software across edge hardware, computer vision, and backend automation."
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Narrative biography */}
          <div className="space-y-6">
            {PROFILE.biography.map((para, idx) => (
              <p
                key={idx}
                className="max-w-2xl text-[16px] leading-[1.78] text-[#B3BDCE] sm:text-[17px]"
              >
                {para}
              </p>
            ))}

            {/* Pull quote philosophy */}
            <blockquote className="mt-10 border-l-2 border-[#4169E1] bg-[#0D1119]/75 px-6 py-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#91B8FF] uppercase">
                Engineering Premise
              </p>
              <p className="mt-2.5 font-display text-[clamp(1.15rem,2vw,1.45rem)] font-medium leading-[1.4] tracking-[-0.01em] text-[#F1F3F7]">
                “{PROFILE.philosophy}”
              </p>
            </blockquote>
          </div>

          {/* Right structured profile metadata */}
          <div className="space-y-8">
            {/* Education */}
            <div className="border border-white/[0.09] bg-[#0C1018]/80 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                <GraduationCap className="h-4 w-4 text-[#4169E1]" />
                <span>Education</span>
              </div>
              <h3 className="mt-4 font-display text-[20px] font-semibold leading-[1.3] text-[#F1F3F7]">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#B0BACB]">
                {PROFILE.education.institution}
              </p>
              <p className="mt-0.5 text-[13px] text-[#7E889B]">
                {PROFILE.education.location}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-4 font-mono text-[11.5px]">
                <span className="text-[#91B8FF]">{PROFILE.education.period}</span>
                <span className="text-white/20">·</span>
                <span className="text-[#F1F3F7]">
                  CGPA {PROFILE.education.cgpa}
                </span>
              </div>

              <div className="mt-4 space-y-1 text-[12.5px] text-[#8E97A8]">
                {PROFILE.education.secondary.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            {/* Technical Interests */}
            <div className="border border-white/[0.09] bg-[#0C1018]/65 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                <Sparkles className="h-4 w-4 text-[#4169E1]" />
                <span>Focus Areas</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="border border-white/[0.1] bg-[#141923]/70 px-3 py-1.5 font-mono text-[11px] text-[#D1D8E5]"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-[#8E97A8] uppercase">
                  <Globe className="h-3.5 w-3.5 text-[#91B8FF]" />
                  Languages
                </span>
                <span className="font-mono text-[11.5px] text-[#F1F3F7]">
                  {PROFILE.languages.join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
