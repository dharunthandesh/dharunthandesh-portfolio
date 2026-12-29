import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectCaseStudy({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyProps) {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#080A0F] pt-24 pb-24">
      <article className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-[#9BA5B7] uppercase transition hover:text-[#F1F3F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Work</span>
        </Link>

        {/* Header */}
        <header className="mt-10 border-b border-white/[0.08] pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase">
            <span className="text-[#4169E1]">PROJECT {project.index}</span>
            <span className="text-white/20">/</span>
            <span className="text-[#9BA5B7]">{project.category}</span>
            <span className="text-white/20">/</span>
            <span className="text-[#8E97A8]">{project.year}</span>
            <span className="border border-[#91B8FF]/30 bg-[#4169E1]/12 px-2.5 py-0.5 text-[#91B8FF]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2rem,6vw,4.8rem)] font-bold leading-[1.0] tracking-[-0.032em] text-[#F1F3F7] break-words">
            {project.title}
          </h1>
          <p className="mt-3 font-mono text-[13.5px] text-[#91B8FF]">
            {project.subtitle}
          </p>
          <p className="mt-6 max-w-3xl text-[17px] leading-[1.72] text-[#C2CBD9]">
            {project.positioning}
          </p>

          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#4169E1]/60 bg-[#4169E1]/16 px-5 font-mono text-[11.5px] text-[#F1F3F7] transition hover:bg-[#4169E1]/28"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* System schematic visual */}
        <div className="mt-12">
          <ProjectVisual project={project} />
        </div>

        {/* Problem & Solution */}
        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border border-white/[0.08] bg-[#0C1018]/80 p-5 sm:p-7">
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
              01 · Problem Addressed
            </p>
            <p className="mt-4 text-[15px] leading-[1.74] text-[#B8C2D4] sm:text-[15.5px]">
              {project.problem}
            </p>
          </div>
          <div className="border border-white/[0.08] bg-[#0C1018]/80 p-5 sm:p-7">
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
              02 · Solution Approach
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.74] text-[#B8C2D4]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* System Architecture pipeline */}
        <section className="mt-16 border-t border-white/[0.08] pt-12">
          <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
            03 · System Architecture
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((node, idx) => (
              <div
                key={node.id}
                className="relative border border-white/[0.09] bg-[#0C1018]/90 p-5"
              >
                <span className="font-mono text-[10px] text-[#4169E1]">
                  STAGE 0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[17px] font-semibold text-[#F1F3F7]">
                  {node.label}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#8E97A8]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Challenges & Stack */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
              04 · Engineering Challenges
            </p>
            <ul className="mt-5 space-y-3.5 text-[15px] leading-[1.68] text-[#B8C2D4]">
              {project.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4169E1]" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                Technology Stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/[0.1] bg-[#141923]/75 px-3 py-1.5 font-mono text-[11.5px] text-[#E5EBF5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
                Verified Outcomes
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#CBD3E2]">
                {project.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Project & Event Photo Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-16 border-t border-white/[0.08] pt-12">
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#91B8FF] uppercase">
              Build & Event Documentation
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden border border-white/[0.09] bg-[#0C1018]/85"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080A0F]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="border-t border-white/[0.07] px-4 py-3 font-mono text-[10.5px] leading-[1.5] text-[#9BA5B7]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Transparent status note */}
        {project.verificationNote && (
          <div className="mt-14 flex items-start gap-3 border border-amber-400/25 bg-amber-500/[0.06] p-5 font-mono text-[12px] leading-[1.6] text-amber-200/85">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{project.verificationNote}</span>
          </div>
        )}

        {/* Prev / Next navigation */}
        <nav
          className="mt-16 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-2"
          aria-label="Project navigation"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group border border-white/[0.09] bg-[#0C1018]/65 p-5 transition hover:border-[#4169E1]/55"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8E97A8] uppercase">
                <ArrowLeft className="h-3 w-3" /> Previous
              </span>
              <span className="mt-2 block font-display text-[20px] font-semibold text-[#F1F3F7] group-hover:text-[#91B8FF]">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group border border-white/[0.09] bg-[#0C1018]/65 p-5 text-right transition hover:border-[#4169E1]/55"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8E97A8] uppercase">
                Next <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-2 block font-display text-[20px] font-semibold text-[#F1F3F7] group-hover:text-[#91B8FF]">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </main>
  );
}
