export type Project = {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  stack: string[];
  githubUrl: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  description: string;
};

export type SkillGroup = {
  id: string;
  pillar: string;
  subtitle: string;
  skills: { name: string; tags: string[] }[];
};

export const projects: Project[] = [
  {
    id: "nasa-space-apps",
    title: "NASA Space Apps",
    category: "Earth Observation & Web",
    tagline: "Resilient crop-rotation & agricultural decision-support tool.",
    description:
      "Built for the 2026 NASA Space Apps Challenge (Peshawar), combining NASA Earth observation datasets (SMAP, ECOSTRESS, GPM, and Landsat) with local agricultural indicators to help farmers optimize water and soil health.",
    stack: ["Next.js", "TypeScript", "NASA Earthdata", "Geospatial"],
    githubUrl: "https://github.com/hammad-kahn1/NASA_Space_Apps_Challenge",
  },
  {
    id: "urbanpulse-ai",
    title: "UrbanPulse AI",
    category: "AI / TypeScript",
    tagline: "AI-driven urban intelligence & analytics platform.",
    description:
      "A modern TypeScript web application leveraging AI workflows to surface actionable urban insights, real-time monitoring, and clean data-driven decision support.",
    stack: ["TypeScript", "Next.js", "React", "AI"],
    githubUrl: "https://github.com/hammad-kahn1/UrbanPulse-AI",
  },
  {
    id: "tailor-saas",
    title: "Tailor SaaS",
    category: "Full-Stack SaaS",
    tagline: "End-to-end operations platform for tailoring businesses.",
    description:
      "A SaaS web application built in JavaScript for managing custom garment orders, client measurements, workflow stages, and business operations.",
    stack: ["JavaScript", "React", "Node.js", "SaaS"],
    githubUrl: "https://github.com/hammad-kahn1/Tailor-SAAS",
  },
  {
    id: "all-in-one-management",
    title: "All-in-One System",
    category: "Python / Systems",
    tagline: "Unified management & automation suite.",
    description:
      "A Python-powered management system designed to centralize operational workflows, record keeping, and administrative tasks in a single interface.",
    stack: ["Python", "Automation", "Backend"],
    githubUrl: "https://github.com/hammad-kahn1/All-in-one-management-system",
  },
  {
    id: "qr-attendance",
    title: "QR Attendance",
    category: "Web App",
    tagline: "Fast, contactless QR-based attendance tracking.",
    description:
      "A JavaScript attendance management system using dynamic QR codes for instant check-ins, automated logging, and streamlined reporting.",
    stack: ["JavaScript", "QR Code", "Web"],
    githubUrl: "https://github.com/hammad-kahn1/QR-Attendance-System",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "software-engineering",
    role: "Software Engineering Student",
    description:
      "Developing a foundation in software engineering, computer science and problem-solving.",
  },
  {
    id: "independent-developer",
    role: "Independent Developer",
    description:
      "Building full-stack applications, practical tools and thoughtful digital experiences.",
  },
  {
    id: "ai-creative-technology",
    role: "AI & Creative Technology",
    description:
      "Exploring AI, machine learning and intelligent applications through hands-on projects.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    pillar: "Frontend & Creative Engineering",
    subtitle: "Responsive interfaces, considered interaction and frame-perfect motion.",
    skills: [
      { name: "React / Next.js / Astro", tags: ["React 19", "Next.js", "Astro", "State Machines"] },
      { name: "TypeScript & JavaScript", tags: ["Strict Typing", "Generics", "Async Iterators"] },
      { name: "Motion & Interaction", tags: ["Framer Motion", "Scroll Animation", "SVG"] },
      { name: "Modern CSS & Tailwind", tags: ["Design Tokens", "CSS Variables", "Accessibility"] },
    ],
  },
  {
    id: "backend",
    pillar: "Backend Systems & APIs",
    subtitle: "Server architecture, data modeling and real-time transport.",
    skills: [
      { name: "Node.js & Express / Fastify", tags: ["REST", "JWT", "Streams"] },
      { name: "MongoDB, PostgreSQL & Redis", tags: ["Indexing", "Prisma", "Pub/Sub"] },
      { name: "WebSockets & SSE", tags: ["Native WS", "SSE Streaming", "Binary Payloads"] },
    ],
  },
  {
    id: "ai-ml",
    pillar: "AI / ML & Agentic Systems",
    subtitle: "From predictive models to autonomous multi-agent workflows.",
    skills: [
      { name: "Python, PyTorch & Scikit-Learn", tags: ["PyTorch", "Pandas", "Model Evaluation"] },
      { name: "LLM Orchestration & LangChain", tags: ["LangChain", "RAG Pipelines", "Prompt Design"] },
      { name: "Vector Databases & Embeddings", tags: ["ChromaDB", "FAISS", "Hybrid Search"] },
    ],
  },
  {
    id: "craft",
    pillar: "DevOps, Tooling & Code Craft",
    subtitle: "Disciplined version control, automated verification and production builds.",
    skills: [
      { name: "Docker & Containerization", tags: ["Multi-Stage Builds", "Docker Compose"] },
      { name: "Git, GitHub Actions & CI/CD", tags: ["GitHub Actions", "Edge Deployments"] },
      { name: "Performance & Accessibility", tags: ["Core Web Vitals", "WCAG AA", "Bundle Auditing"] },
    ],
  },
];
