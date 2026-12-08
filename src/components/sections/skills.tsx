import { CurvedReveal } from "@/components/animations";
import { SectionShell } from "@/components/sections/section-shell";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <SectionShell
      id="skills"
      eyebrow="04 / Capabilities"
      title="Different Tools. One Point of View."
      description="Creative and technical disciplines working toward useful, meaningful systems."
    >
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <CurvedReveal
            key={group.id}
            axis="vertical"
            curve="custom"
            delay={(index % 2) * 0.1}
          >
            <article className="border-t border-rust/25 pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display-word text-rust text-2xl sm:text-3xl">{group.pillar}</h3>
                <span className="paper-label text-rust/60">0{index + 1}</span>
              </div>
              <p className="mt-3 max-w-lg text-sm leading-7 text-ink-soft">{group.subtitle}</p>

              <ul className="mt-7 space-y-5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="border-b border-rust/12 pb-5 last:border-0"
                    style={{
                      transition: `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2}ms`,
                    }}
                  >
                    <p className="font-type text-sm text-ink">{skill.name}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="paper-label text-rust/70"
                          style={{
                            transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2 + 1}ms`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </CurvedReveal>
        ))}
      </div>
    </SectionShell>
  );
}