import React from "react";
import HeroSection from "./components/HeroSection";
import EcosystemSection from "../../components/EcosystemSection";
import TeamSection from "../../components/TeamSection";
import MissionVisionSection from "./components/MissionVisionSection";
import StatsSection from "./components/StatsSection";
import HistorySection from "./components/HistorySection";

const AboutUs = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      <HeroSection />
      <MissionVisionSection />
      <StatsSection />
      <HistorySection />
      <EcosystemSection />
      <TeamSection />
    </div>
  );
};

export default AboutUs;
