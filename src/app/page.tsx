import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { SectionShell } from "@/components/sections/section-shell";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SectionShell id="about" title="About" />
        <SectionShell id="skills" title="Skills" />
        <SectionShell id="projects" title="Projects" />
        <SectionShell id="journey" title="Journey" />
        <SectionShell id="contact" title="Contact" />
      </main>
      <Footer />
    </>
  );
}
