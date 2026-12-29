"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { JOURNEY_ENTRIES } from "@/data/journey";
import { ASSET_MANIFEST } from "@/lib/assets";

/**
 * Fast, high-clarity Recruiter Mode dossier built for immediate evaluation
 * and clean A4 print/PDF export.
 */
export function RecruiterMode() {
  const experience = JOURNEY_ENTRIES.filter((j) => j.kind === "Experience");
  const achievements = JOURNEY_ENTRIES.filter(
    (j) => j.kind === "Achievement" || j.kind === "Milestone"
  );

  return (
    <main className="min-h-screen overflow-x-clip bg-[#080A0F] pt-24 pb-20 text-[#E6ECF5]">
      <div className="mx-auto max-w-[980px] px-5 sm:px-8">
        {/* Top utility bar (hidden in print) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-[#9BA5B7] uppercase transition hover:text-[#F1F3F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Experience Mode</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {ASSET_MANIFEST.resumePdf.available && (
              <a
                href={ASSET_MANIFEST.resumePdf.path}
                download
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[#4169E1]/60 bg-[#4169E1]/18 px-4 font-mono text-[11px] text-[#F1F3F7] transition hover:bg-[#4169E1]/30"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#4169E1] px-4 font-mono text-[11px] text-[#F1F3F7] transition hover:bg-[#5278EB]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Dossier Sheet */}
        <div className="print-surface border border-white/[0.1] bg-[#0C1018]/92 p-5 sm:p-10">
          {/* Header */}
          <header className="border-b border-white/[0.1] pb-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="print-muted font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                  Recruiter Evaluation Brief
                </p>
                <h1 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-none tracking-[-0.03em] text-[#F1F3F7]">
                  {PROFILE.name}
                </h1>
                <p className="print-muted mt-2 text-[15px] text-[#B3BDCE]">
                  {PROFILE.roleLine}
                </p>
              </div>
              <div className="print-muted space-y-1 text-[12.5px] text-[#A4AEBF] sm:text-right">
                <p className="flex items-center gap-2 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 text-[#91B8FF]" />
                  {PROFILE.location}
                </p>
                <p className="flex items-center gap-2 break-all sm:justify-end">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#91B8FF]" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F1F3F7]">
                    {PROFILE.email}
                  </a>
                </p>
                <p className="flex items-center gap-2 sm:justify-end">
                  <Phone className="h-3.5 w-3.5 text-[#91B8FF]" />
                  {PROFILE.phone}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 font-mono text-[11.5px] text-[#91B8FF]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                {PROFILE.portfolioUrl.replace("https://", "")}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-7">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Professional Summary
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#CBD3E2]">
              {PROFILE.summary}
            </p>
          </section>

          {/* Education */}
          <section className="mt-8 border-t border-white/[0.08] pt-6">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Education
            </h2>
            <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h3 className="font-display text-[17px] font-semibold text-[#F1F3F7]">
                  {PROFILE.education.degree}
                </h3>
                <p className="print-muted text-[13.5px] text-[#A4AEBF]">
                  {PROFILE.education.institution}, {PROFILE.education.location}
                </p>
                <p className="print-muted mt-1 text-[12.5px] text-[#8E97A8]">
                  {PROFILE.education.secondary.join(" | ")}
                </p>
              </div>
              <div className="font-mono text-[12px] sm:text-right">
                <p className="text-[#91B8FF]">{PROFILE.education.period}</p>
                <p className="mt-0.5 font-semibold text-[#F1F3F7]">
                  CGPA: {PROFILE.education.cgpa}
                </p>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="mt-8 border-t border-white/[0.08] pt-6">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Experience
            </h2>
            <div className="mt-4 space-y-5">
              {experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-[16px] font-semibold text-[#F1F3F7]">
                      {item.title} —{" "}
                      <span className="font-normal text-[#B3BDCE]">
                        {item.organization}
                      </span>
                    </h3>
                    <span className="print-muted flex items-center gap-1.5 font-mono text-[11.5px] text-[#91B8FF]">
                      {item.needsVerification && (
                        <AlertCircle className="h-3 w-3 text-amber-300" />
                      )}
                      {item.period}
                    </span>
                  </div>
                  <ul className="print-muted mt-2 space-y-1 text-[13.5px] text-[#A9B3C4]">
                    {item.details.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Top Projects */}
          <section className="mt-8 border-t border-white/[0.08] pt-6">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Selected Projects
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <div
                  key={project.slug}
                  className="border border-white/[0.08] bg-[#090D14]/65 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display text-[16px] font-semibold text-[#F1F3F7] hover:text-[#91B8FF]"
                    >
                      {project.title}
                    </Link>
                    <span className="shrink-0 font-mono text-[9.5px] text-[#91B8FF]">
                      {project.status}
                    </span>
                  </div>
                  <p className="print-muted mt-1.5 text-[12.5px] leading-[1.58] text-[#A4AEBF]">
                    {project.positioning}
                  </p>
                  <p className="print-muted mt-2 font-mono text-[10.5px] text-[#7F889B]">
                    {project.techStack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="mt-8 border-t border-white/[0.08] pt-6">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Achievements
            </h2>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#CBD3E2]">
              {achievements.map((item) => (
                <li key={item.id}>
                  <strong className="text-[#F1F3F7]">{item.title}</strong>{" "}
                  <span className="print-muted text-[#9BA5B7]">
                    ({item.organization}) — {item.summary}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Skills */}
          <section className="mt-8 border-t border-white/[0.08] pt-6">
            <h2 className="print-muted font-mono text-[11px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="text-[13px]">
                  <span className="font-mono text-[11px] font-semibold text-[#F1F3F7]">
                    {group.label}:{" "}
                  </span>
                  <span className="print-muted text-[#A4AEBF]">
                    {group.items.join(", ")}
                  </span>
                </div>
              ))}
              <div className="text-[13px]">
                <span className="font-mono text-[11px] font-semibold text-[#F1F3F7]">
                  Spoken Languages:{" "}
                </span>
                <span className="print-muted text-[#A4AEBF]">
                  {PROFILE.languages.join(", ")}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
