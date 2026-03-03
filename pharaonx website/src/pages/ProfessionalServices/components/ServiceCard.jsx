import React from "react";
import { motion } from "framer-motion";

const ServiceCard = ({ icon, title, desc, delay }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      className="bg-[#1f2127] rounded-xl p-8 md:p-10 border border-white/5 shadow-2xl flex flex-col items-start hover:bg-[#252830] transition-colors"
    >
      <div className="text-red-500 mb-6">
        <IconComponent size={32} />
      </div>
      <h3 className="text-white font-bold text-lg mb-3 tracking-wide">
        {title}
      </h3>
      <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
};

export default ServiceCard;
