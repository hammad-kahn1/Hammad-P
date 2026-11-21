import Link from "next/link";
import { siteConfig } from "@/data/site";

const currentYear = 2026;

export function Footer() {
  return (
    <footer className="bg-rust-dark px-2 py-2 sm:px-4 sm:py-4">
      <div className="paper-panel flex flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="display-word text-rust text-2xl">HAMMAD KHAN</p>
          <p className="paper-label mt-2 text-ink-soft">
            © {currentYear} — Writer / Marketer / Artist
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="paper-label text-ink-soft transition-colors hover:text-rust"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="paper-label text-ink-soft transition-colors hover:text-rust"
          >
            LinkedIn
          </a>
          <Link href="#home" className="paper-label text-rust transition-all hover:tracking-[0.2em]">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
