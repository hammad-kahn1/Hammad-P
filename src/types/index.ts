export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  description: string;
  purpose: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  category?: string;
};
