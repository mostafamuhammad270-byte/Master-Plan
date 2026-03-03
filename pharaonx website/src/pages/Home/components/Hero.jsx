import React from "react";
import videoBg from "../../../assets/hero back.mp4";
import { ChevronRight } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-100 mix-blend-screen pointer-events-none"
      >
        <source src={videoBg} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-black/80 to-black/90 pointer-events-none z-0"></div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 flex flex-col items-center justify-center text-center min-h-screen">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-900/50 bg-red-950/30 text-red-500 text-sm font-medium tracking-wide mb-8">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          System Secure
        </div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-3xl md:text-5xl font-black tracking-tight mb-2 uppercase drop-shadow-lg"
        >
          Welcome At
        </motion.h2>
        <div className="h-[80px] md:h-[120px] lg:h-[150px] mb-6 flex items-center justify-center">
          <TypeAnimation
            sequence={["PHARAONX", 3000, "", 1500]}
            wrapper="h1"
            cursor={true}
            repeat={Infinity}
            speed={40}
            deletionSpeed={30}
            className="text-red-600 text-6xl md:text-7xl lg:text-8xl font-black tracking-widest custom-glitch-text uppercase"
            style={{ fontFamily: "'JejuHallasan', cursive, sans-serif" }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-gray-300 text-base md:text-xl font-light tracking-wider mb-8 uppercase max-w-4xl"
        >
          The art of secure digital transformation
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-neutral-400 text-sm md:text-base max-w-3xl leading-relaxed mb-12"
        >
          Advanced threat detection and uncompromising defense for modern
          enterprises. We protect your assets when the world sleeps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 mb-24 justify-center"
        >
          <button
            onClick={() => {
              const section = document.getElementById("matrix");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold tracking-wider rounded transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer hover:scale-105 hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
          >
            GET STARTED
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => navigate("/solutions")}
            className="px-8 py-4 bg-transparent hover:bg-white text-white hover:text-black font-bold tracking-wider rounded border border-white transition-all duration-300 group cursor-pointer hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            VIEW SOLUTIONS
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12 mt-auto"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-black text-white mb-2">
              99%
            </span>
            <span className="text-xs font-bold text-neutral-500 tracking-widest uppercase">
              Uptime
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-black text-white mb-2">
              24/7
            </span>
            <span className="text-xs font-bold text-neutral-500 tracking-widest uppercase">
              Monitoring
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-black text-white mb-2">
              0s
            </span>
            <span className="text-xs font-bold text-neutral-500 tracking-widest uppercase">
              Latency
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-black text-white mb-2">
              +500
            </span>
            <span className="text-xs font-bold text-neutral-500 tracking-widest uppercase">
              Clients
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
