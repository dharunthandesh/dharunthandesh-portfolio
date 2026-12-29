import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from "@/data/projects";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { cn } from "@/lib/utils";

export function ProjectShowcase() {
  return (
    <section
      id="work"
      className="relative overflow-x-clip border-t border-white/[0.08] bg-[#080A0F] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="CHAPTER 02"
          eyebrow="SELECTED SYSTEMS"
          title="The things I've built."
          subtitle="Edge AI prototypes, intelligent automation workflows, architecture concepts, and live commercial production sites—clearly labeled by actual build status."
        />

        {/* Featured full-width alternating showcases */}
        <div className="mt-20 space-y-24 sm:space-y-32">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.slug}
                className="group grid grid-cols-1 items-center gap-10 border-t border-white/[0.07] pt-12 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual schematic */}
                <div
                  className={cn(
                    "lg:col-span-6",
                    reverse && "lg:order-2"
                  )}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block transition-transform duration-500 ease-out group-hover:-translate-y-1"
                    aria-label={`Open case study for ${project.title}`}
                  >
                    <ProjectVisual project={project} />
                  </Link>
                </div>

                {/* Editorial project metadata */}
                <div
                  className={cn(
                    "lg:col-span-6",
                    reverse && "lg:order-1"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                    <span className="text-[#4169E1]">{project.index}</span>
                    <span className="text-white/20">/</span>
                    <span className="text-[#9BA5B7]">{project.category}</span>
                    <span className="border border-[#91B8FF]/25 bg-[#4169E1]/10 px-2.5 py-0.5 text-[#91B8FF]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.7rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F1F3F7] break-words">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition hover:text-[#91B8FF]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 font-mono text-[12px] text-[#8E97A8]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 max-w-xl text-[15.5px] leading-[1.72] text-[#B3BDCE]">
                    {project.positioning}
                  </p>

                  {/* Tech stack tags */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/[0.09] bg-[#141923]/55 px-2.5 py-1 font-mono text-[10.5px] text-[#CBD3E2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 border-b border-[#4169E1] pb-1 font-mono text-[12px] tracking-[0.1em] text-[#F1F3F7] uppercase transition hover:text-[#91B8FF]"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#8E97A8] transition hover:text-[#F1F3F7]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Project Archive */}
        <div className="mt-28 border-t border-white/[0.09] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#91B8FF] uppercase">
                ARCHIVE
              </p>
              <h3 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.02em] text-[#F1F3F7] sm:text-[34px]">
                Additional Engineering Builds
              </h3>
            </div>
            <p className="max-w-sm text-[13.5px] text-[#8E97A8]">
              Computer vision routing, signal-based predictive ML, and live student productivity tools.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ARCHIVE_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col justify-between border border-white/[0.09] bg-[#0C1018]/75 p-5 transition duration-300 hover:border-[#4169E1]/60 hover:bg-[#101622]"
              >
                <div>
                  <ProjectVisual project={project} compact />
                  <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#91B8FF]">{project.status}</span>
                    <span className="text-[#788296]">{project.year}</span>
                  </div>
                  <h4 className="mt-2.5 font-display text-[22px] font-semibold text-[#F1F3F7] transition group-hover:text-[#91B8FF]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-[1.62] text-[#9BA5B7]">
                    {project.positioning}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 font-mono text-[11px] text-[#C8D1E2]">
                  <span>View breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#91B8FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
