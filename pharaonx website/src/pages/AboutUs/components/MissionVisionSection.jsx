import React from "react";
import SectionItem from "./SectionItem";

const MissionVisionSection = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-20 bg-white flex flex-col gap-24">
      <SectionItem
        title="Our Mission"
        text="At Pharaonx, we define the value by integrate cutting-edge technologies, cybersecurity, and cloud-first strategies to deliver reliable, scalable, and secure digital infrastructure. Our mission is to serve as a trusted partner to our clients, while fostering a culture of innovation, service excellence, and continuous learning across our team."
        delay={0.1}
      />

      <SectionItem
        title="Our Vision"
        text="To be the unbeatable Rival in MENA's digital evolution — delivering secure, intelligent, and resilient IT solutions and Services that empower organizations to innovate without limitation."
        delay={0.2}
      />
    </section>
  );
};

export default MissionVisionSection;
