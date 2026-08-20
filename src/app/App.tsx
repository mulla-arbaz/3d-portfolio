import { useRef } from "react";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { PerformanceSection } from "@/components/sections/PerformanceSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CinematicFooter } from "@/components/ui/CinematicFooter";
import { useCustomCursor } from "@/hooks/useCustomCursor";
import { usePortfolioAnimations } from "@/hooks/usePortfolioAnimations";

export default function App() {
  const scope = useRef<HTMLDivElement>(null);
  usePortfolioAnimations(scope);
  useCustomCursor();
  return (
    <div ref={scope}>
      <div className="page-progress" />
      <div className="cursor" aria-hidden="true">
        <i />
      </div>
      <Header />
      <main className="page-content">
        <HeroSection />
        <SkillsMarquee />
        <AboutSection />
        <PerformanceSection />
        <WorkSection />
        <ExpertiseSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <CinematicFooter />
    </div>
  );
}
