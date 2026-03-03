import React from "react";
import HeroSection from "./components/HeroSection";
import ImportanceSection from "./components/ImportanceSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import FooterCTA from "../../components/FooterCTA";

const DataCenter = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-neutral-900">
      <HeroSection />
      <ImportanceSection />
      <CapabilitiesSection />
      <FooterCTA />
    </div>
  );
};

export default DataCenter;
