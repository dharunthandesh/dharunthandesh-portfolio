"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/skills";
import { getProjectBySlug } from "@/data/projects";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { cn } from "@/lib/utils";

export function SkillsVisualization() {
  const [activeId, setActiveId] = useState<string>("aiml");

  const activeGroup = useMemo(
    () => SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0]!,
    [activeId]
  );

  // Deduplicated undirected connection edges
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ from: string; to: string }> = [];
    SKILL_GROUPS.forEach((group) => {
      group.connectedTo.forEach((target) => {
        const key = [group.id, target].sort().join("--");
        if (!seen.has(key)) {
          seen.add(key);
          list.push({ from: group.id, to: target });
        }
      });
    });
    return list;
  }, []);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.08] bg-[#080A0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="CHAPTER 03"
          eyebrow="CAPABILITY TOPOLOGY"
          title="Inside my engineering toolkit."
          subtitle="An interactive map of the languages, frameworks, ML pipelines, and edge hardware I actually build with—connected by system domain rather than arbitrary percentage bars."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1.18fr_0.82fr]">
          {/* Interactive Connected Node Canvas (desktop & tablet) */}
          <div className="relative hidden min-h-[420px] border border-white/[0.09] bg-[#0C1018]/85 p-4 md:block">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(145,184,255,0.45) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 h-full min-h-[388px] w-full">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {edges.map((edge) => {
                  const a = SKILL_GROUPS.find((g) => g.id === edge.from);
                  const b = SKILL_GROUPS.find((g) => g.id === edge.to);
                  if (!a || !b) return null;
                  const highlighted =
                    edge.from === activeId || edge.to === activeId;
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={a.position.x}
                      y1={a.position.y}
                      x2={b.position.x}
                      y2={b.position.y}
                      stroke={highlighted ? "#4169E1" : "rgba(145,184,255,0.16)"}
                      strokeWidth={highlighted ? 0.55 : 0.25}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Interactive nodes */}
              {SKILL_GROUPS.map((group) => {
                const isActive = group.id === activeId;
                const isNeighbor = activeGroup.connectedTo.includes(group.id);
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveId(group.id)}
                    onMouseEnter={() => setActiveId(group.id)}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 border px-4 py-2.5 text-left transition-all duration-300",
                      isActive
                        ? "z-20 border-[#4169E1] bg-[#142342] text-[#F1F3F7] shadow-[0_0_28px_rgba(65,105,225,0.34)]"
                        : isNeighbor
                        ? "z-10 border-[#91B8FF]/40 bg-[#101725] text-[#D7DFEE]"
                        : "border-white/[0.1] bg-[#0B0F17]/95 text-[#8E97A8] hover:border-white/25 hover:text-[#F1F3F7]"
                    )}
                    style={{
                      left: `${group.position.x}%`,
                      top: `${group.position.y}%`,
                    }}
                  >
                    <span className="block font-mono text-[9px] tracking-[0.18em] text-[#91B8FF] uppercase">
                      {group.shortLabel}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap font-display text-[13.5px] font-semibold">
                      {group.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile selector tabs */}
          <div className="flex flex-wrap gap-2 md:hidden">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveId(group.id)}
                className={cn(
                  "border px-3 py-1.5 font-mono text-[11px] transition",
                  group.id === activeId
                    ? "border-[#4169E1] bg-[#4169E1]/20 text-[#F1F3F7]"
                    : "border-white/[0.1] text-[#9BA5B7]"
                )}
              >
                {group.label}
              </button>
            ))}
          </div>

          {/* Inspector panel for active node */}
          <div className="flex flex-col justify-between border border-white/[0.09] bg-[#0C1018]/90 p-5 sm:p-7">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                {activeGroup.shortLabel} · ACTIVE NODE
              </p>
              <h3 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.02em] text-[#F1F3F7]">
                {activeGroup.label}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-[#9BA5B7]">
                {activeGroup.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {activeGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#91B8FF]/22 bg-[#141923] px-3 py-1.5 font-mono text-[12px] text-[#F1F3F7]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {activeGroup.relatedProjects.length > 0 && (
              <div className="mt-8 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#7F889B] uppercase">
                  Applied In
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {activeGroup.relatedProjects.map((slug) => {
                    const project = getProjectBySlug(slug);
                    if (!project) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="inline-flex items-center gap-1 border-b border-white/20 pb-0.5 font-mono text-[11.5px] text-[#C8D1E2] transition hover:border-[#4169E1] hover:text-[#91B8FF]"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
