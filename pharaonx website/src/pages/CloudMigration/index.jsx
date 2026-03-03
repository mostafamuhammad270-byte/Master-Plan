import React, { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import WhyMigrateSection from "./components/WhyMigrateSection";
import MigrationServicesSection from "./components/MigrationServicesSection";
import RoadmapSection from "./components/RoadmapSection";
import ValuePropSection from "./components/ValuePropSection";

export default function CloudMigration() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black min-h-screen overflow-x-hidden">
      <HeroSection />
      <WhyMigrateSection />
      <MigrationServicesSection />
      <RoadmapSection />
      <ValuePropSection />
    </div>
  );
}
