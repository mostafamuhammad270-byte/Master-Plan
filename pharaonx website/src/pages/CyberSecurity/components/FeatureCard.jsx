import React from "react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, desc, delay, isOffsetRow }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay }}
      className={`bg-white border border-gray-100 rounded-lg p-5 shadow-[0_4px_15px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.08)] transition-all flex flex-col items-start ${
        isOffsetRow ? "mt-4 lg:mt-8" : "mb-4 lg:mb-8"
      }`}
    >
      <div className="mb-1 text-gray-300 font-bold tracking-widest text-lg">
        ...
      </div>

      <div
        className={`mb-3 ${title === "Defense" || title === "Global Safety" ? "text-red-600" : "text-gray-700"}`}
      >
        <IconComponent size={28} />
      </div>

      <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
        {title}
      </h3>

      <p className="text-gray-400 text-[10px] md:text-xs leading-relaxed max-w-[150px]">
        {desc}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
