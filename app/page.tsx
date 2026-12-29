import React from "react";
import { ChapterRail } from "@/components/layout/ChapterRail";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { SkillsVisualization } from "@/components/sections/SkillsVisualization";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-clip bg-[#080A0F]">
      <ChapterRail />
      <CinematicHero />
      <AboutSection />
      <ProjectShowcase />
      <AchievementsSection />
      <SkillsVisualization />
      <JourneyTimeline />
      <ContactSection />
    </main>
  );
}
