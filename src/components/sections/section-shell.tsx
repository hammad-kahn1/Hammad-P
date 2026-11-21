import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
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
    <section id={id} className={cn("scroll-mt-6 bg-cream section-padding editorial-rule", className)}>
      <Container>
        <Reveal>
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
        </Reveal>

        {children ? <div className="mt-12">{children}</div> : null}
      </Container>
    </section>
  );
}
