import React from "react";
import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Displays real project/event photography when available, falling back to
 * custom technical schematics styled in Obsidian / Royal Blue / Ice Blue.
 */
export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? "h-[168px]" : "h-[300px] sm:h-[360px]";

  if (project.coverImage) {
    const isContain = project.coverFit === "contain";
    return (
      <div
        className={`relative w-full overflow-hidden border border-white/[0.1] ${
          isContain ? "bg-[#F4F6FA]" : "bg-[#0B0F17]"
        } ${isContain && !compact ? "h-[280px] sm:h-[400px] lg:h-[440px]" : heightClass}`}
      >
        <Image
          src={project.coverImage}
          alt={project.coverAlt ?? project.title}
          fill
          sizes={compact ? "(max-width: 768px) 100vw, 400px" : "(max-width: 1024px) 100vw, 660px"}
          className={`${
            isContain ? "object-contain p-2 pt-9 pb-10" : "object-cover brightness-[0.9] contrast-[1.06]"
          } ${project.coverPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
        />
        {!isContain && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,10,15,0.42) 0%, rgba(8,10,15,0.06) 34%, rgba(8,10,15,0.78) 100%)",
            }}
            aria-hidden="true"
          />
        )}
        {/* Top frame metadata */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#080A0F]/88 px-3 py-2 font-mono text-[9.5px] tracking-[0.16em] text-[#D7DFEE] uppercase backdrop-blur-sm sm:px-4">
          <span className="truncate">CAPTURE / {project.slug}</span>
          <span className="shrink-0 text-[#91B8FF]">{project.index}</span>
        </div>
        {/* Bottom caption */}
        {project.coverCaption && (
          <div className="absolute inset-x-0 bottom-0 z-10 bg-[#080A0F]/88 px-4 py-2.5 font-mono text-[10px] tracking-[0.1em] text-[#E6ECF5] backdrop-blur-sm">
            {project.coverCaption}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border border-white/[0.09] bg-[#0B0F17] ${heightClass}`}
    >
      {/* Blueprint drafting grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(145,184,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,184,255,0.14) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
        aria-hidden="true"
      />

      {/* Top technical frame bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#090D14]/85 px-3 py-2 font-mono text-[9.5px] tracking-[0.16em] text-[#8E97A8] uppercase sm:px-4">
        <span className="truncate">SCHEMATIC / {project.slug}</span>
        <span className="shrink-0 text-[#91B8FF]">{project.index}</span>
      </div>

      {/* Theme-specific clean SVG schematic */}
      <div className="relative z-10 flex h-[calc(100%-34px)] w-full items-center justify-center p-4">
        {project.visualTheme === "edge-voice" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {/* Voice waveform bars */}
            {Array.from({ length: 18 }).map((_, i) => {
              const h = [18, 34, 58, 42, 76, 94, 62, 48, 86, 68, 40, 72, 54, 30, 44, 24, 16, 12][i] ?? 20;
              return (
                <rect
                  key={i}
                  x={26 + i * 7}
                  y={95 - h / 2}
                  width="3"
                  height={h}
                  rx="1.5"
                  fill={i % 3 === 0 ? "#4169E1" : "#91B8FF"}
                  fillOpacity={0.35 + (i % 4) * 0.16}
                />
              );
            })}
            {/* Connection line */}
            <line x1="164" y1="95" x2="215" y2="95" stroke="#4169E1" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Jetson Orin Edge node */}
            <rect x="215" y="50" width="110" height="90" rx="6" fill="#0F172A" stroke="#4169E1" strokeWidth="1.2" />
            <rect x="233" y="68" width="74" height="34" rx="2" fill="#16223B" stroke="#91B8FF" strokeOpacity="0.4" />
            <text x="270" y="89" textAnchor="middle" fill="#F1F3F7" fontSize="9.5" fontFamily="monospace">
              ORIN NANO
            </text>
            <text x="270" y="122" textAnchor="middle" fill="#91B8FF" fontSize="8" fontFamily="monospace">
              OFFLINE INFERENCE
            </text>
            {/* Output arrow */}
            <line x1="325" y1="95" x2="362" y2="95" stroke="#91B8FF" strokeWidth="1.2" />
            <circle cx="398" cy="95" r="28" fill="#0E1525" stroke="#91B8FF" strokeOpacity="0.45" />
            <circle cx="398" cy="95" r="14" stroke="#4169E1" strokeWidth="1.2" />
            <text x="398" y="140" textAnchor="middle" fill="#8E97A8" fontSize="8" fontFamily="monospace">
              VOICE TRIAGE
            </text>
          </svg>
        )}

        {project.visualTheme === "crisis-graph" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            <line x1="78" y1="54" x2="210" y2="96" stroke="#91B8FF" strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="78" y1="138" x2="210" y2="96" stroke="#91B8FF" strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="128" y1="96" x2="210" y2="96" stroke="#4169E1" strokeOpacity="0.7" strokeWidth="1.4" />
            <line x1="210" y1="96" x2="328" y2="62" stroke="#91B8FF" strokeOpacity="0.5" strokeWidth="1.2" />
            <line x1="210" y1="96" x2="328" y2="132" stroke="#91B8FF" strokeOpacity="0.5" strokeWidth="1.2" />
            <circle cx="78" cy="54" r="12" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.55" />
            <circle cx="128" cy="96" r="12" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.55" />
            <circle cx="78" cy="138" r="12" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.55" />
            <circle cx="210" cy="96" r="26" fill="#13213D" stroke="#4169E1" strokeWidth="1.6" />
            <text x="210" y="99" textAnchor="middle" fill="#F1F3F7" fontSize="9" fontFamily="monospace">
              RAG CORE
            </text>
            <rect x="328" y="44" width="96" height="36" rx="4" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.45" />
            <text x="376" y="65" textAnchor="middle" fill="#C9D4E8" fontSize="8.5" fontFamily="monospace">
              VERIFIED LOG
            </text>
            <rect x="328" y="114" width="96" height="36" rx="4" fill="#0F172A" stroke="#4169E1" strokeOpacity="0.65" />
            <text x="376" y="135" textAnchor="middle" fill="#91B8FF" fontSize="8.5" fontFamily="monospace">
              INCIDENT BRIEF
            </text>
          </svg>
        )}

        {project.visualTheme === "automation-flow" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {[
              { x: 28, label: "WHATSAPP", sub: "Inbound Msg" },
              { x: 140, label: "TWILIO", sub: "Voice / Webhook" },
              { x: 252, label: "FASTAPI / n8n", sub: "Orchestration" },
              { x: 364, label: "BOOKING", sub: "Confirmed Slot" },
            ].map((node, i) => (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y={64}
                  width="76"
                  height="62"
                  rx="4"
                  fill={i === 2 ? "#152546" : "#0F172A"}
                  stroke={i === 2 ? "#4169E1" : "#91B8FF"}
                  strokeOpacity={i === 2 ? 0.95 : 0.4}
                  strokeWidth={i === 2 ? 1.5 : 1}
                />
                <text
                  x={node.x + 38}
                  y={90}
                  textAnchor="middle"
                  fill="#F1F3F7"
                  fontSize="7.6"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 38}
                  y={108}
                  textAnchor="middle"
                  fill="#8E97A8"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  {node.sub}
                </text>
                {i < 3 && (
                  <line
                    x1={node.x + 76}
                    y1={95}
                    x2={node.x + 112}
                    y2={95}
                    stroke="#4169E1"
                    strokeWidth="1.4"
                  />
                )}
              </g>
            ))}
          </svg>
        )}

        {project.visualTheme === "blood-grid" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {["O−", "O+", "A−", "A+", "B−", "B+", "AB−", "AB+"].map((group, idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const x = 44 + col * 94;
              const y = 32 + row * 68;
              const active = group === "O−" || group === "A+";
              return (
                <g key={group}>
                  <rect
                    x={x}
                    y={y}
                    width="78"
                    height="50"
                    rx="4"
                    fill={active ? "#152546" : "#0F172A"}
                    stroke={active ? "#4169E1" : "#91B8FF"}
                    strokeOpacity={active ? 0.95 : 0.28}
                  />
                  <text x={x + 39} y={y + 24} textAnchor="middle" fill="#F1F3F7" fontSize="13" fontFamily="monospace">
                    {group}
                  </text>
                  <text
                    x={x + 39}
                    y={y + 39}
                    textAnchor="middle"
                    fill={active ? "#91B8FF" : "#6D778A"}
                    fontSize="7.2"
                    fontFamily="monospace"
                  >
                    {active ? "LOCKED" : "LEDGER"}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {project.visualTheme === "commercial" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {[
              { x: 24, y: 38, domain: "harithgpc.in" },
              { x: 162, y: 26, domain: "yogna.in" },
              { x: 300, y: 42, domain: "pvmdental.in" },
            ].map((site, i) => (
              <g key={site.domain}>
                <rect
                  x={site.x}
                  y={site.y}
                  width="136"
                  height="118"
                  rx="5"
                  fill={i === 1 ? "#121D34" : "#0F172A"}
                  stroke={i === 1 ? "#4169E1" : "#91B8FF"}
                  strokeOpacity={i === 1 ? 0.8 : 0.35}
                />
                <line x1={site.x} y1={site.y + 22} x2={site.x + 136} y2={site.y + 22} stroke="rgba(255,255,255,0.1)" />
                <text x={site.x + 10} y={site.y + 15} fill="#91B8FF" fontSize="7.6" fontFamily="monospace">
                  {site.domain}
                </text>
                <rect x={site.x + 12} y={site.y + 36} width="72" height="10" rx="2" fill="#2A3A5A" />
                <rect x={site.x + 12} y={site.y + 54} width="112" height="32" rx="2" fill="#17233B" stroke="#91B8FF" strokeOpacity="0.18" />
                <rect x={site.x + 12} y={site.y + 94} width="52" height="12" rx="2" fill="#4169E1" fillOpacity="0.5" />
              </g>
            ))}
          </svg>
        )}

        {project.visualTheme === "routing" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            <path d="M40 140 L150 110 L210 56 L330 62 L418 42" stroke="#4169E1" strokeWidth="2.4" />
            <path d="M40 140 L165 152 L285 130 L418 42" stroke="#91B8FF" strokeOpacity="0.3" strokeDasharray="5 5" strokeWidth="1.2" />
            <circle cx="40" cy="140" r="7" fill="#91B8FF" />
            <circle cx="418" cy="42" r="7" fill="#4169E1" />
            <rect x="210" y="128" width="28" height="22" rx="2" fill="#1A263D" stroke="#91B8FF" strokeOpacity="0.6" />
            <text x="224" y="142" textAnchor="middle" fill="#F1F3F7" fontSize="6.5" fontFamily="monospace">
              YOLO
            </text>
          </svg>
        )}

        {project.visualTheme === "signal" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            <polyline
              points="20,98 62,92 84,126 112,56 140,118 174,88 214,96 244,44 268,144 294,76 328,104 374,90 436,96"
              stroke="#4169E1"
              strokeWidth="2"
            />
            <rect x="232" y="34" width="46" height="122" fill="#4169E1" fillOpacity="0.08" stroke="#91B8FF" strokeOpacity="0.4" strokeDasharray="4 3" />
          </svg>
        )}

        {project.visualTheme === "course" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            <rect x="34" y="38" width="220" height="114" rx="4" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.4" />
            <polygon points="128,76 128,114 162,95" fill="#4169E1" fillOpacity="0.85" />
            {[0, 1, 2, 3].map((idx) => (
              <rect
                key={idx}
                x="276"
                y={38 + idx * 30}
                width="148"
                height="22"
                rx="3"
                fill={idx === 1 ? "#162647" : "#0F172A"}
                stroke={idx === 1 ? "#4169E1" : "#91B8FF"}
                strokeOpacity={idx === 1 ? 0.9 : 0.25}
              />
            ))}
          </svg>
        )}

        {project.visualTheme === "helmet" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {/* Helmet contour schematic */}
            <path
              d="M150 128C150 74 188 38 236 38C284 38 318 72 318 118C318 134 304 146 286 146H226L194 128H150Z"
              fill="#0F172A"
              stroke="#4169E1"
              strokeWidth="1.5"
            />
            <path
              d="M158 96H224C236 96 244 104 244 114V128H158"
              fill="#142342"
              stroke="#91B8FF"
              strokeOpacity="0.65"
            />
            {/* Signal callouts */}
            <line x1="60" y1="68" x2="170" y2="68" stroke="#91B8FF" strokeOpacity="0.45" strokeDasharray="3 3" />
            <text x="58" y="61" fill="#91B8FF" fontSize="8" fontFamily="monospace">
              VOICE NAV
            </text>
            <line x1="316" y1="74" x2="404" y2="74" stroke="#91B8FF" strokeOpacity="0.45" strokeDasharray="3 3" />
            <text x="330" y="66" fill="#F1F3F7" fontSize="8" fontFamily="monospace">
              RASPBERRY PI
            </text>
            <line x1="308" y1="120" x2="404" y2="120" stroke="#4169E1" strokeOpacity="0.7" strokeDasharray="3 3" />
            <text x="330" y="112" fill="#91B8FF" fontSize="8" fontFamily="monospace">
              ON-DEVICE AI
            </text>
          </svg>
        )}

        {project.visualTheme === "circuit" && (
          <svg viewBox="0 0 460 190" className="h-full w-full" fill="none">
            {/* Schematic capture box */}
            <rect x="26" y="42" width="136" height="106" rx="4" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.4" />
            <line x1="48" y1="94" x2="72" y2="94" stroke="#91B8FF" strokeWidth="1.4" />
            <polyline points="72,94 78,82 86,106 94,82 102,106 108,94" stroke="#4169E1" strokeWidth="1.6" />
            <line x1="108" y1="94" x2="140" y2="94" stroke="#91B8FF" strokeWidth="1.4" />
            <text x="94" y="132" textAnchor="middle" fill="#8E97A8" fontSize="7.5" fontFamily="monospace">
              SCHEMATIC IMG
            </text>
            {/* Arrow */}
            <line x1="162" y1="95" x2="196" y2="95" stroke="#4169E1" strokeWidth="1.6" />
            {/* Simulink model box */}
            <rect x="196" y="42" width="110" height="106" rx="4" fill="#142342" stroke="#4169E1" strokeWidth="1.5" />
            <rect x="214" y="64" width="74" height="24" rx="2" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.5" />
            <text x="251" y="79" textAnchor="middle" fill="#F1F3F7" fontSize="7.5" fontFamily="monospace">
              SIMULINK
            </text>
            <rect x="214" y="102" width="74" height="24" rx="2" fill="#0F172A" stroke="#4169E1" strokeOpacity="0.7" />
            <text x="251" y="117" textAnchor="middle" fill="#91B8FF" fontSize="7.2" fontFamily="monospace">
              FAULT INJECT
            </text>
            {/* Waveform out */}
            <line x1="306" y1="95" x2="334" y2="95" stroke="#91B8FF" strokeWidth="1.4" />
            <rect x="334" y="42" width="102" height="106" rx="4" fill="#0F172A" stroke="#91B8FF" strokeOpacity="0.4" />
            <path d="M348 96 Q360 58 372 96 T396 96 T420 96" stroke="#4169E1" strokeWidth="1.8" />
            <text x="385" y="132" textAnchor="middle" fill="#8E97A8" fontSize="7.5" fontFamily="monospace">
              WAVEFORMS
            </text>
          </svg>
        )}
      </div>

      {/* Subtle corner glow */}
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #4169E1, transparent 70%)" }}
        aria-hidden="true"
      />
    </div>
  );
}
