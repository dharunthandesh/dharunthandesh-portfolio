"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderOpen,
  RotateCcw,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/components/layout/ExperienceContext";
import { cn } from "@/lib/utils";

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    isCommandOpen,
    setCommandOpen,
    replayIntro,
    setTerminalOpen,
  } = useExperience();

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const close = () => setCommandOpen(false);
    const navItems: PaletteAction[] = [
      {
        id: "nav-home",
        label: "Home / Title Sequence",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/");
        },
      },
      {
        id: "nav-about",
        label: "Chapter 01 — About",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/#about");
        },
      },
      {
        id: "nav-work",
        label: "Chapter 02 — Selected Work",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/#work");
        },
      },
      {
        id: "nav-skills",
        label: "Chapter 03 — Engineering Toolkit",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/#skills");
        },
      },
      {
        id: "nav-journey",
        label: "Chapter 04 — Journey Timeline",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/#journey");
        },
      },
      {
        id: "nav-contact",
        label: "Chapter 05 — Contact",
        group: "Navigate",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        run: () => {
          close();
          router.push("/#contact");
        },
      },
    ];

    const projectItems: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.title,
      hint: p.status,
      group: "Projects",
      icon: <FolderOpen className="h-3.5 w-3.5 text-[#91B8FF]" />,
      run: () => {
        close();
        router.push(`/projects/${p.slug}`);
      },
    }));

    const utilItems: PaletteAction[] = [
      {
        id: "act-recruiter",
        label: "Open Recruiter Mode / Résumé",
        group: "Actions",
        icon: <FileText className="h-3.5 w-3.5 text-[#91B8FF]" />,
        run: () => {
          close();
          router.push("/recruiter");
        },
      },
      {
        id: "act-terminal",
        label: "Open Developer Terminal",
        hint: "Ctrl+`",
        group: "Actions",
        icon: <Terminal className="h-3.5 w-3.5 text-[#91B8FF]" />,
        run: () => {
          close();
          setTerminalOpen(true);
        },
      },
      {
        id: "act-intro",
        label: "Replay Cinematic Intro",
        group: "Actions",
        icon: <RotateCcw className="h-3.5 w-3.5 text-[#91B8FF]" />,
        run: () => {
          close();
          if (window.location.pathname !== "/") {
            router.push("/");
          }
          replayIntro();
        },
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${PROFILE.email})`,
        group: "Actions",
        icon: <Copy className="h-3.5 w-3.5 text-[#91B8FF]" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          close();
        },
      },
    ];

    return [...utilItems, ...projectItems, ...navItems];
  }, [replayIntro, router, setCommandOpen, setTerminalOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    if (isCommandOpen) {
      setQuery("");
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isCommandOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isCommandOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCommandOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, isCommandOpen, selectedIdx, setCommandOpen]);

  if (!isCommandOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[130] flex items-start justify-center bg-[#04060A]/78 px-4 pt-[14vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-[8px] border border-white/[0.12] bg-[#0D1119] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#91B8FF]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to chapter, project, or action..."
            className="w-full bg-transparent text-[14px] text-[#F1F3F7] placeholder:text-[#6E788B] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded p-1 text-[#7E889B] hover:text-[#F1F3F7]"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center font-mono text-[12px] text-[#7E889B]">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 text-left text-[13.5px] transition",
                    idx === selectedIdx
                      ? "bg-[#4169E1]/22 text-[#F1F3F7]"
                      : "text-[#B3BDCE] hover:bg-white/[0.04]"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-[#7E889B] uppercase">
                    {item.hint ?? item.group}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#090C12] px-4 py-2 font-mono text-[10px] text-[#7E889B]">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span>THE CANDIDATE</span>
        </div>
      </div>
    </div>
  );
}
