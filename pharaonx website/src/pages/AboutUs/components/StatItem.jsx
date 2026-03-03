import React from "react";
import { motion } from "framer-motion";

const StatItem = ({ number, text }) => (
  <div className="flex flex-col items-center">
    <motion.h3
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: "spring" }}
      className="text-3xl md:text-5xl font-bold text-red-600 mb-2"
    >
      {number}
    </motion.h3>
    <p className="text-gray-500 text-sm md:text-base font-medium">{text}</p>
  </div>
);

export default StatItem;
