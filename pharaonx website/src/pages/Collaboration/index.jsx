import React from "react";
import HeroSection from "./components/HeroSection";
import ConnectedSolutionsSection from "./components/ConnectedSolutionsSection";
import JointVenturesSection from "./components/JointVenturesSection";
import SubscriptionPackagesSection from "./components/SubscriptionPackagesSection";

const Collaboration = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans text-neutral-900">
      <HeroSection />
      <ConnectedSolutionsSection />
      <JointVenturesSection />
      <SubscriptionPackagesSection />
    </div>
  );
};

export default Collaboration;
