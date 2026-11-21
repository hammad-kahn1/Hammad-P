export const designTokens = {
  colors: {
    cream: "var(--cream)",
    creamLight: "var(--cream-light)",
    creamDeep: "var(--cream-deep)",
    rust: "var(--rust)",
    rustDark: "var(--rust-dark)",
    rustDeep: "var(--rust-deep)",
    ink: "var(--ink)",
    inkSoft: "var(--ink-soft)",
    line: "var(--line)",
  },
  typography: {
    fontSans: "var(--font-inter)",
    fontDisplay: "var(--font-anton)",
    fontTypewriter: "var(--font-courier)",
    scale: {
      display: "clamp(4rem, 9vw, 9rem)",
      h2: "clamp(2.75rem, 6vw, 5.5rem)",
      h3: "clamp(1.75rem, 3vw, 2.75rem)",
      body: "1rem",
      small: "0.75rem",
    },
  },
  spacing: {
    sectionY: "var(--section-space-y)",
    containerMax: "82rem",
  },
  radii: {
    panel: "var(--radius-panel)",
  },
  motion: {
    duration: {
      fast: "150ms",
      base: "300ms",
      slow: "700ms",
    },
    ease: {
      editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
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
