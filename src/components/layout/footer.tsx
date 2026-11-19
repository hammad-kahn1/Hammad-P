import { Container } from "./container";
import { siteConfig } from "@/data/site";

const currentYear = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {currentYear} {siteConfig.name}</p>
        <div className="flex items-center gap-4">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
            GitHub
          </a>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  );
}
