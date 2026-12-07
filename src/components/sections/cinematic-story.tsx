"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AiWalkthrough } from "@/components/sections/ai-walkthrough";
import { Navbar } from "@/components/layout/navbar";
import { experiences, projects, skillGroups } from "@/data/portfolio";
import { siteConfig } from "@/data/site";

const chapterTargets = {
  home: 0,
  about: 0.3,
  journey: 0.35,
  skills: 0.5,
  projects: 0.7,
  contact: 0.9,
} as const;

const chapterNames = ["Opening", "The maker", "The toolkit", "Selected work", "Next chapter"];
const compactLandscapeQuery = "(max-height: 500px) and (orientation: landscape)";

function subscribeToCompactLandscape(onChange: () => void) {
  const mediaQuery = window.matchMedia(compactLandscapeQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getCompactLandscapeSnapshot() {
  return window.matchMedia(compactLandscapeQuery).matches;
}

function getServerCompactLandscapeSnapshot() {
  return false;
}

function StoryScene({
  progress,
  index,
  active,
  reducedMotion,
  id,
  children,
}: {
  progress: ReturnType<typeof useSpring>;
  index: number;
  active: boolean;
  reducedMotion: boolean;
  id: string;
  children: React.ReactNode;
}) {
  const start = index / 5;
  const end = (index + 1) / 5;
  const firstScene = index === 0;
  const lastScene = index === 4;
  const opacity = useTransform(
    progress,
    [
      Math.max(0, start - 0.04),
      Math.min(end - 0.03, start + 0.04),
      Math.max(start + 0.03, end - 0.04),
      Math.min(1, end + 0.04),
    ],
    [firstScene ? 1 : 0, 1, 1, lastScene ? 1 : 0],
  );
  const scale = useTransform(
    progress,
    [
      Math.max(0, start - 0.04),
      Math.min(end - 0.03, start + 0.04),
      Math.max(start + 0.03, end - 0.04),
      Math.min(1, end + 0.04),
    ],
    [firstScene ? 1 : 0.88, 1, 1, lastScene ? 1 : 1.08],
  );
  const y = useTransform(
    progress,
    [
      Math.max(0, start - 0.04),
      Math.min(end - 0.03, start + 0.04),
      Math.max(start + 0.03, end - 0.04),
      Math.min(1, end + 0.04),
    ],
    [firstScene ? 0 : 70, 0, 0, lastScene ? 0 : -55],
  );
  const rotateY = useTransform(
    progress,
    [
      Math.max(0, start - 0.04),
      Math.min(end - 0.03, start + 0.04),
      Math.max(start + 0.03, end - 0.04),
      Math.min(1, end + 0.04),
    ],
    [index % 2 === 0 ? -9 : 9, 0, 0, index % 2 === 0 ? 8 : -8],
  );

  return (
    <motion.section
      id={id}
      className="cinema-scene"
      style={{ opacity, scale, y, rotateY, transformPerspective: 1400, zIndex: index + 1 }}
      aria-hidden={reducedMotion ? undefined : !active}
      inert={reducedMotion ? undefined : !active}
    >
      {children}
    </motion.section>
  );
}

export function CinematicStory() {
  const rootRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(useReducedMotion() ?? false);
  const compactLandscape = useSyncExternalStore(
    subscribeToCompactLandscape,
    getCompactLandscapeSnapshot,
    getServerCompactLandscapeSnapshot,
  );
  const staticStory = reducedMotion || compactLandscape;
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.2,
    restDelta: 0.001,
  });

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useMotionValueEvent(progress, "change", (value) => {
    const chapter = Math.min(4, Math.floor(value * 5));
    const project = Math.min(4, Math.max(0, Math.floor((value - 0.6) * 25)));
    setActiveChapter((current) => (current === chapter ? current : chapter));
    setActiveProject((current) => (current === project ? current : project));
  });

  const cameraX = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], ["0%", "-1.4%", "1.1%", "-1.2%", "0%"]);
  const cameraY = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], ["0%", "1.4%", "-1%", "1.2%", "0%"]);
  const backgroundX = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], ["0%", "-0.7%", "0.55%", "-0.6%", "0%"]);
  const backgroundY = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], ["0%", "0.7%", "-0.5%", "0.6%", "0%"]);
  const cameraRotate = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], [-1, 1.2, -0.8, 0.9, 0]);
  const horizonRotate = useTransform(progress, [0, 0.5, 1], [-7, 5, -4]);
  const worldRotateX = useTransform(progress, [0, 0.5, 1], [0, -1.5, 0]);
  const worldRotateY = useTransform(progress, [0, 0.5, 1], [-1.5, 1.5, 0]);
  const orbitRotate = useTransform(progress, [0, 1], [0, 230]);
  const projectTrackX = useTransform(progress, [0.6, 0.8], ["0%", "-80%"]);
  const progressWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

  function navigateToStoryLink(event: React.MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = anchor?.getAttribute("href")?.slice(1);
    if (!anchor || !id || !(id in chapterTargets)) return;
    if (staticStory) return;

    event.preventDefault();
    window.history.pushState(null, "", `#${id}`);
    const section = rootRef.current;
    if (!section) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const availableScroll = Math.max(0, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + availableScroll * chapterTargets[id as keyof typeof chapterTargets],
      behavior: staticStory ? "auto" : "smooth",
    });
  }

  return (
    <>
      <section
        ref={rootRef}
        className="cinema-scroll"
        onClickCapture={navigateToStoryLink}
      >
      <div className="cinema-stage">
        <motion.div
          className="cinema-background"
          style={{ x: backgroundX, y: backgroundY, rotate: cameraRotate }}
          aria-hidden="true"
        >
          <motion.div className="cinema-horizon-lines" style={{ rotate: horizonRotate }} />
          <div className="cinema-sun" />
          <motion.div className="cinema-orbit" style={{ rotate: orbitRotate }}>
            <span />
          </motion.div>
        </motion.div>

        <motion.div
          className="cinema-world"
          style={{
            x: cameraX,
            y: cameraY,
            rotateX: worldRotateX,
            rotateY: worldRotateY,
            transformPerspective: 1500,
          }}
        >
          <Navbar />

          <StoryScene
            progress={progress}
            index={0}
            active={activeChapter === 0}
            reducedMotion={staticStory}
            id="home"
          >
            <div className="cinema-content cinema-intro">
              <div className="cinema-intro-copy">
                <p className="paper-label text-rust">A portfolio in five acts · 2026</p>
                <h1 className="cinema-title">
                  The work
                  <br />
                  <span>of Hammad</span>
                  <br />
                  Khan<span className="cinema-title-period">.</span>
                </h1>
                <p className="cinema-deck">
                  {siteConfig.tagline}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <a href="#projects" className="cinema-text-link">
                    Enter the work <MoveUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href={siteConfig.links.github} target="_blank" rel="noreferrer" className="cinema-quiet-link">
                    GitHub ↗
                  </Link>
                </div>
              </div>
              <div className="cinema-portrait-wrap" aria-label="Portrait of Hammad Khan">
                <div className="cinema-portrait-orbit cinema-portrait-orbit-back" />
                <div className="cinema-portrait-orbit cinema-portrait-orbit-front" />
                <div className="cinema-portrait-frame">
                  <Image
                    src="/images/portrait.png"
                    alt="Portrait of Hammad Khan"
                    width={900}
                    height={1200}
                    unoptimized
                    priority
                    className="cinema-portrait"
                  />
                </div>
                <span className="cinema-portrait-caption paper-label">Peshawar · Pakistan</span>
              </div>
            </div>
          </StoryScene>

          <StoryScene
            progress={progress}
            index={1}
            active={activeChapter === 1}
            reducedMotion={staticStory}
            id="about"
          >
            <div className="cinema-content">
              <div className="cinema-scene-heading">
                <p className="paper-label text-rust">01 / The maker</p>
                <h2 className="cinema-heading">
                  A little code.
                  <br />
                  <span>A lot of intent.</span>
                </h2>
                <p className="cinema-deck max-w-2xl">
                  I&apos;m {siteConfig.name} — a full-stack engineer with a background in
                  writing, design, marketing and applied machine learning. I care about
                  how things work, and how they make people feel.
                </p>
              </div>
              <div className="cinema-about-lower">
                <div className="cinema-about-note">
                  <span className="paper-label text-rust">The point of view</span>
                  <p>
                    Start with the story. Build the structure. Refine the details until
                    the whole thing reads as one deliberate piece.
                  </p>
                </div>
                <div className="cinema-timeline" id="journey">
                  {experiences.map((item, index) => (
                    <article className="cinema-timeline-item" key={item.id}>
                      <span className="cinema-timeline-index">0{index + 1}</span>
                      <div>
                        <p className="paper-label text-rust">{item.period}</p>
                        <h3>{item.role}</h3>
                        <p>{item.organization}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </StoryScene>

          <StoryScene
            progress={progress}
            index={2}
            active={activeChapter === 2}
            reducedMotion={staticStory}
            id="skills"
          >
            <div className="cinema-content">
              <div className="cinema-scene-heading cinema-skills-heading">
                <p className="paper-label text-rust">02 / The toolkit</p>
                <h2 className="cinema-heading">
                  Different tools.
                  <br />
                  <span>One point of view.</span>
                </h2>
              </div>
              <div className="cinema-skills-grid">
                {skillGroups.map((group, index) => (
                  <article className="cinema-skill-card" key={group.id}>
                    <span className="cinema-skill-number">0{index + 1}</span>
                    <h3>{group.pillar}</h3>
                    <p className="cinema-skill-subtitle">{group.subtitle}</p>
                    <ul>
                      {group.skills.map((skill) => (
                        <li key={skill.name}>
                          <span>{skill.name}</span>
                          <small>{skill.tags.join(" · ")}</small>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </StoryScene>

          <StoryScene
            progress={progress}
            index={3}
            active={activeChapter === 3}
            reducedMotion={staticStory}
            id="projects"
          >
            <div className="cinema-content cinema-projects-content">
              <div className="cinema-projects-heading">
                <div>
                  <p className="paper-label text-rust">03 / Selected work</p>
                  <h2 className="cinema-heading">
                    Built to
                    <br />
                    <span>mean something.</span>
                  </h2>
                </div>
                <p className="cinema-projects-hint paper-label">
                  Keep scrolling to move through the reel <ArrowDown size={14} aria-hidden="true" />
                </p>
              </div>
              <div className="cinema-project-window">
                <motion.div className="cinema-project-track" style={{ x: projectTrackX }}>
                  {projects.map((project, index) => (
                    <article
                      className="cinema-project-card"
                      key={project.id}
                      aria-hidden={!staticStory && !(activeChapter === 3 && activeProject === index)}
                      inert={!staticStory && !(activeChapter === 3 && activeProject === index)}
                    >
                      <div className="cinema-project-art" aria-hidden="true">
                        <span className="cinema-project-category paper-label">{project.category}</span>
                        <span className="cinema-project-initial">{project.title.charAt(0)}</span>
                        <span className="cinema-project-number paper-label">
                          {String(index + 1).padStart(2, "0")} / 05
                        </span>
                        <svg viewBox="0 0 640 360" preserveAspectRatio="none">
                          <path d="M-20 280C110 220 170 275 290 185S470 75 670 20" />
                          <path d="M-10 325C130 255 200 300 325 215S500 115 660 72" />
                        </svg>
                      </div>
                      <div className="cinema-project-copy">
                        <div>
                          <p className="paper-label text-rust">{String(index + 1).padStart(2, "0")} / {project.category}</p>
                          <h3>{project.title}</h3>
                          <p className="cinema-project-tagline">{project.tagline}</p>
                          <p className="cinema-project-description">{project.description}</p>
                          <ul className="cinema-project-stack">
                            {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                          </ul>
                        </div>
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cinema-text-link"
                        >
                          View project <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </div>
            </div>
          </StoryScene>

          <StoryScene
            progress={progress}
            index={4}
            active={activeChapter === 4}
            reducedMotion={staticStory}
            id="contact"
          >
            <div className="cinema-content cinema-contact">
              <div className="cinema-contact-mark" aria-hidden="true">H</div>
              <div className="cinema-contact-copy">
                <p className="paper-label text-rust">04 / The next chapter</p>
                <h2 className="cinema-title">
                  Let&apos;s make
                  <br />
                  <span>it matter.</span>
                </h2>
                <p className="cinema-deck max-w-xl">
                  Have a project, a story or an idea that needs both structure and
                  personality? I&apos;d like to hear about it.
                </p>
                <div className="cinema-contact-links">
                  <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <a href="#home">Back to the opening ↑</a>
                </div>
              </div>
              <p className="cinema-contact-signoff paper-label">End scene · To be continued</p>
            </div>
          </StoryScene>
        </motion.div>

        <div className="cinema-hud" aria-live="polite">
          <span className="paper-label">{String(activeChapter + 1).padStart(2, "0")} / 05</span>
          <span className="cinema-hud-name paper-label">{chapterNames[activeChapter]}</span>
          <div
            className="cinema-progress-track"
            role="progressbar"
            aria-label="Story progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress.get() * 100)}
          >
            <motion.span style={{ width: progressWidth }} />
          </div>
          <span className="paper-label">Scroll to direct</span>
        </div>

      </div>
      </section>

      <motion.section
        className="cinema-guide-coda"
        onClickCapture={navigateToStoryLink}
        initial={staticStory ? false : { opacity: 0, y: 96, rotateX: 16, rotateY: -5, scale: 0.92 }}
        whileInView={staticStory ? undefined : { opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1400, transformOrigin: "50% 30%" }}
      >
        <div className="cinema-guide-card">
          <div className="cinema-guide-copy">
            <p className="paper-label text-rust">05 / Post-credits</p>
            <h2>Want another way through?</h2>
            <p>
              Ask Hammad&apos;s portfolio guide to find a project, explore a skill, or
              get to know the thinking behind the work.
            </p>
            <span className="paper-label">A little direction, whenever you need it.</span>
          </div>
          <AiWalkthrough />
        </div>
      </motion.section>
    </>
  );
}
