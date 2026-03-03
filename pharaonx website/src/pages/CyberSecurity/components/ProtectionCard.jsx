import React from "react";
import { motion } from "framer-motion";

const ProtectionCard = ({ title, desc, delay, isDark }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`rounded-xl p-6 md:p-8 flex flex-col items-start h-full border ${
        isDark
          ? "bg-black text-white border-black"
          : "bg-[#e52d27] text-white border-transparent"
      }`}
    >
      <h3 className="font-bold text-sm md:text-base lg:text-lg mb-3 leading-snug max-w-[80%]">
        {title}
      </h3>
      <p
        className={`text-[10px] md:text-[11px] font-medium leading-relaxed ${isDark ? "text-gray-400" : "text-white/90"}`}
      >
        {desc}
      </p>
    </motion.div>
  );
};

export default ProtectionCard;
