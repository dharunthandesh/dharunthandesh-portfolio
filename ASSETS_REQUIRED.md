# ASSETS_REQUIRED.md

This project ships fully functional with **zero broken asset URLs**, using Dharun Thandesh's real uploaded headshot portrait, procedural Web Audio API sound design, layered architectural CSS/SVG office cinematography, and technical system schematics.

Supplying the optional upgrades below will further elevate visual realism. Update the corresponding flags in `lib/assets.ts` once files are placed inside `public/assets/`.

## Currently Supplied

| Asset | Path | Status | Notes |
| --- | --- | --- | --- |
| Primary Portrait | `public/assets/portrait/dharun-portrait.jpg` | ✅ Included | Real uploaded headshot styled in monochrome with dark radial mask and royal-blue rim lighting. |

## Optional Cinematic Upgrades

| Asset | Expected Path | Format / Spec | Fallback Used Today |
| --- | --- | --- | --- |
| Scene 1–2 Office Arrival Video | `public/assets/cinematic/office-arrival.webm` | 1080p VP9 WebM (~4s, muted, < 3 MB) | Layered architectural CSS/SVG dolly sequence (`OfficeScene.tsx`) |
| Scene 1–2 Safari Fallback Video | `public/assets/cinematic/office-arrival.mp4` | 1080p H.264 MP4 (~4s, muted, < 4 MB) | Same CSS/SVG sequence |
| Office Poster Frame | `public/assets/cinematic/office-poster.webp` | 1920×1080 WebP | CSS/SVG volumetric frame |
| Ambient Office Audio | `public/assets/audio/office-ambience.mp3` | Soft room tone + subtle footsteps | Synthesized Web Audio API foley (`lib/audio.ts`) |
| Dark-Studio Portrait Upgrade | `public/assets/portrait/dharun-portrait.jpg` | High-res vertical headshot (4:5), dark backdrop, rim light | Current uploaded photo with radial dark vignette & monochrome filter |
| Downloadable Résumé PDF | `public/assets/dharun-thandesh-resume.pdf` | Final A4 PDF résumé | Built-in print-styled `/recruiter` dossier (`Print / Save as PDF`) |

## Project Visuals & Links

- **AVERA**: ✅ ₹12,00,000 winning poster cover (`avera-vyoma-poster.jpg`) plus VYOMA evaluation & hardware photos (`avera-vyoma-judging.jpg`, `avera-jetson-hardware.jpg`, `avera-sunosutra-team.jpg`).
- **Achievements / SRM Easwari Student Startup Award**: ✅ Stage & team award photos (`avera-startup-award-chairman.jpg`, `avera-startup-award-team.jpg`, `avera-startup-award-stage.jpg`).
- **Helmet GPT**: ✅ Real prototype & live GPS test photos included (`helmet-gpt-prototype.jpg`, `helmet-gpt-gps-rig.jpg`, `helmet-gpt-gps-screen.jpg`).
- **Circuit2Sim**: ✅ Real KONE Hackathon demo & stage photos included (`circuit2sim-kone-pitch.jpg`, `circuit2sim-kone-stage.jpg`, `circuit2sim-kone-mentor.jpg`).
- **WebLynk AI**: Live demo clip (redacted customer data), architecture diagram, and GitHub link if public.
- **Commercial Engineering**: Desktop/mobile screenshots of `harithgpc.in`, `yogna.in`, and `pvmdental.in`.
- **ClearPath AI & GridGuardAI**: Simulation video / ROC or confusion matrix plots and repository links.

## Journey Entries Pending Confirmation (`data/journey.ts`)

The following items are clearly marked `needsVerification: true` because they did not appear on the uploaded résumé PDF or achievement sheet:

1. **Infosys Springboard AI Internship**: Confirm exact dates, role title, deliverable, and certificate link.
2. **FOSSEE Internship**: Confirm exact dates, track, and open-source submission link.
3. **Front-End Developer Intern – Giggers**: Confirm exact start/end dates (role & Figma UI/UX scope are verified).
