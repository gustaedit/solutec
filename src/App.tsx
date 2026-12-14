import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { ServicesSection } from "./components/ServicesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { PackagesSection } from "./components/PackagesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { AboutSection } from "./components/AboutSection";
import { CtaSection, Footer } from "./components/CtaFooter";
import type { PortfolioCategory } from "./content";

export default function App() {
  const [activePortfolioCategory, setActivePortfolioCategory] =
    useState<PortfolioCategory>("Todos");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F3EC] text-[#2D241C]">
        <Navbar />
        <main>
          <Hero />
          <ProblemSection />
          <ServicesSection
            onSelectPortfolioCategory={setActivePortfolioCategory}
          />
          <PortfolioSection
            activeCategory={activePortfolioCategory}
            onSelectCategory={setActivePortfolioCategory}
          />
          <PackagesSection />
          <HowItWorksSection />
          <AboutSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
