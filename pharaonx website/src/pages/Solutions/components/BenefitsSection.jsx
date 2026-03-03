import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import BenefitCard from "./BenefitCard";

const BenefitsSection = () => {
  const benefits = [
    "Enables workforces to work from anywhere on any device, in a secure manner",
    "Enables digital transformation with integrated security across hybrid environments",
    "Eliminates security holes in your environment and reduces the risk of lateral movement",
    "Optimize and evolve the legacy traditional perimeter-based security architectures to be more cybersecurity resilient",
  ];

  return (
    <section className="w-full py-24 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight mb-4 uppercase text-black">
            BENEFITS OF OUR SOLUTIONS CARDS STRATEGY
          </h2>
          <div className="w-48 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {benefits.map((text, idx) => (
            <BenefitCard key={idx} text={text} delay={idx * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
