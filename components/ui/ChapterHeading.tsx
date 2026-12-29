import React from "react";
import { cn } from "@/lib/utils";

interface ChapterHeadingProps {
  chapter: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function ChapterHeading({
  chapter,
  eyebrow,
  title,
  subtitle,
  className,
}: ChapterHeadingProps) {
  return (
    <div className={cn("max-w-4xl", className)}>
      <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#91B8FF] uppercase">
        <span className="text-[#4169E1]">{chapter}</span>
        <span className="h-[1px] w-8 bg-white/15" aria-hidden="true" />
        <span className="text-[#9BA5B7]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F1F3F7]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.7] text-[#9BA5B7] sm:text-[16.5px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
