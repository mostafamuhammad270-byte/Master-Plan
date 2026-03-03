import React from "react";
import { motion } from "framer-motion";
import { Eye, Shield, Lock, Activity } from "lucide-react";

import bgImage from "../../../assets/back.jpg";
import OrbitalNode from "./OrbitalNode";

const HeroSection = () => {
  const list = [
    "Organizations need to adopt a security model that is adaptable to modern infrastructures, enables mobile workforces, and protects data.",
    "PHARAOHX aims to reduce implicit trust in traditional security architectures.",
    "PHARAOHX adopts SOLUTIONS CARDS framework as the main methodology for our go-to-market solutions offerings and strategy.",
  ];
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-black py-20">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-black/50 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="flex flex-col sm:mt-12 lg:mt-0">
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-red-600 mt-10 font-bold tracking-widest text-sm lg:text-base mb-2 uppercase"
          >
            OUR CAPABILITIES
          </motion.h3>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-[80px] font-black text-white tracking-tight mb-12 drop-shadow-lg"
          >
            Solutions
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <h2 className="text-xl md:text-2xl font-bold text-white mb-6 uppercase tracking-wider">
              PHARAONX SOLUTIONS MODEL
            </h2>
            <ul className="space-y-5">
              {list.map((text, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-red-600 mt-2 shrink-0 shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center mt-12 lg:mt-0">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
            className="relative z-20 w-48 h-48 md:w-64 md:h-64 rounded-full border border-white/20 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 text-center shadow-[0_0_30px_rgba(255,0,0,0.1)]"
          >
            <p className="text-gray-300 text-xs md:text-sm tracking-widest leading-relaxed">
              PREPARE CRITICAL
              <br />
              ENVIROMENT FOR
              <br />
              NEW CYBER ATTACKS
            </p>
          </motion.div>

          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
            <svg viewBox="0 0 400 400" className="w-full h-full max-w-[400px]">
              <circle
                cx="200"
                cy="200"
                r="140"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <OrbitalNode
            icon={Shield}
            label="ACCESS CONTROL"
            angle={-45}
            radius={180}
            delay={0.7}
          />

          <OrbitalNode
            icon={Eye}
            label="MONITORING"
            angle={-135}
            radius={160}
            delay={0.9}
          />

          <OrbitalNode
            icon={Activity}
            label="IOT SEC"
            angle={135}
            radius={170}
            delay={1.1}
          />

          <OrbitalNode
            icon={Lock}
            label="CYBER SEC"
            angle={60}
            radius={190}
            delay={1.3}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
