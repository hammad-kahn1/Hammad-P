import Link from "next/link";
import { CurvedReveal } from "@/components/animations";
import { SectionShell } from "@/components/sections/section-shell";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <SectionShell
      id="contact"
      eyebrow="05 / Contact"
      title="Let’s make something worth reading."
      description="Direct links from this portfolio — no forms, no middlemen."
    >
      <CurvedReveal axis="vertical" curve="custom">
        <div className="grid gap-10 border border-rust/25 bg-cream-light p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <div>
            <p className="paper-label text-rust">Open for conversations</p>
            <p className="display-word mt-5 text-rust text-[clamp(3rem,7vw,6rem)]">
              Say hello.
            </p>
            <p className="mt-5 max-w-xl font-type text-xs uppercase leading-6 tracking-[0.12em] text-ink-soft">
              Have a project, a story or an idea that needs both structure and personality?
              Reach out through the links here.
            </p>
          </div>

          <div className="flex flex-col justify-end gap-4">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-rust/30 pb-3 transition-colors hover:border-rust"
            >
              <span className="font-type text-sm text-ink">GitHub</span>
              <span className="text-rust transition-transform group-hover:translate-x-1">↗</span>
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-rust/30 pb-3 transition-colors hover:border-rust"
            >
              <span className="font-type text-sm text-ink">LinkedIn</span>
              <span className="text-rust transition-transform group-hover:translate-x-1">↗</span>
            </Link>
            <Link
              href="#projects"
              className="paper-label mt-4 w-fit text-rust transition-all hover:tracking-[0.2em]"
            >
              Or revisit the work ↑
            </Link>
          </div>
        </div>
      </CurvedReveal>
    </SectionShell>
  );
}