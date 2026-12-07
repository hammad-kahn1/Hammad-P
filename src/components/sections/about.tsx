import { CurvedReveal } from "@/components/animations";
import { SectionShell } from "@/components/sections/section-shell";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/portfolio";

const allSkills = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)))
).slice(0, 10);

export function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="01 / About"
      title="Words, systems & a little chutzpah."
      description="An introduction to the person behind the work."
    >
      <div>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <CurvedReveal
            axis="vertical"
            curve="custom"
            delay={0.12}
          >
            <p className="font-type text-lg leading-8 text-ink sm:text-xl sm:leading-9">
              Hello — I&apos;m {siteConfig.name}. I work at the intersection of writing,
              marketing, design and engineering, building digital work that is clear,
              expressive and technically considered.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="editorial-rule pt-6">
                <p className="paper-label mb-3 text-rust">Professional background</p>
                <p className="text-sm leading-7 text-ink-soft">
                  Full-stack software engineer working across bespoke web applications,
                  reactive platforms and AI-powered automation, with a background in
                  applied machine learning and deep learning research.
                </p>
              </div>
              <div className="editorial-rule pt-6">
                <p className="paper-label mb-3 text-rust">Creative interests</p>
                <p className="text-sm leading-7 text-ink-soft">
                  Editorial typography, hand-drawn illustration, art direction and the
                  small interactions that make an interface feel considered rather than
                  assembled.
                </p>
              </div>
              <div className="editorial-rule pt-6">
                <p className="paper-label mb-3 text-rust">Approach to work</p>
                <p className="text-sm leading-7 text-ink-soft">
                  Start with the story. Build the structure. Then refine the details until
                  the whole thing reads as one deliberate piece — not a collection of
                  disconnected parts.
                </p>
              </div>
              <div className="editorial-rule pt-6">
                <p className="paper-label mb-3 text-rust">Currently</p>
                <p className="text-sm leading-7 text-ink-soft">
                  Independent engineering and client solutions, remote — spanning Astro,
                  React, Node.js, Python and MongoDB.
                </p>
              </div>
            </div>
          </CurvedReveal>

          <CurvedReveal
            delay={0.18}
            axis="vertical"
            curve="custom"
          >
            <div className="border border-rust/20 bg-cream-light p-6 sm:p-8">
              <p className="paper-label mb-6 text-rust">Relevant skills</p>
              <ul className="flex flex-wrap gap-2">
                {allSkills.map((skill, i) => (
                  <li
                    key={skill}
                    className="border border-rust/25 px-3 py-2 font-type text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft"
                    style={{
                      transition: `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.${i * 2}ms`,
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </CurvedReveal>
        </div>
      </div>
    </SectionShell>
  );
}