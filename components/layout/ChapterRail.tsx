"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "hero", num: "00", label: "Title" },
  { id: "about", num: "01", label: "Person" },
  { id: "work", num: "02", label: "Built" },
  { id: "achievements", num: "★", label: "Awards" },
  { id: "skills", num: "03", label: "Toolkit" },
  { id: "journey", num: "04", label: "Journey" },
  { id: "contact", num: "05", label: "Next" },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0.05 }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className="no-print fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
      aria-label="Chapter navigation"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="group flex items-center justify-end gap-2.5"
            aria-label={`Jump to chapter ${ch.num} ${ch.label}`}
          >
            <span
              className={cn(
                "font-mono text-[9.5px] tracking-[0.18em] uppercase transition-all duration-200",
                active
                  ? "translate-x-0 text-[#91B8FF] opacity-100"
                  : "translate-x-1 text-[#7D879A] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
            >
              {ch.num} {ch.label}
            </span>
            <span
              className={cn(
                "h-[1.5px] transition-all duration-300",
                active
                  ? "w-6 bg-[#4169E1] shadow-[0_0_8px_rgba(65,105,225,0.8)]"
                  : "w-2.5 bg-white/20 group-hover:w-4 group-hover:bg-white/55"
              )}
            />
          </a>
        );
      })}
    </aside>
  );
}
