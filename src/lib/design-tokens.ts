export const designTokens = {
  colors: {
    background: "var(--background)",
    backgroundElevated: "var(--background-elevated)",
    foreground: "var(--foreground)",
    muted: "var(--muted)",
    surface: "var(--surface)",
    surface2: "var(--surface-2)",
    border: "var(--border)",
    accent: {
      blue: "var(--accent-blue)",
      purple: "var(--accent-purple)",
      cyan: "var(--accent-cyan)",
    },
  },
  typography: {
    fontSans: "var(--font-inter)",
    fontHeading: "var(--font-sora)",
    scale: {
      display: "clamp(2.5rem, 5vw + 1rem, 4.75rem)",
      h1: "clamp(2rem, 3vw + 1rem, 3.5rem)",
      h2: "clamp(1.5rem, 1.5vw + 1rem, 2.25rem)",
      h3: "clamp(1.25rem, 1vw + 1rem, 1.5rem)",
      body: "1rem",
      small: "0.875rem",
    },
  },
  spacing: {
    sectionY: "6rem",
    sectionYMobile: "4rem",
    containerMax: "72rem",
  },
  radii: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    pill: "9999px",
  },
  motion: {
    duration: {
      fast: "150ms",
      base: "300ms",
      slow: "500ms",
      slower: "700ms",
    },
    ease: {
      premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      standard: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
} as const;

export type DesignTokens = typeof designTokens;
