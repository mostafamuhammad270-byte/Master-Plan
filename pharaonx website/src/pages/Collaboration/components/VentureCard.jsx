import React from "react";
import { motion } from "framer-motion";

const VentureCard = ({ icon, title, desc, delay }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-2xl p-8 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center text-center hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow border border-gray-50 group cursor-pointer"
    >
      <div className="mb-2 text-gray-300 font-bold tracking-widest text-lg">
        ...
      </div>

      <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-red-600/30 group-hover:scale-110 transition-transform duration-300">
        <IconComponent size={26} strokeWidth={2.5} />
      </div>

      <h3 className="font-bold text-gray-900 text-lg md:text-xl mb-3">
        {title}
      </h3>
      <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-[200px]">
        {desc}
      </p>
    </motion.div>
  );
};

export default VentureCard;
