"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Code2, Compass, MessageCircle, Search, Sparkles, X } from "lucide-react";
import { projects, skillGroups } from "@/data/portfolio";

const prompts = [
  { label: "Selected work", query: "Show me Hammad's work", icon: BriefcaseBusiness },
  { label: "Design & 3D", query: "Show me design and 3D work", icon: Compass },
  { label: "Development", query: "What does Hammad build?", icon: Code2 },
];

type Result = { title: string; category: string; detail: string; href: string };

function findResults(query: string): Result[] {
  const normalized = query.toLowerCase();
  if (/skill|stack|build|develop|code|engineering/.test(normalized)) {
    return skillGroups.slice(0, 3).map((group) => ({
      title: group.pillar,
      category: "Capabilities",
      detail: group.subtitle,
      href: "#skills",
    }));
  }
  if (/design|3d|visual|creative/.test(normalized)) {
    return [projects[2], projects[0], projects[1]].map((project) => ({
      title: project.title,
      category: project.category,
      detail: project.tagline,
      href: "#projects",
    }));
  }
  return projects.slice(0, 3).map((project) => ({
    title: project.title,
    category: project.category,
    detail: project.tagline,
    href: "#projects",
  }));
}

export function AiWalkthrough({ initiallyOpen = true }: { initiallyOpen?: boolean }) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [reduceMotion, setReduceMotion] = useState(prefersReducedMotion);
  const [open, setOpen] = useState(initiallyOpen);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState(
    prefersReducedMotion ? "Show me Hammad's work" : "",
  );
  const [thinking, setThinking] = useState(false);
  const [intro, setIntro] = useState(!prefersReducedMotion);
  const results = useMemo(() => submittedQuery ? findResults(submittedQuery) : [], [submittedQuery]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches);
      if (event.matches) {
        setSubmittedQuery("Show me Hammad's work");
        setIntro(false);
      }
    };
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => {
      setSubmittedQuery("Show me Hammad's work");
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  function ask(value: string) {
    const clean = value.trim();
    if (!clean) return;
    setQuery(clean);
    setSubmittedQuery("");
    setThinking(true);
    setIntro(false);
    setLauncherOpen(false);
    window.setTimeout(() => {
      setSubmittedQuery(clean);
      setThinking(false);
    }, reduceMotion ? 0 : 850);
  }

  function skip() {
    setIntro(false);
    setOpen(false);
    setLauncherOpen(false);
  }

  return (
    <div className="ai-walkthrough" aria-label="Interactive portfolio guide">
      <AnimatePresence>
        {open && <motion.section
          className="ai-panel"
          aria-label="Hammad's portfolio assistant"
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="ai-panel-header">
            <div className="flex min-w-0 items-center gap-3">
              <span className="ai-avatar-mark" aria-hidden="true">HK</span>
              <div className="min-w-0">
                <p className="paper-label text-rust">Hammad’s portfolio guide</p>
                <p className="ai-status"><span /> Ready to explore</p>
              </div>
            </div>
            <button className="ai-icon-button" type="button" onClick={skip} aria-label="Close walkthrough"><X size={17} /></button>
          </header>

          <div className="ai-conversation" aria-live="polite" aria-relevant="additions text">
            {intro && <motion.div className="ai-message ai-greeting" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <span className="paper-label text-rust">A greeting from Hammad</span>
              <p>Assalamu Alaikum! I&apos;m Hammad Khan.</p>
              <span className="ai-greeting-note">Explore the work, skills and thinking behind the portfolio.</span>
            </motion.div>}
            {submittedQuery && <div className="ai-message ai-user-message">{submittedQuery}</div>}
            {thinking && <div className="ai-thinking" role="status"><Sparkles size={15} /> Thinking<span className="ai-dots">…</span></div>}
            {results.length > 0 && <div className="ai-results">
              <p className="paper-label text-ink-soft">A few places to start</p>
              {results.map((result, index) => <motion.a
                key={`${result.title}-${index}`}
                href={result.href}
                className="ai-result-card"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: 0.28 }}
                onClick={() => setOpen(false)}
              >
                <span className="ai-result-copy"><span className="paper-label text-rust">{result.category}</span><strong>{result.title}</strong><span>{result.detail}</span></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </motion.a>)}
            </div>}
          </div>

          <div className="ai-suggestions" aria-label="Suggested questions">
            {prompts.map(({ label, query: prompt, icon: Icon }) => <button key={label} type="button" onClick={() => ask(prompt)}>{label}<Icon size={13} /></button>)}
          </div>
          <form className="ai-input-row" onSubmit={(event) => { event.preventDefault(); ask(query); }}>
            <label className="sr-only" htmlFor="portfolio-question">Ask about Hammad’s portfolio</label>
            <Search size={16} aria-hidden="true" />
            <input id="portfolio-question" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about the work…" />
            <button type="submit" aria-label="Search portfolio" disabled={!query.trim() || thinking}><ArrowUpRight size={17} /></button>
          </form>
          <p className="ai-local-note">Portfolio search · answers from this site</p>
        </motion.section>}
      </AnimatePresence>

      <div className="ai-launcher-wrap">
        <AnimatePresence>
          {launcherOpen && <motion.div className="ai-radial-menu" initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} aria-label="Quick explore">
            {prompts.map(({ label, query: prompt, icon: Icon }, index) => <button key={label} type="button" className={`ai-radial-item ai-radial-item-${index + 1}`} onClick={() => { setOpen(true); ask(prompt); }}><Icon size={15} /><span>{label}</span></button>)}
          </motion.div>}
        </AnimatePresence>
        <button className="ai-launcher" type="button" onClick={() => { setLauncherOpen((value) => !value); if (!open && !launcherOpen) setOpen(true); }} aria-label={launcherOpen ? "Close quick explore" : "Open portfolio guide"} aria-expanded={launcherOpen}>
          {launcherOpen ? <X size={20} /> : open ? <Sparkles size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>
      {open && <button className="ai-skip" type="button" onClick={skip}>Skip walkthrough</button>}
    </div>
  );
}
