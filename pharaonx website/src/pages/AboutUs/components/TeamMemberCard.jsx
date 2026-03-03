import React from "react";
import { motion } from "framer-motion";

const TeamMemberCard = ({ name, role, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: delay }}
      className="flex flex-col items-center group cursor-pointer"
    >
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-200 mb-4 overflow-hidden border-2 border-transparent group-hover:border-red-600 transition-colors duration-300"></div>

      <h4 className="text-black font-bold text-sm md:text-base whitespace-nowrap">
        {name}
      </h4>
      <p className="text-red-600 font-bold text-xs md:text-sm">{role}</p>
    </motion.div>
  );
};

export default TeamMemberCard;
