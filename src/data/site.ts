export const siteConfig = {
  name: "Hammad Khan",
  firstName: "Hammad",
  lastName: "Khan",
  url: "https://hammad-khan-portfolio.vercel.app",
  description:
    "The portfolio of Hammad Khan — a software engineer building scalable systems, AI-powered tools, and thoughtful digital experiences.",
  tagline: "Building scalable systems & thoughtful digital experiences.",
  links: {
    github: "https://github.com/hammad-kahn1",
    linkedin: "https://www.linkedin.com/in/hammad-khan-1b472b3b3/",
  },
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
