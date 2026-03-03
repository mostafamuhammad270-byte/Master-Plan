import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const BenefitCard = ({ text, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className="bg-[#f9f9f9] rounded-2xl p-8 flex flex-col items-start shadow-sm border border-neutral-100 hover:shadow-md transition-shadow"
    >
      <div className="mb-4 text-red-600">
        <Check size={28} strokeWidth={3} />
      </div>
      <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
        {text}
      </p>
    </motion.div>
  );
};

export default BenefitCard;
