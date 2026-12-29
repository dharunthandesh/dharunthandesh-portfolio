export interface SkillGroup {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  position: { x: number; y: number }; // 0-100 coordinates on interactive SVG map
  items: string[];
  connectedTo: string[];
  relatedProjects: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    shortLabel: "CORE LANG",
    description: "Foundational languages for systems logic, algorithmic problem solving, and AI scripting.",
    position: { x: 18, y: 28 },
    items: ["Python", "C++", "C", "Java", "JavaScript", "SQL"],
    connectedTo: ["aiml", "backend", "edge"],
    relatedProjects: ["avera", "clearpath-ai", "gridguard-ai"],
  },
  {
    id: "aiml",
    label: "AI / ML & Vision",
    shortLabel: "INTELLIGENCE",
    description: "Applied modeling, computer vision detection, signal ensembles, speech, and grounded retrieval.",
    position: { x: 50, y: 18 },
    items: ["scikit-learn", "pandas", "NumPy", "XGBoost", "TensorFlow/Keras", "YOLO", "Whisper", "OpenCV", "RAG"],
    connectedTo: ["programming", "edge", "backend"],
    relatedProjects: ["avera", "clearpath-ai", "gridguard-ai"],
  },
  {
    id: "edge",
    label: "Edge AI",
    shortLabel: "ON-DEVICE",
    description: "Offline-first inference pipelines quantized and deployed on constrained edge hardware.",
    position: { x: 82, y: 28 },
    items: ["Jetson Orin Nano", "Raspberry Pi", "Suno Sutra Kit", "ONNX", "CTranslate2", "Bhashini", "MedGemma"],
    connectedTo: ["aiml", "programming"],
    relatedProjects: ["avera", "helmet-gpt"],
  },
  {
    id: "backend",
    label: "Backend Systems",
    shortLabel: "SERVICES",
    description: "API design, asynchronous webhooks, workflow automation, and service orchestration.",
    position: { x: 32, y: 58 },
    items: ["FastAPI", "Django", "REST APIs", "Twilio API", "n8n"],
    connectedTo: ["programming", "aiml", "databases", "frontend"],
    relatedProjects: ["weblynk-ai", "clearpath-ai"],
  },
  {
    id: "databases",
    label: "Databases",
    shortLabel: "PERSISTENCE",
    description: "Relational schemas, transactional state locking, and lightweight local persistence.",
    position: { x: 68, y: 58 },
    items: ["PostgreSQL", "Supabase", "SQLite"],
    connectedTo: ["backend", "frontend"],
    relatedProjects: [],
  },
  {
    id: "frontend",
    label: "Frontend & UI",
    shortLabel: "INTERFACE",
    description: "Responsive editorial web systems, dashboards, and client-facing commercial deployments.",
    position: { x: 36, y: 86 },
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
    connectedTo: ["backend", "databases", "tools"],
    relatedProjects: ["commercial-engineering", "yt2course"],
  },
  {
    id: "tools",
    label: "Engineering Tools",
    shortLabel: "WORKFLOW",
    description: "Version control, annotation workflows, experimentation notebooks, and daily developer tooling.",
    position: { x: 70, y: 86 },
    items: ["Git", "GitHub", "VS Code", "Figma", "MATLAB Simulink", "Label Studio", "Google Colab", "Jupyter Notebook"],
    connectedTo: ["frontend", "aiml", "backend"],
    relatedProjects: ["commercial-engineering", "circuit2sim", "gridguard-ai"],
  },
];

