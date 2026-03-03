import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import NextGenCXSection from "./components/NextGenCXSection";
import FeaturesSection from "./components/FeaturesSection";
import GlobalScaleSection from "./components/GlobalScaleSection";

export default function CallCenterAsAService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen">
      <HeroSection />
      <NextGenCXSection />
      <FeaturesSection />
      <GlobalScaleSection />
    </div>
  );
}
