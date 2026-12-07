import { CurvedReveal } from "@/components/animations";
import { SectionShell } from "@/components/sections/section-shell";
import { experiences } from "@/data/portfolio";

export function Journey() {
  return (
    <SectionShell
      id="journey"
      eyebrow="03 / Journey"
      title="The road so far."
      description="Verified roles and education already documented in this portfolio."
    >
      <div className="relative">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-rust/25 sm:block" aria-hidden="true" />

        <div className="space-y-12">
          {experiences.map((item, index) => (
            <CurvedReveal
              key={item.id}
              axis="vertical"
              curve="custom"
              delay={index * 0.08}
            >
              <article
                className="relative grid gap-5 border-t border-rust/20 pt-7 sm:grid-cols-[auto_1fr] sm:gap-8 sm:border-t-0 sm:pt-0"
                style={{
                  transition: `transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
              >
                <div className="hidden sm:block">
                  <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-rust bg-cream">
                    <span className="h-1.5 w-1.5 rounded-full bg-rust" />
                  </span>
                </div>

                <div
                  className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] sm:grid-cols-full"
                  style={{
                    transition: `transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2}ms, opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2}ms`,
                  }}
                >
                  <div
                    style={{
                      transition: `transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2 + 1}ms, opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.${index * 2 + 1}ms`,
                    }}
                  >
                    <p className="paper-label text-rust">{item.period}</p>
                    <p className="mt-2 font-type text-[0.65rem] uppercase tracking-[0.12em] text-ink-soft">
                      {item.type} / {item.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="display-word text-rust text-[clamp(1.75rem,3vw,2.75rem)]">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-type text-xs uppercase tracking-[0.1em] text-ink-soft">
                      {item.organization}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft">
                      {item.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="border border-rust/20 px-2.5 py-1 font-type text-[0.62rem] uppercase tracking-[0.08em] text-rust"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </CurvedReveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}