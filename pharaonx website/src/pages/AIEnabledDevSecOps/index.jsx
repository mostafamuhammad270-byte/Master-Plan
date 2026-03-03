import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import ContinuousLoopSection from "./components/ContinuousLoopSection";
import WhyDevSecOpsSection from "./components/WhyDevSecOpsSection";
import CoreServicesSection from "./components/CoreServicesSection";
import WorkflowSection from "./components/WorkflowSection";
import CTA from "./components/CTA";

export default function AIEnabledDevSecOps() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen overflow-x-hidden">
      <HeroSection />
      <ContinuousLoopSection />
      <WhyDevSecOpsSection />
      <CoreServicesSection />
      <WorkflowSection />
      <CTA />
    </div>
  );
}
