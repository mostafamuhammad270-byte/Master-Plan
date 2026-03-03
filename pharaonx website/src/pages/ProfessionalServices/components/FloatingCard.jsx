import React from "react";
import { motion } from "framer-motion";

const FloatingCard = ({ icon, title, subtitle, isOffset }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className={`bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-5 flex items-center gap-5 border border-red-600/10 w-full max-w-sm ${isOffset ? "ml-auto" : ""} border-l-[3px] border-l-red-500`}
    >
      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0">
        <IconComponent className="text-red-500" size={20} fill="currentColor" />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 text-sm md:text-base mb-1">
          {title}
        </h4>
        <p className="text-gray-400 text-[10px] md:text-xs">{subtitle}</p>
      </div>
    </motion.div>
  );
};

export default FloatingCard;
