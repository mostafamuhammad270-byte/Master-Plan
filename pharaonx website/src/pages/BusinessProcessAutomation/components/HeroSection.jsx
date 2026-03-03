import React from "react";
import { motion } from "framer-motion";
import bgImage from "../../../assets/back.jpg";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-black pb-10">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-80 mix-blend-screen"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block"
        >
          <span className="border border-red-600/30 bg-red-900/40 text-red-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Future of Work
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tight uppercase"
        >
          Business <br />
          Process <br />
          <span className="text-red-600">Automation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mt-6"
        >
          Streamline your operations with intelligent workflows. We build the
          digital infrastructure that powers the next generation of industry
          leaders.
        </motion.p>
      </div>
    </section>
  );
}
