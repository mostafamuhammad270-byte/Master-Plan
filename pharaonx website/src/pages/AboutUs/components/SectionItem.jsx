import React from "react";
import { motion } from "framer-motion";

const SectionItem = ({ title, text, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      className="flex flex-col md:flex-row items-center justify-between gap-12 w-full"
    >
      <div className="w-full md:w-1/2 flex flex-col items-start text-left">
        <h2 className="text-3xl font-bold text-black mb-2 relative">
          {title}
          <span className="block h-1 w-16 bg-red-600 mt-2"></span>
        </h2>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mt-4 w-full md:w-5/6">
          {text}
        </p>
      </div>

      {/* Grey placeholder box */}
      <div className="w-full md:w-1/2 h-48 md:h-56 bg-gray-200 rounded-lg shadow-sm"></div>
    </motion.div>
  );
};

export default SectionItem;
