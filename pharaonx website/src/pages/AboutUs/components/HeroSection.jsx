import React from "react";
import { motion } from "framer-motion";
import backImg from "../../../assets/back.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-wide uppercase"
        >
          <span className="text-white block">Defending</span>
          <span className="text-red-600 block mt-2">The Future</span>
        </motion.h1>
      </div>
    </section>
  );
};

export default HeroSection;
