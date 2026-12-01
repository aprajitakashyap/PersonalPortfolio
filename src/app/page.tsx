import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ExperienceSection } from "@/components/sections/Experience";
import { RecognitionSection } from "@/components/sections/Recognition";
import { Contact } from "@/components/sections/Contact";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SelectedWork />
        <ExperienceSection />
        <RecognitionSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
