"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, type LucideProps } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

function GitHubIcon(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.46 11.46 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease },
  }),
};

const floatTags = [
  { label: "TypeScript", className: "left-[6%] top-[18%]", delay: 0 },
  { label: "React", className: "right-[8%] top-[14%]", delay: 0.4 },
  { label: "Python", className: "left-[2%] bottom-[28%]", delay: 0.8 },
  { label: "Next.js", className: "right-[4%] bottom-[22%]", delay: 1.1 },
  { label: "Node.js", className: "left-[38%] top-[6%] hidden sm:inline-flex", delay: 0.6 },
  { label: "FastAPI", className: "right-[32%] bottom-[8%] hidden sm:inline-flex", delay: 1.3 },
];

const particles = [
  { left: "12%", top: "22%", size: 4, d: 0 },
  { left: "28%", top: "14%", size: 3, d: 0.6 },
  { left: "46%", top: "30%", size: 2, d: 1.1 },
  { left: "62%", top: "18%", size: 3, d: 0.3 },
  { left: "78%", top: "26%", size: 4, d: 0.9 },
  { left: "18%", top: "70%", size: 3, d: 1.4 },
  { left: "36%", top: "78%", size: 2, d: 0.5 },
  { left: "58%", top: "72%", size: 3, d: 1.0 },
  { left: "82%", top: "68%", size: 2, d: 0.2 },
  { left: "90%", top: "44%", size: 3, d: 0.7 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border/40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <motion.div
          className="absolute left-[-8%] top-[10%] h-[28rem] w-[28rem] rounded-full bg-accent-blue/20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-6%] top-[20%] h-[24rem] w-[24rem] rounded-full bg-accent-purple/20 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[30%] h-[22rem] w-[22rem] rounded-full bg-accent-cyan/15 blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -30, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_45%)]" />

        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white/30"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ opacity: [0.15, 0.5, 0.15], y: [0, -12, 0] }}
            transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: p.d }}
          />
        ))}
      </div>

      <Container className="relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div className="relative z-10">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-4 inline-flex rounded-pill border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 text-xs font-medium tracking-[0.18em] text-accent-cyan-soft uppercase"
          >
            Developer Portfolio
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
          >
            Building Digital Experiences That{" "}
            <span className="gradient-text">Matter.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg"
          >
            I&apos;m Hammad Khan, a developer passionate about building modern web applications, intelligent digital products, and innovative software solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href={siteConfig.links.github} target="_blank" rel="noreferrer">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </ButtonLink>
            <ButtonLink href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" variant="secondary">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </ButtonLink>
            <ButtonLink href="#projects" variant="secondary">
              Explore My Work <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" className="border border-border">
              Let&apos;s Connect
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[34rem]"
        >
          {floatTags.map((tag) => (
            <motion.span
              key={tag.label}
              className={`pointer-events-none absolute z-20 inline-flex rounded-pill border border-border/80 bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-soft backdrop-blur ${tag.className}`}
              animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: tag.delay }}
            >
              {tag.label}
            </motion.span>
          ))}

          <div className="glass-strong gradient-border relative overflow-hidden rounded-3xl p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="text-xs text-muted-foreground">developer.workspace</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-2xl border border-border/70 bg-black/30 p-4">
                <div className="space-y-2 font-mono text-[11px] leading-5 sm:text-xs">
                  <p><span className="text-accent-purple-soft">const</span> <span className="text-accent-cyan-soft">developer</span> = {"{"}</p>
                  <p className="pl-4">name: <span className="text-emerald-300">&quot;Hammad Khan&quot;</span>,</p>
                  <p className="pl-4">focus: <span className="text-emerald-300">&quot;Web & Software&quot;</span>,</p>
                  <p className="pl-4">builds: [<span className="text-emerald-300">&quot;Apps&quot;</span>, <span className="text-emerald-300">&quot;Products&quot;</span>]</p>
                  <p>{"}"};</p>
                  <p className="pt-1 text-accent-blue-soft">ship(developer);</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-border/70 bg-white/[0.03] p-4">
                  <p className="text-xs text-muted-foreground">Current focus</p>
                  <p className="mt-2 font-heading text-sm text-foreground">Modern web apps & intelligent products</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-cyan),var(--accent-blue),var(--accent-purple))]"
                      initial={{ width: "35%" }}
                      animate={{ width: ["35%", "78%", "60%"] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border/70 bg-white/[0.03] p-3">
                    <p className="text-[11px] text-muted-foreground">Stack</p>
                    <p className="mt-1 text-sm font-medium text-foreground">Full-stack</p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-white/[0.03] p-3">
                    <p className="text-[11px] text-muted-foreground">Approach</p>
                    <p className="mt-1 text-sm font-medium text-foreground">Product-minded</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex"
        >
          <span className="tracking-[0.18em] uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/[0.03]"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </Container>
    </section>
  );
}
