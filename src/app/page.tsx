import { Footer } from "@/components/layout/footer";
import { CinematicStory } from "@/components/sections/cinematic-story";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <CinematicStory />
      </main>
      <Footer />
    </>
  );
}
