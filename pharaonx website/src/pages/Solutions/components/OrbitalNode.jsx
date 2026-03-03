import React from "react";
import { motion } from "framer-motion";

const OrbitalNode = ({ icon, label, angle, radius, delay }) => {
  const IconComponent = icon;

  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.div
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{ opacity: 1, x, y }}
      transition={{ duration: 1, delay, type: "spring", bounce: 0.4 }}
      className="absolute top-1/2 left-1/2 -mt-8 -ml-8 flex flex-col items-center justify-center cursor-pointer group"
      whileHover={{ scale: 1.1 }}
    >
      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:bg-white/20 group-hover:border-red-500 transition-all">
        <IconComponent
          size={24}
          className="text-gray-300 group-hover:text-red-500"
        />
      </div>
      <span className="text-[10px] sm:text-xs text-gray-400 font-bold tracking-widest uppercase group-hover:text-white transition-colors text-center w-24">
        {label}
      </span>
    </motion.div>
  );
};

export default OrbitalNode;
