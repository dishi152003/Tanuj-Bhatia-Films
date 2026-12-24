"use client";

import { useState, useCallback } from "react";
import { Navbar } from "./Navbar";
import { ClapperboardIntro } from "./ClapperboardIntro";
import { CinemaPolish } from "./CinemaPolish";
import { HeroSection } from "./HeroSection";
import { ManifestoBand } from "./ManifestoBand";
import { SelectedWork } from "./SelectedWork";
import { ColorGradeShowcase } from "./ColorGradeShowcase";
import { ScreeningHighlight } from "./ScreeningHighlight";
import { AchievementsArchive } from "./AchievementsArchive";
import { OurClients } from "./OurClients";
import { ContactFooter } from "./ContactFooter";
import { ShowreelModal } from "./ShowreelModal";

export function HomeExperience() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  const handleOpenInquiry = useCallback((subject?: string) => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#0d0c0b] text-[#eee9e0]">
      <ClapperboardIntro />
      <CinemaPolish />
      <Navbar />
      <HeroSection onOpenShowreel={() => setShowreelOpen(true)} />
      <ManifestoBand />
      <SelectedWork onOpenInquiry={handleOpenInquiry} />
      <ColorGradeShowcase />
      <ScreeningHighlight />
      <AchievementsArchive />
      <OurClients />
      <ContactFooter
        inquiryOpen={inquiryOpen}
        inquirySubject={inquirySubject}
        onOpenInquiry={handleOpenInquiry}
        onCloseInquiry={() => setInquiryOpen(false)}
      />
      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </main>
  );
}
