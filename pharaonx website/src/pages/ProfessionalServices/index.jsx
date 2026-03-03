import React from "react";
import HeroSection from "./components/HeroSection";
// We will import more components here as we build them
import ExpertiseSection from "./components/ExpertiseSection";
import BusinessBenefitsSection from "./components/BusinessBenefitsSection";
import ValueAddedServicesSection from "./components/ValueAddedServicesSection";

const ProfessionalServices = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-neutral-900">
      <HeroSection />
      <ExpertiseSection />
      <BusinessBenefitsSection />
      <ValueAddedServicesSection />
    </div>
  );
};

export default ProfessionalServices;
