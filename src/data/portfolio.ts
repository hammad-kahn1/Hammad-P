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
  organization: string;
  period: string;
  location: string;
  type: "Work" | "Education";
  description: string;
  technologies: string[];
};

export type SkillGroup = {
  id: string;
  pillar: string;
  subtitle: string;
  skills: { name: string; tags: string[] }[];
};

export const projects: Project[] = [
  {
    id: "medipulse",
    title: "MediPulse",
    category: "AI / ML",
    tagline: "AI-assisted clinical diagnostic engine.",
    description:
      "An end-to-end clinical diagnosis platform combining MERN architecture with ensemble machine-learning models for real-time patient risk inference.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Python", "PyTorch"],
    githubUrl: "https://github.com/hammad-dev/healthcare-mern-ml",
  },
  {
    id: "cognitiveflow",
    title: "CognitiveFlow",
    category: "AI / ML",
    tagline: "Autonomous agentic orchestrator.",
    description:
      "A distributed multi-agent pipeline engine built with LangChain and FastAPI for multi-step code synthesis, refactoring and documentation audits.",
    stack: ["Python", "FastAPI", "LangChain", "TypeScript", "Next.js"],
    githubUrl: "https://github.com/hammad-dev/cognitive-flow-agents",
  },
  {
    id: "apextrade",
    title: "ApexTrade",
    category: "Full-Stack",
    tagline: "High-frequency market telemetry hub.",
    description:
      "A real-time order-book visualizer using Canvas and WebGL with an optimized ring-buffer pipeline for sustained high-volume market data.",
    stack: ["TypeScript", "React", "Node.js", "Redis", "WebSockets"],
    githubUrl: "https://github.com/hammad-dev/apextrade-telemetry",
  },
  {
    id: "aetheria",
    title: "Aetheria",
    category: "Systems & Creative",
    tagline: "Interactive 3D spatial audio and shader lab.",
    description:
      "An experimental WebGL landscape pairing custom GLSL raymarching shaders with Web Audio API frequency analysis for real-time acoustic deformation.",
    stack: ["Three.js", "GLSL", "Web Audio API", "TypeScript"],
    githubUrl: "https://github.com/hammad-dev/aetheria-shader-lab",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "independent-engineer",
    role: "Full-Stack Software Engineer",
    organization: "Independent Engineering & Client Solutions",
    period: "2024 — Present",
    location: "Remote",
    type: "Work",
    description:
      "Engineering bespoke web applications, reactive SaaS platforms and AI-powered automation workflows for international clients.",
    technologies: ["Astro", "React", "Node.js", "Python", "TailwindCSS", "MongoDB"],
  },
  {
    id: "ml-fellow",
    role: "AI / ML Engineering Fellow",
    organization: "Applied Machine Learning & Deep Learning Labs",
    period: "2023 — 2024",
    location: "Hybrid",
    type: "Work",
    description:
      "Researched and trained predictive supervised models and deep neural networks on specialized healthcare and tabular datasets.",
    technologies: ["Python", "PyTorch", "Scikit-Learn", "Pandas", "FastAPI"],
  },
  {
    id: "cs-degree",
    role: "Bachelor of Science in Computer Science",
    organization: "University Academic Excellence",
    period: "2021 — 2025",
    location: "On-Campus",
    type: "Education",
    description:
      "Core coursework in algorithms, data structures, operating systems, database management systems and artificial intelligence.",
    technologies: ["C++", "Data Structures", "Algorithms", "Distributed Systems"],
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
