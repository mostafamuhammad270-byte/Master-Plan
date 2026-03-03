import React from "react";
import { motion } from "framer-motion";

const EcosystemCard = ({
  title,
  subtitle,
  icon: Icon,
  delay,
  bgColor,
  textColor,
  titleColor,
  isDark,
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: delay }}
      className={`rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg transition-transform hover:-translate-y-2 cursor-pointer
        ${isDark ? "bg-black" : bgColor || "bg-white"}
      `}
    >
      <div className="mb-4">{Icon}</div>
      <h3
        className={`text-xl font-bold mb-2 ${isDark ? "text-white" : titleColor || "text-black"}`}
      >
        {title}
      </h3>
      <p
        className={`text-sm font-medium ${isDark ? "text-gray-400" : textColor || "text-gray-500"}`}
      >
        {subtitle}
      </p>
    </motion.div>
  );
};

export default EcosystemCard;
