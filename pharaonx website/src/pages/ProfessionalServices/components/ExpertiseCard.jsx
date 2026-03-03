import React from "react";
import { motion } from "framer-motion";

const ExpertiseCard = ({ icon, title, isRed, delay }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={`relative rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-md transition-all hover:-translate-y-1 ${
        isRed
          ? "bg-red-600 border border-red-500 shadow-red-600/20"
          : "bg-white border border-gray-100"
      }`}
    >
      {/* Decorative dashed lines in background for card */}
      {!isRed && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl opacity-20">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="100"
              x2="100"
              y2="0"
              stroke="#ef4444"
              strokeWidth="0.5"
              strokeDasharray="2 4"
            />
          </svg>
        </div>
      )}

      <div className={`mb-3 ${isRed ? "text-white" : "text-red-600"}`}>
        <IconComponent size={32} />
      </div>
      <h3
        className={`font-bold text-xs md:text-sm uppercase tracking-wider ${isRed ? "text-white" : "text-gray-800"}`}
      >
        {title}
      </h3>
    </motion.div>
  );
};

export default ExpertiseCard;
