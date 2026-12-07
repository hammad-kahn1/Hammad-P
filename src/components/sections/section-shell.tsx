import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { CurvedReveal } from "@/components/animations";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export function SectionShell({ id, eyebrow, title, description, children, className }: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-6 bg-cream section-padding editorial-rule", className)}
    >
      <Container>
        <CurvedReveal>
          <div className="flex flex-col gap-5 border-b border-rust/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="paper-label mb-4 text-rust">{eyebrow}</p>
              <h2 className="display-word max-w-4xl text-rust text-[clamp(2.75rem,6vw,5.5rem)]">
                {title}
              </h2>
            </div>
            {description ? (
              <p className="max-w-md font-type text-xs uppercase leading-6 tracking-[0.1em] text-ink-soft lg:text-right">
                {description}
              </p>
            ) : null}
          </div>
        </CurvedReveal>

        {children ? (
          <div className="mt-12">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-[1px] bg-rust/20 transition-opacity duration-700 opacity-0 md:opacity-100">
              <svg viewBox="0 0 100 16" preserveAspectRatio="none">
                <path
                  d="M0 1 C20 4 C40 2 C60 5 C80 3 C100 4"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                  strokeOpacity="0.4"
                />
              </svg>
            </div>
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}