export type ProjectStatus =
  | "Production Deployment"
  | "Prototype · Competition Winner"
  | "Prototype · Tested"
  | "Active Build"
  | "Architecture / Prototype"
  | "Concept / Prototype";

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  featured: boolean;
  category: string;
  status: ProjectStatus;
  year: string;
  positioning: string;
  problem: string;
  solution: string;
  techStack: string[];
  challenges: string[];
  architecture: ArchitectureNode[];
  achievements: string[];
  links: Array<{ label: string; url: string }>;
  visualTheme: "edge-voice" | "crisis-graph" | "automation-flow" | "blood-grid" | "commercial" | "routing" | "signal" | "course" | "helmet" | "circuit";
  coverImage?: string;
  coverAlt?: string;
  coverCaption?: string;
  coverPosition?: string;
  coverFit?: "cover" | "contain";
  gallery?: ProjectGalleryItem[];
  verificationNote?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "avera",
    index: "01",
    title: "AVERA",
    subtitle: "AI-Powered Offline Voice Healthcare Assistant",
    featured: true,
    category: "Edge AI · Healthcare",
    status: "Prototype · Competition Winner",
    year: "2026",
    positioning:
      "Offline, voice-enabled clinical support assistant built with NVIDIA Jetson Orin Nano, the Suno Sutra Kit, and Bhashini language technology to support rural healthcare workers.",
    problem:
      "Frontline maternal and rural healthcare workers frequently operate in areas without reliable internet connectivity, while facing literacy barriers and multilingual communication demands during critical triage decisions.",
    solution:
      "Built an edge-hosted, speech-in/speech-out healthcare assistant running locally on NVIDIA Jetson Orin Nano with the Suno Sutra Kit. The pipeline integrates Bhashini language technology with on-device medical reasoning so triage guidance operates without cloud dependency.",
    techStack: [
      "Python",
      "NVIDIA Jetson Orin Nano",
      "Suno Sutra Kit",
      "Edge AI",
      "Bhashini",
      "MedGemma",
      "ONNX",
      "CTranslate2",
    ],
    challenges: [
      "Fitting speech recognition, reasoning, and speech synthesis within strict edge memory and thermal envelopes on Jetson Orin Nano.",
      "Designing voice-first interaction loops suitable for noisy field environments and varied regional phrasing.",
      "Maintaining deterministic, structured guidance without requiring cloud fallback during offline operation.",
    ],
    architecture: [
      { id: "mic", label: "Regional Voice Input", detail: "Suno Sutra Kit field capture" },
      { id: "asr", label: "Speech Layer (Bhashini / ASR)", detail: "Optimized multilingual inference" },
      { id: "llm", label: "On-Device Reasoning", detail: "MedGemma via ONNX / CTranslate2" },
      { id: "tts", label: "Spoken Clinical Guidance", detail: "Offline triage & maternal protocols" },
    ],
    achievements: [
      "First Prize Winner — VYOMA Innovation Challenge ’26 (IIIT-Delhi, Sep 2026), securing ₹12 lakh cash prize.",
      "Challenge conducted by Digital India BHASHINI Division (MeitY) in collaboration with Current AI and Kalpa Impact.",
      "Featured in national press coverage including PIB, DD News, and Bhashini official releases; co-building at averaofficial.in.",
    ],
    links: [
      { label: "AVERA Official Site", url: "https://averaofficial.in" },
    ],
    visualTheme: "edge-voice",
    coverImage: "/assets/projects/avera-vyoma-poster.jpg",
    coverAlt: "Official announcement poster for Team Sahyak Mitra AVERA winning ₹12,00,000 at VYOMA Innovation Challenge",
    coverCaption: "VYOMA Innovation Challenge ’26 · First Prize (₹12,00,000)",
    coverFit: "contain",
    gallery: [
      {
        src: "/assets/projects/avera-vyoma-judging.jpg",
        alt: "Team AVERA demonstrating hardware prototype to evaluators at the VYOMA Innovation Challenge finale",
        caption: "Live evaluation demo at the VYOMA Innovation Challenge finale (IIIT-Delhi)",
      },
      {
        src: "/assets/projects/avera-jetson-hardware.jpg",
        alt: "NVIDIA Jetson Orin Nano developer kit wired for offline inference testing",
        caption: "On-device inference hardware: NVIDIA Jetson Orin Nano setup",
      },
      {
        src: "/assets/projects/avera-sunosutra-team.jpg",
        alt: "Team AVERA standing together holding the handheld Suno Sutra Kit",
        caption: "Team AVERA with the open-source handheld Suno Sutra Kit",
      },
    ],
    verificationNote:
      "Latency benchmarks on final field hardware are pending public release.",
  },
  {
    slug: "helmet-gpt",
    index: "02",
    title: "Helmet GPT",
    subtitle: "AI-Powered Smart Helmet Assistant",
    featured: true,
    category: "Edge AI · Embedded Systems",
    status: "Prototype · Competition Winner",
    year: "2026",
    positioning:
      "Raspberry Pi-powered smart helmet integrating voice-based navigation, music, and weather assistance using on-device AI and speech processing.",
    problem:
      "Riders need eyes-on-the-road access to navigation cues, weather updates, and audio controls without glancing down at smartphone screens.",
    solution:
      "Engineered a Raspberry Pi embedded smart helmet combining on-device AI and speech processing for hands-free voice interaction covering turn-by-turn navigation, music control, and real-time weather assistance.",
    techStack: [
      "Raspberry Pi",
      "Python",
      "Edge AI",
      "Speech Processing",
      "Voice UI",
      "Embedded Systems",
    ],
    challenges: [
      "Handling ambient wind and road noise reliably during on-device speech recognition.",
      "Keeping response latency low within Raspberry Pi compute and battery constraints.",
      "Designing concise spoken responses so riders stay focused on traffic.",
    ],
    architecture: [
      { id: "mic", label: "Helmet Mic Array", detail: "Voice command capture" },
      { id: "asr", label: "On-Device Speech Layer", detail: "Local wake & intent recognition" },
      { id: "pi", label: "Raspberry Pi Core", detail: "Navigation, music & weather engine" },
      { id: "audio", label: "Hands-Free Audio Out", detail: "Concise rider feedback" },
    ],
    achievements: [
      "Vishwakarma Awards — Stage 4 / National Semi-Finalist.",
      "Selected among 1,000+ teams and advanced to the Top 10.",
      "Hardware GPS verification logged 59/59 valid readings across 8 locked satellites over Raspberry Pi UART.",
    ],
    links: [],
    visualTheme: "helmet",
    coverImage: "/assets/projects/helmet-gpt-prototype.jpg",
    coverAlt: "Helmet GPT physical prototype mounted with Raspberry Pi, camera, speaker, and GPS module",
    coverCaption: "Physical Prototype · Raspberry Pi + GPS + Voice Hardware",
    coverPosition: "object-center",
    gallery: [
      {
        src: "/assets/projects/helmet-gpt-gps-rig.jpg",
        alt: "Raspberry Pi wired to GPS receiver positioned near window for satellite lock testing",
        caption: "Raspberry Pi UART + GPS receiver bench test",
      },
      {
        src: "/assets/projects/helmet-gpt-gps-screen.jpg",
        alt: "Live GPS Connected test dashboard displaying 8 satellites and 59/59 valid readings",
        caption: "Live test results: 8 satellites locked, 59/59 valid GPS readings",
      },
    ],
  },
  {
    slug: "circuit2sim",
    index: "03",
    title: "Circuit2Sim",
    subtitle: "AI-Based Circuit-to-Simulation Platform",
    featured: true,
    category: "Computer Vision · Engineering AI",
    status: "Prototype · Tested",
    year: "2026",
    positioning:
      "AI-powered platform converting circuit schematic images into editable MATLAB Simulink models with automated component detection, circuit validation, fault injection, and waveform monitoring.",
    problem:
      "Manually redrawing circuit schematics into simulation tools is slow, error-prone, and creates friction when students or engineers want to test faults and inspect waveforms quickly.",
    solution:
      "Developed an end-to-end schematic-to-simulation pipeline that detects circuit components from images, generates editable MATLAB Simulink models, validates topology, supports fault injection, and monitors output waveforms.",
    techStack: [
      "Python",
      "Computer Vision",
      "MATLAB Simulink",
      "Object Detection",
      "Circuit Validation",
      "Fault Injection",
    ],
    challenges: [
      "Translating diverse hand-drawn or raster schematic symbols and wire junctions into clean netlists.",
      "Mapping detected topology accurately into editable MATLAB Simulink block graphs.",
      "Automating validation checks and fault-injection hooks without breaking simulation stability.",
    ],
    architecture: [
      { id: "img", label: "Schematic Image Input", detail: "Captured or uploaded circuit diagram" },
      { id: "det", label: "Component Detection", detail: "Symbol & connection recognition" },
      { id: "sim", label: "Simulink Generation", detail: "Editable MATLAB Simulink model" },
      { id: "wave", label: "Faults & Waveforms", detail: "Validation, injection & monitoring" },
    ],
    achievements: [
      "KONE Elevate Challenge — National Top 30 among 1,000+ teams.",
    ],
    links: [],
    visualTheme: "circuit",
    coverImage: "/assets/projects/circuit2sim-kone-pitch.jpg",
    coverAlt: "Team presenting Circuit2Sim live at the KONE Elevate Challenge evaluation table",
    coverCaption: "KONE Elevate Challenge · Live Jury Evaluation",
    coverPosition: "object-[50%_25%]",
    gallery: [
      {
        src: "/assets/projects/circuit2sim-kone-stage.jpg",
        alt: "Team standing in front of KONE Hackathon banner at Easwari Engineering College",
        caption: "KONE Hackathon at Easwari Engineering College (24–25 Sep 2026)",
      },
      {
        src: "/assets/projects/circuit2sim-kone-mentor.jpg",
        alt: "Team demonstrating Circuit2Sim software workflow to mentor during hackathon",
        caption: "Live prototype walkthrough during mentor review",
      },
    ],
  },
  {
    slug: "weblynk-ai",
    index: "04",
    title: "WebLynk AI",
    subtitle: "Autonomous Business Communication & Workflow Automation",
    featured: true,
    category: "Automation · Backend Systems",
    status: "Active Build",
    year: "2025 – 2026",
    positioning:
      "WhatsApp chatbot and voice-call appointment booking platform built to automate routine customer enquiries and scheduling for local businesses.",
    problem:
      "Small clinics, service providers, and local businesses lose leads when incoming WhatsApp enquiries and phone calls go unanswered outside operating hours.",
    solution:
      "Engineered an automated messaging and voice-call booking workflow combining webhook-driven backend APIs, Twilio voice/messaging integration, and n8n workflow orchestration to qualify enquiries and schedule appointments.",
    techStack: ["Python", "Django", "FastAPI", "JavaScript", "Twilio API", "n8n", "REST APIs"],
    challenges: [
      "Handling asynchronous webhook retries and out-of-order conversation events reliably.",
      "Keeping conversational prompts grounded to real business services, timings, and booking slots.",
      "Designing graceful handoff paths when callers need direct human staff assistance.",
    ],
    architecture: [
      { id: "channel", label: "WhatsApp / Voice Entry", detail: "Customer enquiry via Twilio API" },
      { id: "orch", label: "Webhook & Workflow Core", detail: "Django / FastAPI + n8n flows" },
      { id: "intent", label: "Dialogue & Slot Engine", detail: "Enquiry classification & booking" },
      { id: "confirm", label: "Confirmation & CRM Sync", detail: "Automated reply & staff alert" },
    ],
    achievements: [
      "Developed end-to-end WhatsApp and voice-call appointment booking workflow.",
    ],
    links: [],
    visualTheme: "automation-flow",
    verificationNote:
      "No client adoption counts or conversion metrics claimed until verified case-study data is added.",
  },
  {
    slug: "commercial-engineering",
    index: "05",
    title: "Commercial Engineering",
    subtitle: "Production Client Websites & Business Systems",
    featured: true,
    category: "Freelance · Production Web",
    status: "Production Deployment",
    year: "2025 – 2026",
    positioning:
      "End-to-end responsive websites engineered and shipped for real businesses in pest control, corporate hygiene supplies, and dental healthcare.",
    problem:
      "Regional businesses needed clear, fast, mobile-first digital storefronts with structured product catalogues and frictionless WhatsApp enquiry flows rather than generic static brochures.",
    solution:
      "Designed, built, and launched three dedicated production web platforms: harithgpc.in (Harith Garden & Pest Clinic), yogna.in (YOGNA Corporate Hygiene Solutions), and pvmdental.in (PVM Dental Clinic, Madurai).",
    techStack: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Responsive UI"],
    challenges: [
      "Translating large physical product catalogues into intuitive category navigation on mobile screens.",
      "Integrating lightweight enquiry lists and direct WhatsApp handoff without backend bloat.",
      "Balancing clean brand presentation with fast page loads on varied mobile networks.",
    ],
    architecture: [
      { id: "harith", label: "harithgpc.in", detail: "Catalogue, enquiry list, sign-in & pest library" },
      { id: "yogna", label: "yogna.in", detail: "Categorised corporate hygiene product catalogue" },
      { id: "pvm", label: "pvmdental.in", detail: "Service pages, gallery, reviews & WhatsApp booking" },
    ],
    achievements: [
      "Delivered 3 live commercial websites across healthcare, pest control, and corporate hygiene sectors.",
    ],
    links: [
      { label: "harithgpc.in", url: "https://harithgpc.in" },
      { label: "yogna.in", url: "https://yogna.in" },
      { label: "pvmdental.in", url: "https://pvmdental.in" },
    ],
    visualTheme: "commercial",
  },
  // ARCHIVE PROJECTS
  {
    slug: "clearpath-ai",
    index: "06",
    title: "ClearPath AI",
    subtitle: "Emergency Vehicle Obstruction Detection & Dynamic Routing",
    featured: false,
    category: "Computer Vision · Graph Algorithms",
    status: "Prototype · Tested",
    year: "2026",
    positioning:
      "Road-obstruction detection and dynamic pathfinding system combining YOLOv8/OpenCV with Dijkstra/A* routing for emergency response simulation.",
    problem:
      "Static navigation routes fail to account for sudden road obstructions that stall emergency vehicles in congested corridors.",
    solution:
      "Paired visual obstruction detection with weighted graph routing exposed through a FastAPI service to recalculate faster paths in simulated environments.",
    techStack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "Dijkstra / A*"],
    challenges: [
      "Mapping bounding-box detections reliably into dynamic road-edge cost penalties.",
      "Balancing inference frame budget with responsive route recomputation.",
    ],
    architecture: [
      { id: "cam", label: "Traffic Frame Input", detail: "OpenCV video stream" },
      { id: "yolo", label: "YOLOv8 Detection", detail: "Obstruction localization" },
      { id: "graph", label: "Dynamic Graph Update", detail: "Weighted Dijkstra / A*" },
      { id: "api", label: "FastAPI Route Service", detail: "Updated path response" },
    ],
    achievements: [
      "Reduced response time by ~35% in simulated project tests.",
    ],
    links: [],
    visualTheme: "routing",
  },
  {
    slug: "gridguard-ai",
    index: "07",
    title: "GridGuardAI",
    subtitle: "Predictive Electrical Fault Detection",
    featured: false,
    category: "Time-Series ML · Energy",
    status: "Prototype · Tested",
    year: "2025 – 2026",
    positioning:
      "Fault-detection pipeline using engineered time-series signal features and ensemble ML models for predictive electrical anomaly identification.",
    problem:
      "Unnoticed electrical anomalies escalate into downtime and equipment failures before reactive threshold alarms trigger.",
    solution:
      "Extracted statistical and signal-domain features with SciPy and combined scikit-learn, XGBoost, and TensorFlow/Keras models in an evaluation pipeline.",
    techStack: ["Python", "scikit-learn", "XGBoost", "TensorFlow / Keras", "SciPy"],
    challenges: [
      "Engineering noise-resilient features from non-stationary electrical time-series signals.",
      "Tuning ensemble decision boundaries to reduce false-positive maintenance alerts.",
    ],
    architecture: [
      { id: "sig", label: "Signal Streams", detail: "Electrical time-series inputs" },
      { id: "feat", label: "SciPy Feature Pipeline", detail: "Windowed statistical descriptors" },
      { id: "ens", label: "Ensemble Classifiers", detail: "XGBoost + scikit-learn + Keras" },
      { id: "alert", label: "Fault Classification", detail: "Predictive anomaly flags" },
    ],
    achievements: [
      "Achieved 91% detection accuracy in controlled project testing.",
    ],
    links: [],
    visualTheme: "signal",
  },
  {
    slug: "yt2course",
    index: "08",
    title: "YT2Course",
    subtitle: "YouTube Playlist to Structured Course Dashboard",
    featured: false,
    category: "Productivity · Full-Stack",
    status: "Production Deployment",
    year: "2025 – 2026",
    positioning:
      "Web tool converting public YouTube playlists into distraction-free structured courses with progress tracking, timestamped notes, AI summaries, and certificates.",
    problem:
      "Self-learners studying long YouTube playlists lose focus to algorithmic distractions and lack structured progress checkpoints or consolidated notes.",
    solution:
      "Built a dedicated course dashboard wrapper that ingests playlists, organizes lessons, tracks completion, supports timestamped notes, and generates completion certificates.",
    techStack: ["Python", "Django", "FastAPI", "JavaScript", "Next.js", "AI Summaries"],
    challenges: [
      "Preserving accurate playback state and timestamp-linked notes across long playlists.",
      "Designing a calm study interface stripped of video-feed distractions.",
    ],
    architecture: [
      { id: "pl", label: "Playlist Ingestion", detail: "Public YouTube playlist metadata" },
      { id: "dash", label: "Course Workspace", detail: "Ordered modules & progress tracking" },
      { id: "notes", label: "Notes & Summaries", detail: "Timestamped notes & AI overview" },
      { id: "cert", label: "Completion Certificate", detail: "Issued after module progress" },
    ],
    achievements: [
      "Shipped live web application accessible at yt2course.com.",
    ],
    links: [
      { label: "yt2course.com", url: "https://yt2course.com" },
    ],
    visualTheme: "course",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

