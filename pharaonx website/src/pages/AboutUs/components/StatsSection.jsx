import React from "react";
import { motion } from "framer-motion";
import StatItem from "./StatItem";

const StatsSection = () => {
  return (
    <section className="w-full py-20 px-4 bg-gray-50 flex flex-col items-center justify-center text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xl md:text-2xl font-bold text-red-600 mb-12"
      >
        "Securing the future, one byte at a time."
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-16 md:gap-32 items-center justify-center w-full max-w-4xl">
        <StatItem number="500+" text="Satisfied Clients" />
        <StatItem number="99.9%" text="Threat Detection" />
      </div>
    </section>
  );
};

export default StatsSection;
