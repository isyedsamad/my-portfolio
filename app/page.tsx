import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Principles } from "@/components/sections/Principles";
import { AboutExpertise } from "@/components/sections/AboutExpertise";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <ScrollProgress />
      <main>
        <HeroSection />
        <ProjectGrid />
        <Principles />
        <AboutExpertise />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
