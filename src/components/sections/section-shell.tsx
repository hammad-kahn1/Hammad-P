import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export function SectionShell({ id, title, eyebrow, description, children, className }: SectionShellProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 border-b border-border/40 section-padding", className)}>
      <Container>
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-cyan-soft">{eyebrow}</p>
          ) : null}
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
          {description ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{description}</p> : null}
        </div>
        <div className="mt-10 text-muted">{children ?? "Content coming in upcoming phases."}</div>
      </Container>
    </section>
  );
}
