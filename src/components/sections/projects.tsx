import Link from "next/link";
import { CurvedReveal, Tilt3D } from "@/components/animations";
import { SectionShell } from "@/components/sections/section-shell";
import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <SectionShell
      id="projects"
      eyebrow="02 / Selected work"
      title="Built to Mean Something."
      description="Purposeful software, thoughtful experiences and intelligent solutions."
    >
      <div className="space-y-16 lg:space-y-24">
        {projects.map((project, index) => (
          <CurvedReveal
            key={project.id}
            axis="vertical"
            curve="custom"
            delay={index % 2 === 0 ? 0 : 0.08}
          >
            <article
              className="group grid gap-8 border-t border-rust/20 pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14"
              style={{
                transition: `transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              <Tilt3D intensity={10} className="w-full">
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} repository on GitHub`}
                  className="relative block aspect-[4/3] overflow-hidden border border-rust/25 bg-cream-light shadow-sm transition-shadow duration-500 group-hover:shadow-xl"
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <span className="absolute left-5 top-4 font-type text-[0.65rem] uppercase tracking-[0.16em] text-rust/70">
                      {project.category}
                    </span>
                    <span className="display-word absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-rust/15 text-[clamp(8rem,18vw,16rem)]">
                      {project.title.charAt(0)}
                    </span>
                    <span className="display-word absolute bottom-4 right-5 text-rust text-3xl sm:text-4xl">
                      0{index + 1}
                    </span>
                    <svg
                      viewBox="0 0 400 300"
                      className="absolute inset-0 h-full w-full"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <path d="M-20 240C90 190 140 250 240 170S360 80 430 30" className="sketch-stroke" strokeWidth="1.2" opacity="0.3" />
                      <path d="M-10 280C110 220 160 270 260 200S370 110 430 70" className="sketch-stroke" strokeWidth="1" opacity="0.18" />
                    </svg>
                  </div>
                </Link>
              </Tilt3D>

              <div className="flex flex-col justify-center">
                <p className="paper-label mb-3 text-rust">
                  {String(index + 1).padStart(2, "0")} / {project.category}
                </p>
                <h3 className="display-word text-rust text-[clamp(2.5rem,5vw,4.5rem)]">
                  {project.title}
                </h3>
                <p className="mt-3 font-type text-xs uppercase tracking-[0.12em] text-ink-soft">
                  {project.tagline}
                </p>
                <p className="mt-6 max-w-xl text-sm leading-7 text-ink-soft sm:text-base">
                  {project.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="border border-rust/20 px-2.5 py-1 font-type text-[0.62rem] uppercase tracking-[0.1em] text-rust">
                      {tech}
                    </li>
                  ))}
                </ul>
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="paper-label mt-8 inline-flex w-fit border-b border-rust pb-1 text-rust transition-all hover:tracking-[0.2em]"
                >
                  View repository ↗
                </Link>
              </div>
            </article>
          </CurvedReveal>
        ))}
      </div>
    </SectionShell>
  );
}