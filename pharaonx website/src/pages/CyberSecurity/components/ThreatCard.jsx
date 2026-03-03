import React from "react";
import { motion } from "framer-motion";

const ThreatCard = ({ title, desc, delay, isSolidRed }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={`rounded-2xl p-6 md:p-8 flex flex-col items-start h-full ${
        isSolidRed
          ? "bg-[#e52d27] text-white"
          : "bg-white text-gray-900 border border-red-100"
      }`}
    >
      <h3
        className={`font-bold text-lg md:text-xl mb-4 ${isSolidRed ? "text-white" : "text-red-500"}`}
      >
        {title}
      </h3>
      <p
        className={`text-xs leading-relaxed font-medium ${isSolidRed ? "text-white/90" : "text-gray-500"}`}
      >
        {desc}
      </p>
    </motion.div>
  );
};

export default ThreatCard;
