"use client";

import { LoadingScreen } from "@/components/animations/LoadingScreen";
import { AuroraGradient } from "@/components/animations/Background";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/About";
import { EducationSection } from "@/components/sections/Education";
import { ContactSection } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      <LoadingScreen />
      <AuroraGradient />
      
      <Navbar />
      
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
