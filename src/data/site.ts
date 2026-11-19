export const siteConfig = {
  name: "Hammad Khan",
  url: "https://hammad-khan-portfolio.vercel.app",
  description:
    "Developer portfolio of Hammad Khan featuring projects in web development, backend systems, and software applications.",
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
