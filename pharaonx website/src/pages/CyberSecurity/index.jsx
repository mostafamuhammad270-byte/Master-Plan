import React from "react";
import HeroSection from "./components/HeroSection";
import WhyImportantSection from "./components/WhyImportantSection";
import ThreatsSection from "./components/ThreatsSection";
import ProtectionSection from "./components/ProtectionSection";
import FooterCTA from "../../components/FooterCTA";

const CyberSecurity = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-neutral-900">
      <HeroSection />
      <WhyImportantSection />
      <ThreatsSection />
      <ProtectionSection />
      <FooterCTA />
    </div>
  );
};

export default CyberSecurity;
