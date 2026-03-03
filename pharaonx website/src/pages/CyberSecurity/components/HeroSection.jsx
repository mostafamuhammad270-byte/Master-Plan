import React from "react";
import { motion } from "framer-motion";
import bgImage from "../../../assets/back.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-black pb-10">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-80 mix-blend-screen"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/90"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 pt-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase mb-6 tracking-widest drop-shadow-md"
        >
          Cyber <span className="text-red-500">Security</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-24 h-1 bg-red-600 mx-auto mb-6 transform origin-center"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-sm md:text-base tracking-wide max-w-2xl mx-auto leading-relaxed"
        >
          Defending sensitive data against the evolving landscape of digital
          threats. Resilient, flexible, and uncompromising protection.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
