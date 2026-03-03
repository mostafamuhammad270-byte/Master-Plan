import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import EfficiencyRedefinedSection from "./components/EfficiencyRedefinedSection";
import WhyChooseBPASection from "./components/WhyChooseBPASection";
import FeaturesSection from "./components/FeaturesSection";
import CTASection from "./components/CTASection";

export default function BusinessProcessAutomation() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen overflow-x-hidden">
      <HeroSection />
      <EfficiencyRedefinedSection />
      <WhyChooseBPASection />
      <FeaturesSection />
      <CTASection />
    </div>
  );
}
