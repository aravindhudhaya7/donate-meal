"use client";

import React, { useState } from "react";
import { GalleryItem, StoryItem } from "@/data/siteData";
import TopUtilityBar from "./TopUtilityBar";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import SupportSection from "./SupportSection";
import AboutSection from "./AboutSection";
import ImpactStrip from "./ImpactStrip";
import ProgramsSection from "./ProgramsSection";
import TestimonialSection from "./TestimonialSection";
import StoriesSection from "./StoriesSection";
import Footer from "./Footer";
import {
  DonateModal,
  GalleryLightbox,
  StoryModal,
  TaxVolunteerModal,
  VideoModal,
} from "./Modals";

export default function HomeClient() {
  const [donateOpen, setDonateOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [activeGallery, setActiveGallery] = useState<GalleryItem | null>(null);
  const [taxModalState, setTaxModalState] = useState<{
    open: boolean;
    tab: "tax" | "volunteer";
  }>({ open: false, tab: "tax" });

  return (
    <>
      <TopUtilityBar
        onOpenTaxInfo={() => setTaxModalState({ open: true, tab: "tax" })}
      />
      <Navbar onOpenDonate={() => setDonateOpen(true)} />

      <main>
        <HeroSection
          onOpenDonate={() => setDonateOpen(true)}
          onOpenVideo={() => setVideoOpen(true)}
        />
        <SupportSection onOpenDonate={() => setDonateOpen(true)} />
        <AboutSection
          onOpenVideo={() => setVideoOpen(true)}
          onOpenDonate={() => setDonateOpen(true)}
        />
        <ImpactStrip />
        <ProgramsSection />
        <TestimonialSection />
        <StoriesSection onSelectStory={(story) => setActiveStory(story)} />
      </main>

      <Footer
        onOpenTaxInfo={(tab) => setTaxModalState({ open: true, tab })}
        onSelectGallery={(item) => setActiveGallery(item)}
      />

      {/* Interactive Modals */}
      <DonateModal
        isOpen={donateOpen}
        onClose={() => setDonateOpen(false)}
      />
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        onOpenDonate={() => setDonateOpen(true)}
      />
      <StoryModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onOpenDonate={() => setDonateOpen(true)}
      />
      <TaxVolunteerModal
        isOpen={taxModalState.open}
        initialTab={taxModalState.tab}
        onClose={() => setTaxModalState((prev) => ({ ...prev, open: false }))}
      />
      <GalleryLightbox
        item={activeGallery}
        onClose={() => setActiveGallery(null)}
      />
    </>
  );
}
