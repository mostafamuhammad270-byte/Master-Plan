import React from "react";
import Hero from "./components/Hero";
import DefenceMatrix from "./components/DefenceMatrix";
import Mission from "./components/Mission";
import Partners from "./components/Partners";
import ServicesLandscape from "./components/ServicesLandscape";
import EcosystemSection from "../../components/EcosystemSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <DefenceMatrix />
      <Mission />
      <ServicesLandscape />
      <EcosystemSection />
      <Partners />
    </div>
  );
}
