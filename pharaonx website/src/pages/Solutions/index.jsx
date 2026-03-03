import React from "react";
import HeroSection from "./components/HeroSection";
import BenefitsSection from "./components/BenefitsSection";
import EcosystemSection from "../../components/EcosystemSection";

const Solutions = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-neutral-900">
      <HeroSection />
      <BenefitsSection />
      <EcosystemSection />
    </div>
  );
};

export default Solutions;
