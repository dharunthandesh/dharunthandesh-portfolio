"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { JOURNEY_ENTRIES } from "@/data/journey";
import { useExperience } from "@/components/layout/ExperienceContext";

interface LogEntry {
  id: number;
  command?: string;
  lines: string[];
  accent?: boolean;
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 0,
    lines: [
      "DT-OS Interactive Candidate Shell (safe predefined command set)",
      'Type "help" to list available commands.',
    ],
  },
];

export function DeveloperTerminal() {
  const router = useRouter();
  const { isTerminalOpen, setTerminalOpen } = useExperience();
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const idCounter = useRef(1);

  useEffect(() => {
    if (isTerminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isTerminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  useEffect(() => {
    if (!isTerminalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTerminalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isTerminalOpen, setTerminalOpen]);

  const execute = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const push = (lines: string[], accent = false) => {
      const nextId = idCounter.current++;
      setLogs((prev) => [...prev, { id: nextId, command: raw.trim(), lines, accent }]);
    };

    switch (cmd) {
      case "help":
        push([
          "Available commands:",
          "  help        Show this command reference",
          "  whoami      Candidate summary & education",
          "  projects    List featured & archive builds",
          "  skills      List engineering domains",
          "  experience  Show timeline highlights",
          "  resume      Open Recruiter Mode dossier",
          "  contact     Display email, GitHub & LinkedIn",
          "  clear       Reset terminal output",
        ]);
        break;
      case "whoami":
        push([
          `${PROFILE.name} — ${PROFILE.roleLine}`,
          `${PROFILE.education.degree}`,
          `${PROFILE.education.institution} (${PROFILE.education.period}) · CGPA ${PROFILE.education.cgpa}`,
          `Location: ${PROFILE.location}`,
        ]);
        break;
      case "projects":
        push(PROJECTS.map((p) => `[${p.index}] ${p.title} — ${p.status}`));
        break;
      case "skills":
        push(SKILL_GROUPS.map((g) => `${g.label.padEnd(18, " ")} :: ${g.items.join(", ")}`));
        break;
      case "experience":
        push(
          JOURNEY_ENTRIES.map(
            (e) =>
              `${e.period.padEnd(18, " ")} | ${e.title} @ ${e.organization}${
                e.needsVerification ? " [verify]" : ""
              }`
          )
        );
        break;
      case "resume":
        push(["Opening Recruiter Mode (/recruiter)..."], true);
        setTerminalOpen(false);
        router.push("/recruiter");
        break;
      case "contact":
        push([
          `Email:    ${PROFILE.email}`,
          `Phone:    ${PROFILE.phone}`,
          `LinkedIn: ${PROFILE.linkedin}`,
          `GitHub:   ${PROFILE.github}`,
        ]);
        break;
      case "clear":
        setLogs(INITIAL_LOGS);
        break;
      // Subtle Easter eggs
      case "philosophy":
      case "avera":
      case "beyond":
      case "sudo hire":
        push([`"${PROFILE.philosophy}"`, "— Beyond the résumé."], true);
        break;
      default:
        push([`Command not recognized: "${raw.trim()}". Try "help".`]);
    }
  };

  if (!isTerminalOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[130] flex items-center justify-center bg-[#04060A]/80 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive developer terminal"
      onClick={() => setTerminalOpen(false)}
    >
      <div
        className="flex h-[min(78vh,500px)] w-full max-w-2xl flex-col overflow-hidden rounded-[8px] border border-white/[0.12] bg-[#090C12] shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#10141D] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#B8C2D4]">
            <TerminalIcon className="h-3.5 w-3.5 text-[#91B8FF]" />
            <span>dharun@candidate:~</span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            className="rounded p-1 text-[#7E889B] hover:text-[#F1F3F7]"
            aria-label="Close terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5 font-mono text-[12.5px] leading-[1.65]">
          {logs.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <p className="text-[#91B8FF]">
                  <span className="text-[#4169E1]">$</span> {entry.command}
                </p>
              )}
              {entry.lines.map((line, i) => (
                <p
                  key={i}
                  className={
                    entry.accent
                      ? "whitespace-pre-wrap break-words text-[#F1F3F7]"
                      : "whitespace-pre-wrap break-words text-[#B0BACB]"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
            setInput("");
          }}
          className="flex items-center gap-2.5 border-t border-white/[0.08] bg-[#0D1119] px-4 py-3 font-mono text-[12.5px]"
        >
          <span className="text-[#4169E1]">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (e.g. help, projects, philosophy)"
            className="w-full bg-transparent text-[#F1F3F7] placeholder:text-[#667085] focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
