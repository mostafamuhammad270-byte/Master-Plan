import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import TransformingWorkflowsSection from "./components/TransformingWorkflowsSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import ImplementationProcessSection from "./components/ImplementationProcessSection";

export default function AIAgentSolutions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen">
      <HeroSection />
      <TransformingWorkflowsSection />
      <CapabilitiesSection />
      <ImplementationProcessSection />
    </div>
  );
}
