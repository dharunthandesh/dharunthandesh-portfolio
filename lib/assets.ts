export interface AssetEntry {
  id: string;
  label: string;
  path: string;
  available: boolean;
  fallback: string;
  notes: string;
}

/**
 * Central manifest of cinematic, portrait, project, and audio assets.
 * Toggle `available: true` once optional pre-rendered video/3D assets are added
 * to `public/assets/...`.
 */
export const ASSET_MANIFEST = {
  portraitPrimary: {
    id: "portraitPrimary",
    label: "Dharun Thandesh Portrait",
    path: "/assets/portrait/dharun-portrait.jpg",
    available: true,
    fallback: "Monogram frame placeholder",
    notes:
      "Using Dharun's provided headshot styled with monochrome contrast, dark radial mask, and royal-blue rim lighting. Can be replaced with a dedicated dark-studio portrait later.",
  },
  officeArrivalWebm: {
    id: "officeArrivalWebm",
    label: "Scene 1 — Office Arrival Video (WebM)",
    path: "/assets/cinematic/office-arrival.webm",
    available: false,
    fallback: "Layered architectural CSS/SVG office dolly sequence",
    notes: "Optional 1080p/4K WebM (VP9) loop/clip of recruiter approaching workstation (0–4s).",
  },
  officeArrivalMp4: {
    id: "officeArrivalMp4",
    label: "Scene 1 — Office Arrival Video (MP4 Fallback)",
    path: "/assets/cinematic/office-arrival.mp4",
    available: false,
    fallback: "Layered architectural CSS/SVG office dolly sequence",
    notes: "Optional H.264 MP4 fallback for Safari/iOS.",
  },
  officePoster: {
    id: "officePoster",
    label: "Scene 1 — Office Still Poster",
    path: "/assets/cinematic/office-poster.webp",
    available: false,
    fallback: "CSS/SVG volumetric office frame",
    notes: "Optional high-resolution poster frame shown before video playback.",
  },
  ambientAudio: {
    id: "ambientAudio",
    label: "Office Ambient Soundscape",
    path: "/assets/audio/office-ambience.mp3",
    available: false,
    fallback: "Synthesized Web Audio API room tone, footsteps & click foley",
    notes: "Optional mastered ambience track; muted by default.",
  },
  resumePdf: {
    id: "resumePdf",
    label: "Downloadable Static Résumé PDF",
    path: "/assets/dharun-thandesh-resume.pdf",
    available: false,
    fallback: "Printable Recruiter Mode dossier (/recruiter)",
    notes: "Place final exported PDF at public/assets/dharun-thandesh-resume.pdf for direct download.",
  },
} satisfies Record<string, AssetEntry>;
