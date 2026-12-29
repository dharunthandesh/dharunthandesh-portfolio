export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  experienceTitle: string;
  tagline: string;
  roleLine: string;
  statement: string;
  location: string;
  locationShort: string;
  timezone: string;
  email: string;
  phone: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  portfolioUrl: string;
  availability: string;
  summary: string;
  biography: string[];
  philosophy: string;
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    cgpa: string;
    secondary: string[];
  };
  interests: string[];
  languages: string[];
  highlights: Array<{ label: string; value: string; note?: string }>;
  opportunityLanes: Array<{ title: string; description: string }>;
}

export const PROFILE: ProfileConfig = {
  name: "Dharun Thandesh",
  firstName: "DHARUN",
  lastName: "THANDESH.",
  monogram: "DT.",
  experienceTitle: "THE CANDIDATE",
  tagline: "Every résumé tells a story. This one opens a world.",
  roleLine: "AI & Software Engineer in the making.",
  statement: "I build intelligent systems that solve problems beyond the screen.",
  location: "Chennai, Tamil Nadu, India",
  locationShort: "Chennai, India",
  timezone: "IST (UTC+05:30)",
  email: "dharunthandesh4@gmail.com",
  phone: "+91 8825642045",
  github: "https://github.com/dharunthandesh",
  githubHandle: "github.com/dharunthandesh",
  linkedin: "https://www.linkedin.com/in/dharun-thandesh-429ab9375/",
  linkedinHandle: "linkedin.com/in/dharun-thandesh-429ab9375",
  portfolioUrl: "https://portfolio-dt-three.vercel.app",
  availability: "Open to AI/ML, Software Engineering & Startup Internships",
  summary:
    "Second-year B.E. Computer Science Engineering (AI & ML) student at Easwari Engineering College (SRM Group) with a 9.32/10 CGPA and hands-on experience shipping applied AI prototypes, edge-AI healthcare systems, and commercial client websites. Data Annotation Intern at CoERS, IIT Madras and Front-End Developer Intern at Giggers. Recipient of the SRM Easwari Student Startup Award (Team AVERA), First Prize Winner of the VYOMA Innovation Challenge ’26 (₹12 lakh), Vishwakarma Awards Stage 4 National Semi-Finalist (Top 10 among 1,000+ teams), and KONE Elevate Challenge National Top 30.",
  biography: [
    "I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Easwari Engineering College (SRM Group) in Chennai. My work sits at the intersection of applied machine learning, backend engineering, edge AI hardware, and pragmatic product delivery.",
    "Whether designing an offline-first clinical assistant running on a Jetson Orin Nano for rural healthcare workers, annotating computer-vision datasets at IIT Madras CoERS, or shipping production web systems for real businesses, I care about systems that operate reliably under real-world constraints.",
    "I learn fastest by building under pressure—competing across 30+ hackathons (7+ national-level finalist appearances), earning 15+ certifications, solving 120+ algorithmic problems on LeetCode, and translating research concepts into working software."
  ],
  philosophy:
    "Models are impressive on slides. Engineering begins when connectivity drops, latency matters, inputs are messy, and someone real depends on the output.",
  education: {
    degree: "B.E. Computer Science Engineering (Artificial Intelligence & Machine Learning)",
    institution: "Easwari Engineering College (SRM Group)",
    location: "Chennai, Tamil Nadu, India",
    period: "2025 – 2029",
    cgpa: "9.32 / 10",
    secondary: [
      "Class XII — 94.3% (566/600), May 2025",
      "Class X — 96.2% (481/500), May 2023",
    ],
  },
  interests: [
    "Applied AI Systems",
    "Edge AI & Offline Inference",
    "Computer Vision",
    "Backend Architecture",
    "Workflow Automation",
    "Real-World Product Engineering",
  ],
  languages: ["English", "Tamil", "Hindi"],
  highlights: [
    { label: "CGPA", value: "9.32 / 10", note: "B.E. CSE (AI & ML)" },
    { label: "Hackathons", value: "30+", note: "7+ national finalists" },
    { label: "VYOMA ’26", value: "₹12 Lakh", note: "First Prize · Team AVERA" },
    { label: "Certificates", value: "15+", note: "Verified credentials" },
  ],
  opportunityLanes: [
    {
      title: "Internship Opportunities",
      description:
        "AI/ML engineering, backend systems, computer vision, or full-stack software engineering internships.",
    },
    {
      title: "Engineering Collaborations",
      description:
        "Research prototypes, open-source initiatives, hackathon teams, and applied edge-AI projects.",
    },
    {
      title: "Startup Opportunities",
      description:
        "Early-stage technical building, MVP engineering, intelligent workflow automation, and founder collaborations.",
    },
  ],
};

