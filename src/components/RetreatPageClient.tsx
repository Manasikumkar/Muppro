"use client";

import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { StaySection } from "@/components/StaySection";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { DiningSection } from "@/components/DiningSection";
import { GallerySection } from "@/components/GallerySection";
import { PlanVisitSection } from "@/components/PlanVisitSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";

export function RetreatPageClient() {
  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <StaySection />
        <ExperiencesSection />
        <DiningSection />
        <GallerySection />
        <PlanVisitSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}
