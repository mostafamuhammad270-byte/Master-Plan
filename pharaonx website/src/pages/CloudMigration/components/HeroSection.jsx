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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tight uppercase"
        >
          Cloud <br />
          <span className="text-red-600">Migration</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-6"
        >
          Failure-proof your infrastructure with seamless, secure transition
          strategies.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white text-sm md:text-md max-w-3xl mx-auto leading-relaxed font-semibold mt-8"
        >
          We redefine how enterprises move to the cloud. By dissecting complex
          legacy systems and re-architecting for modern agility, Pharaonx
          ensures your data lands safely, securely, and ready to scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="w-16 h-1 bg-red-600 mx-auto mt-8"
        ></motion.div>
      </div>
    </section>
  );
}
