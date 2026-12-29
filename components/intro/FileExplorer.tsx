"use client";

import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FileText,
  Folder,
  HardDrive,
  Home,
  Minus,
  Plus,
  RotateCw,
  Search,
  Square,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExplorerEntry {
  id: string;
  name: string;
  type: "pdf" | "folder";
  kindLabel: string;
  modified: string;
  size: string;
}

export const CANDIDATE_ENTRIES: ExplorerEntry[] = [
  {
    id: "cand-001",
    name: "Candidate_001.pdf",
    type: "pdf",
    kindLabel: "PDF Document",
    modified: "29-12-2026 14:12",
    size: "248 KB",
  },
  {
    id: "cand-002",
    name: "Candidate_002.pdf",
    type: "pdf",
    kindLabel: "PDF Document",
    modified: "29-12-2026 14:18",
    size: "312 KB",
  },
  {
    id: "cand-003",
    name: "Candidate_003.pdf",
    type: "pdf",
    kindLabel: "PDF Document",
    modified: "29-12-2026 14:25",
    size: "194 KB",
  },
  {
    id: "dharun",
    name: "DHARUN THANDESH",
    type: "folder",
    kindLabel: "File folder",
    modified: "29-12-2026 19:16",
    size: "Interactive",
  },
];

interface FileExplorerProps {
  hoveredId: string | null;
  selectedId: string | null;
  focusDim: boolean;
  opening: boolean;
  rowRefs?: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  folderRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Windows 11 dark-mode inspired File Explorer interface rendered in real HTML/CSS.
 */
export function FileExplorer({
  hoveredId,
  selectedId,
  focusDim,
  opening,
  rowRefs,
  folderRef,
}: FileExplorerProps) {
  return (
    <div
      className={cn(
        "relative w-[min(92vw,880px)] overflow-hidden rounded-[10px] border border-white/[0.11] bg-[#161920]/96 text-[#E8ECF2] shadow-[0_32px_90px_rgba(0,0,0,0.82),0_0_0_1px_rgba(145,184,255,0.08)] backdrop-blur-xl transition-transform duration-700",
        opening && "scale-[1.03]"
      )}
    >
      {/* Tab strip / titlebar */}
      <div
        className={cn(
          "flex h-10 items-center justify-between border-b border-white/[0.06] bg-[#11141A] pl-3 pr-2 transition-opacity duration-500",
          focusDim && "opacity-65"
        )}
      >
        <div className="flex items-center gap-1.5">
          <div className="flex h-7 items-center gap-2 rounded-t-[6px] border border-b-0 border-white/[0.08] bg-[#191D26] px-3 text-[11px] font-medium text-[#E8ECF2]">
            <Folder className="h-3.5 w-3.5 fill-[#4169E1]/80 text-[#91B8FF]" />
            <span>Candidates</span>
            <X className="ml-2 h-3 w-3 text-[#7F889B]" />
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded text-[#7F889B]">
            <Plus className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="flex items-center gap-3 pr-1 text-[#7F889B]">
          <Minus className="h-3.5 w-3.5" />
          <Square className="h-2.5 w-2.5" />
          <X className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Navigation & Address bar */}
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 border-b border-white/[0.06] bg-[#191D26] px-3 py-2 transition-opacity duration-500",
          focusDim && "opacity-65"
        )}
      >
        <div className="hidden items-center gap-1 text-[#7F889B] sm:flex">
          <span className="flex h-7 w-7 items-center justify-center rounded hover:bg-white/5">
            <ChevronLeft className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded opacity-40">
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded hover:bg-white/5">
            <ChevronUp className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded hover:bg-white/5">
            <RotateCw className="h-3 w-3" />
          </span>
        </div>

        {/* Exact directory path breadcrumb */}
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden rounded-[6px] border border-white/[0.08] bg-[#11141B] px-2.5 py-1.5 font-mono text-[11px] text-[#C8D1E2] sm:text-[12px]">
          <HardDrive className="mr-1 h-3.5 w-3.5 shrink-0 text-[#91B8FF]" />
          <span className="truncate">This PC</span>
          <ChevronRight className="h-3 w-3 shrink-0 text-[#667085]" />
          <span className="truncate">Recruitment</span>
          <ChevronRight className="h-3 w-3 shrink-0 text-[#667085]" />
          <span className="truncate">Engineering</span>
          <ChevronRight className="h-3 w-3 shrink-0 text-[#667085]" />
          <span className="truncate font-semibold text-[#F1F3F7]">Candidates</span>
        </div>

        <div className="hidden items-center gap-2 rounded-[6px] border border-white/[0.07] bg-[#11141B] px-2.5 py-1.5 text-[11px] text-[#7F889B] md:flex md:w-44">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Search Candidates</span>
        </div>
      </div>

      {/* Main split body */}
      <div className="grid min-h-[290px] grid-cols-1 sm:grid-cols-[175px_1fr]">
        {/* Left Navigation Sidebar */}
        <aside
          className={cn(
            "hidden border-r border-white/[0.06] bg-[#14171F] p-2 text-[12px] text-[#9BA4B5] transition-opacity duration-500 sm:block",
            focusDim && "opacity-45"
          )}
        >
          <div className="flex items-center gap-2.5 rounded px-2.5 py-1.5">
            <Home className="h-3.5 w-3.5 text-[#7F889B]" />
            <span>Home</span>
          </div>
          <div className="my-2 border-t border-white/[0.06]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2.5 rounded px-2.5 py-1.5">
              <HardDrive className="h-3.5 w-3.5 text-[#7F889B]" />
              <span>This PC</span>
            </div>
            <div className="flex items-center gap-2.5 rounded px-2.5 py-1.5 pl-5 text-[#8892A5]">
              <Folder className="h-3.5 w-3.5 text-[#7F889B]" />
              <span>Recruitment</span>
            </div>
            <div className="flex items-center gap-2.5 rounded px-2.5 py-1.5 pl-8 text-[#8892A5]">
              <Folder className="h-3.5 w-3.5 text-[#7F889B]" />
              <span>Engineering</span>
            </div>
            <div className="flex items-center gap-2.5 rounded bg-white/[0.07] px-2.5 py-1.5 pl-10 font-medium text-[#F1F3F7]">
              <Folder className="h-3.5 w-3.5 fill-[#4169E1]/80 text-[#91B8FF]" />
              <span>Candidates</span>
            </div>
          </div>
        </aside>

        {/* File list */}
        <div className="flex flex-col bg-[#161A22]">
          {/* Column headers */}
          <div
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] gap-2 border-b border-white/[0.06] px-3 py-2 text-[11px] font-medium text-[#7F889B] transition-opacity duration-500 sm:px-4 md:grid-cols-[1fr_140px_115px_85px]",
              focusDim && "opacity-45"
            )}
          >
            <span>Name</span>
            <span className="hidden md:block">Date modified</span>
            <span className="hidden md:block">Type</span>
            <span className="text-right">Size</span>
          </div>

          {/* Rows */}
          <div className="flex-1 space-y-1 p-2.5">
            {CANDIDATE_ENTRIES.map((entry) => {
              const isHovered = hoveredId === entry.id;
              const isSelected = selectedId === entry.id;
              const isDharun = entry.id === "dharun";
              const dimmed = focusDim && !isSelected;

              return (
                <div
                  key={entry.id}
                  ref={(el) => {
                    if (rowRefs) rowRefs.current[entry.id] = el;
                    if (isDharun && folderRef && "current" in folderRef) {
                      (folderRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
                    }
                  }}
                  className={cn(
                    "relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-[6px] border px-2.5 py-2.5 text-[13px] transition-all duration-300 sm:px-3 md:grid-cols-[1fr_140px_115px_85px]",
                    isSelected && isDharun
                      ? "border-[#4169E1] bg-[#4169E1]/[0.20] text-[#F1F3F7] shadow-[0_0_0_1px_rgba(145,184,255,0.45),0_0_28px_rgba(65,105,225,0.34)]"
                      : isHovered
                      ? "border-white/[0.08] bg-white/[0.06] text-[#F1F3F7]"
                      : "border-transparent text-[#CBD3E2]",
                    dimmed && "opacity-35",
                    opening && isDharun && "scale-[1.015] bg-[#4169E1]/[0.30]"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {entry.type === "folder" ? (
                      <div className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                        <Folder
                          className={cn(
                            "h-5 w-5 transition-colors duration-300",
                            isSelected
                              ? "fill-[#4169E1] text-[#91B8FF]"
                              : "fill-[#4169E1]/80 text-[#91B8FF]/85"
                          )}
                        />
                      </div>
                    ) : (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                        <FileText className="h-4 w-4 text-[#8E97A8]" />
                      </div>
                    )}
                    <span
                      className={cn(
                        "truncate",
                        isDharun ? "font-display text-[13.5px] font-semibold tracking-[0.04em]" : "font-sans text-[12.5px]"
                      )}
                    >
                      {entry.name}
                    </span>
                  </div>

                  <span className="hidden font-mono text-[11px] text-[#7E8799] md:block">
                    {entry.modified}
                  </span>
                  <span className="hidden text-[11.5px] text-[#8A94A6] md:block">
                    {entry.kindLabel}
                  </span>
                  <span
                    className={cn(
                      "text-right font-mono text-[11px]",
                      isDharun && isSelected ? "text-[#91B8FF]" : "text-[#7E8799]"
                    )}
                  >
                    {entry.size}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Status bar */}
          <div
            className={cn(
              "flex items-center justify-between border-t border-white/[0.06] bg-[#13161E] px-4 py-1.5 font-mono text-[10.5px] text-[#7E8799] transition-opacity duration-500",
              focusDim && "opacity-45"
            )}
          >
            <span>4 items</span>
            <span>{selectedId === "dharun" ? "1 item selected" : "Ready"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
