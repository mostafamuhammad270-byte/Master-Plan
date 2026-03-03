import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import EngineeredForGrowthSection from "./components/EngineeredForGrowthSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import ProcessSection from "./components/ProcessSection";

export default function BusinessApplicationDevelopment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen">
      <HeroSection />
      <EngineeredForGrowthSection />
      <CapabilitiesSection />
      <ProcessSection />
    </div>
  );
}
