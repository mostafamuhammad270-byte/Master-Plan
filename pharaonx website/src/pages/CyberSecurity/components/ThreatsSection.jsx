import React from "react";
import { motion } from "framer-motion";
import ThreatCard from "./ThreatCard";

const ThreatsSection = () => {
  const threats = [
    {
      title: "Phishing",
      desc: "Fraudulent emails attempting to steal sensitive information such as credentials or credit card details.",
      delay: 0,
      isSolidRed: false,
    },
    {
      title: "Social Engineering",
      desc: "Attackers manipulate victims into revealing confidential data or clicking malicious links.",
      delay: 0.1,
      isSolidRed: true,
    },
    {
      title: "Ransomware",
      desc: "Malicious software designed to block access to files until a ransom is paid.",
      delay: 0.2,
      isSolidRed: false,
    },
    {
      title: "Malware",
      desc: "Software designed to gain unauthorized access or cause damage to systems.",
      delay: 0.3,
      isSolidRed: true,
    },
  ];

  return (
    <section className="w-full bg-black py-20 px-6 mt-12 mb-12">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-widest uppercase mb-4">
            TYPES OF CYBERSECURITY THREATS
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        {/* Threats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full items-stretch">
          {threats.map((threat, idx) => (
            <ThreatCard key={idx} {...threat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreatsSection;
