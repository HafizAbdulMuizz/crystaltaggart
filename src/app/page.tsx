import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/Marquee";
import { MissionSection } from "@/components/home/MissionSection";
import { AiGeniusSection } from "@/components/home/AiGeniusSection";
import { FourFacetsSection } from "@/components/home/FourFacetsSection";
import { WhatImCreatingSection } from "@/components/home/WhatImCreatingSection";
import { JourneySection } from "@/components/home/JourneySection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Marquee />
      <MissionSection />
      <AiGeniusSection />
      <FourFacetsSection />
      <WhatImCreatingSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
