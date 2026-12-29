export interface JourneyEntry {
  id: string;
  period: string;
  kind: "Milestone" | "Experience" | "Achievement" | "Education" | "Startup";
  title: string;
  organization: string;
  summary: string;
  details: string[];
  needsVerification?: boolean;
  verificationNote?: string;
  photo?: string;
  photoAlt?: string;
  photoCaption?: string;
}

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: "srm-startup-award",
    period: "2026",
    kind: "Startup",
    title: "SRM Easwari Student Startup Award",
    organization: "Team AVERA · Easwari Startup Peravai – Brand Experience",
    summary:
      "Honored with the SRM Easwari Student Startup Award presented by the Chairman at Easwari Startup Peravai – Brand Experience, recognizing Team AVERA’s vision and momentum as second-year student builders following the September VYOMA win.",
    details: [
      "Presented by the Chairman alongside fellow startup entrepreneurs and creators.",
      "Organized as part of Easwari Startup Peravai – Brand Experience (R Shivakumar Research and Innovation Foundation).",
    ],
    photo: "/assets/projects/avera-startup-award-chairman.jpg",
    photoAlt: "Team AVERA receiving the SRM Easwari Student Startup Award from the Chairman",
    photoCaption: "SRM Easwari Student Startup Award · Easwari Startup Peravai – Brand Experience",
  },
  {
    id: "coers-iitm",
    period: "Jul 2026 – Present",
    kind: "Experience",
    title: "Data Annotation Intern",
    organization: "Centre of Excellence for Road Safety (CoERS), IIT Madras",
    summary:
      "Working on data annotation using the YOLO framework and Label Studio to support computer-vision model development and object detection workflows.",
    details: [
      "Annotate and label datasets using the YOLO framework and Label Studio to support AI/ML object-detection pipelines.",
      "Attended a CoERS workshop on AI trends and practical computer-vision tooling.",
    ],
  },
  {
    id: "giggers-intern",
    period: "Internship",
    kind: "Experience",
    title: "Front-End Developer Intern",
    organization: "Giggers",
    summary:
      "Worked on UI/UX design and front-end development, creating user-friendly interfaces and designing application layouts in Figma.",
    details: [
      "Designed structured, user-friendly application layouts using Figma.",
      "Translated UI/UX specifications into responsive front-end interfaces.",
    ],
  },
  {
    id: "vyoma-2026",
    period: "2026",
    kind: "Achievement",
    title: "First Prize Winner — VYOMA Innovation Challenge ’26 (₹12 Lakh)",
    organization: "Team AVERA · Bhashini, Current AI & Kalpa Impact",
    summary:
      "Secured First Prize and a ₹12 lakh cash prize at the VYOMA Innovation Challenge finale (IIIT-Delhi, Sep 2026) for AVERA, an offline voice-enabled healthcare assistant built on NVIDIA Jetson Orin Nano, Suno Sutra Kit, and Bhashini language technology. Recognized in national press coverage.",
    details: [
      "Cash prize: ₹12 lakh — First Prize Winner at VYOMA Innovation Challenge ’26.",
      "Conducted in collaboration with Bhashini, Current AI, and Kalpa Impact.",
      "Recognized in national press coverage for offline rural healthcare AI innovation.",
    ],
  },
  {
    id: "vishwakarma-awards",
    period: "2026",
    kind: "Achievement",
    title: "Stage 4 / National Semi-Finalist (Top 10) — Vishwakarma Awards",
    organization: "Helmet GPT · 1,000+ Teams",
    summary:
      "Selected among 1,000+ competing teams and advanced to the Top 10 with Helmet GPT, a Raspberry Pi-powered smart helmet assistant.",
    details: [
      "Voice-based navigation, music, and weather assistance using on-device AI and speech processing.",
    ],
  },
  {
    id: "kone-elevate",
    period: "2026",
    kind: "Achievement",
    title: "National Top 30 — KONE Elevate Challenge",
    organization: "Circuit2Sim · 1,000+ Teams",
    summary:
      "Ranked among the National Top 30 out of 1,000+ teams with Circuit2Sim, an AI-based schematic-to-MATLAB Simulink simulation platform.",
    details: [
      "Automated component detection, circuit validation, fault injection, and waveform monitoring.",
    ],
  },
  {
    id: "origin-2026",
    period: "2026",
    kind: "Achievement",
    title: "Runner-up — ORIGIN 2026 National Hackathon",
    organization: "SIMATS",
    summary:
      "Developed and presented an applied AI solution alongside a cross-functional student engineering team under hackathon constraints.",
    details: [
      "Rapid prototyping, live technical presentation, and collaborative system delivery.",
    ],
  },
  {
    id: "commercial-work",
    period: "2025 – 2026",
    kind: "Experience",
    title: "Freelance Web Developer",
    organization: "Independent Client Work",
    summary:
      "Designed, built, and deployed responsive production websites for clients in pest control, corporate hygiene, and dental healthcare.",
    details: [
      "harithgpc.in — Harith Garden & Pest Clinic (product catalogue, enquiry list, WhatsApp enquiries, client sign-in, pest library).",
      "yogna.in — YOGNA Corporate Hygiene Solutions (categorised product catalogue & enquiry list).",
      "pvmdental.in — PVM Dental Clinic, Madurai (service pages, gallery, patient reviews & WhatsApp booking).",
    ],
  },
  {
    id: "hackathons-dsa",
    period: "2025 – 2026",
    kind: "Milestone",
    title: "30+ Hackathons (7+ National Finalists) & 15+ Certificates",
    organization: "Independent Engineering Practice",
    summary:
      "Competed across 30+ hackathons including 7+ national-level finalist appearances, earned 15+ certificates, and solved 120+ LeetCode problems.",
    details: [
      "Shipped working prototypes across Edge AI, Computer Vision, Automation, and Healthcare.",
      "Built and launched YT2Course (yt2course.com) for distraction-free playlist learning.",
    ],
  },
  {
    id: "eec-start",
    period: "2025 – 2029",
    kind: "Education",
    title: "B.E. Computer Science Engineering (AI & ML)",
    organization: "Easwari Engineering College (SRM Group), Chennai",
    summary:
      "Maintaining a 9.32 / 10 CGPA while pursuing applied AI systems, software engineering, and startup building.",
    details: [
      "Class XII: 94.3% (566/600), May 2025.",
      "Class X: 96.2% (481/500), May 2023.",
    ],
  },
  {
    id: "infosys-springboard",
    period: "Date TBD",
    kind: "Experience",
    title: "Infosys Springboard AI Internship",
    organization: "Infosys Springboard",
    summary:
      "Placeholder entry requested for portfolio archive. Exact cohort dates, project deliverable, and certificate link to be confirmed.",
    details: [
      "Pending verification of internship duration, role title, and final project summary.",
    ],
    needsVerification: true,
    verificationNote: "Not listed on the current uploaded résumé PDF. Update data/journey.ts with verified dates and certificate details.",
  },
  {
    id: "fossee-internship",
    period: "Date TBD",
    kind: "Experience",
    title: "FOSSEE Internship",
    organization: "FOSSEE (Free/Libre and Open Source Software for Education)",
    summary:
      "Placeholder entry requested for portfolio archive. Exact term, track, and contribution summary to be confirmed.",
    details: [
      "Pending verification of internship dates, mentor/track, and open-source submission link.",
    ],
    needsVerification: true,
    verificationNote: "Not listed on the current uploaded résumé PDF. Update data/journey.ts with verified dates and contribution links.",
  },
];

