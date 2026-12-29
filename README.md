# THE CANDIDATE — Dharun Thandesh

> *Every résumé tells a story. This one opens a world.*

A cinematic personal portfolio and recruiter-ready engineering dossier for **Dharun Thandesh** — B.E. Computer Science Engineering (AI & ML) student at Easwari Engineering College (SRM Group), Chennai, aspiring AI Systems Engineer, and builder of offline edge AI, automation, and production web systems.

## Highlights

- **Cinematic Opening Sequence (`components/intro/`)**: An ~8-second hybrid short-film intro with layered architectural office dolly (`OfficeScene`), dark-mode Windows 11-inspired **File Explorer** (`This PC › Recruitment › Engineering › Candidates`), animated cursor review, Royal Blue selection highlight on `DHARUN THANDESH`, double-click ripple, and seamless `ScreenPortal` dissolve into the homepage.
- **Accessible & Respectful**: `Skip Intro` button + `Esc` immediately available, muted-by-default sound toggle powered by procedural Web Audio API foley, plays once per browser session (`sessionStorage`), `Replay Intro` action, `prefers-reduced-motion` support, and lightweight mobile sequence.
- **Editorial Narrative Chapters**:
  - `00` Cinematic Title Reveal with real monochrome rim-lit portrait
  - `01` The Person Behind the Code (bio, philosophy, education, focus areas)
  - `02` The Things I've Built (5 featured full-width showcases + 3 archive projects + dedicated `/projects/[slug]` case studies)
  - `03` Inside My Engineering Toolkit (interactive connected-node capability map — zero arbitrary percentage skill bars)
  - `04` The Journey So Far (GSAP ScrollTrigger illuminated timeline with transparent verification flags)
  - `05` The Next Chapter (contact lanes, one-click email copy, links, terminal & replay triggers)
- **Recruiter Mode (`/recruiter`)**: Fast, distraction-free, print/PDF-ready evaluation brief (`@media print` A4 stylesheet).
- **Interactive Utilities**: `Ctrl/Cmd + K` Command Palette and safe predefined-command Developer Terminal (`Ctrl+\`` or footer trigger) with Easter egg commands (`philosophy`, `avera`, `sudo hire`).

## Tech Stack

- **Framework**: Next.js 15 (App Router), TypeScript (strict + `noUncheckedIndexedAccess`), React 19
- **Styling**: Tailwind CSS v4, custom dark obsidian/royal-blue design tokens
- **Typography**: Space Grotesk, Inter, JetBrains Mono via `next/font/google`
- **Motion**: GSAP + ScrollTrigger, Lenis smooth scroll synchronized via `gsap.ticker`
- **Icons**: Lucide React
- **Audio**: Zero-dependency Web Audio API procedural sound engine (`lib/audio.ts`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Customizing Content

All personal data is strictly separated from UI components:

- `data/profile.ts` — Identity, biography, education, CGPA, contact links, opportunity lanes
- `data/projects.ts` — Featured & archive projects, status badges, architectures, challenges, verified links
- `data/skills.ts` — Connected skill nodes, domain descriptions, linked projects
- `data/journey.ts` — Timeline entries, achievements, verification flags
- `lib/assets.ts` — Asset manifest toggling optional pre-rendered video, audio, or PDF files

See [ASSETS_REQUIRED.md](./ASSETS_REQUIRED.md) for optional cinematic media upgrades and entries awaiting confirmation.

## Project Structure

```text
app/
  layout.tsx             # Fonts, metadata, JSON-LD Person schema, providers
  page.tsx               # Experience Mode homepage
  recruiter/page.tsx     # Recruiter Mode / printable résumé dossier
  projects/[slug]/       # Static-generated project case studies
  sitemap.ts, robots.ts, not-found.tsx, error.tsx, loading.tsx
components/
  intro/                 # IntroSequence, OfficeScene, FileExplorer, AnimatedCursor, ScreenPortal
  layout/                # ExperienceContext, SmoothScroll, Navigation, ChapterRail
  sections/              # Hero, About, Projects, Skills, Journey, Contact
  projects/              # ProjectVisual, ProjectCaseStudy
  recruiter/             # RecruiterMode
  terminal/              # DeveloperTerminal
  ui/                    # ChapterHeading, CommandPalette
data/                    # Structured profile, projects, skills, journey data
lib/                     # Asset manifest, Web Audio engine, helpers
public/assets/           # Portrait and optional cinematic/project/audio slots
```

## Deployment

Designed for zero-config deployment on **Vercel**:

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Build command: `npm run build` (auto-detected Next.js App Router).
4. Optional: update `SITE_URL` in `app/layout.tsx` and `app/sitemap.ts` to match your custom domain.
