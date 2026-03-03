import React from "react";
import { motion } from "framer-motion";
import { Zap, Brain, Lock, Server } from "lucide-react";
import logo from "../../../assets/logo.png";

export default function Mission() {
  return (
    <section className="bg-black pt-16 pb-32 px-6 text-white overflow-hidden border-t-4 border-neutral-900 border-b-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative w-full max-w-[500px] aspect-square mx-auto flex items-center justify-center py-10">
          <div className="absolute z-20 w-24 h-24 rounded-full bg-black flex items-center justify-center border-2 border-red-800 shadow-[0_0_40px_rgba(220,38,38,0.5)]">
            <img
              src={logo}
              alt="Pharaonx"
              className="w-12 h-12 object-contain"
            />
          </div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full border border-red-900/40 shadow-[inset_0_0_50px_rgba(220,38,38,0.1)]"></div>
            <div className="absolute inset-[15%] rounded-full border border-red-900/50"></div>
            <div className="absolute inset-[30%] rounded-full border border-red-800/60"></div>
            <div className="absolute inset-[45%] rounded-full border border-red-700/70 shadow-[0_0_30px_rgba(220,38,38,0.3)]"></div>

            <div className="absolute w-[80%] h-[1px] bg-red-900/50" />
            <div className="absolute h-[80%] w-[1px] bg-red-900/50" />

            <div className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2 z-30">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/50">
                  <Zap className="w-7 h-7" fill="currentColor" />
                </div>
                <span className="text-xs font-bold whitespace-nowrap text-white drop-shadow-md">
                  Rapid Response
                </span>
              </motion.div>
            </div>

            <div className="absolute top-[26%] right-[16%] translate-x-1/2 -translate-y-1/2 z-30">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/50">
                  <Brain className="w-7 h-7" fill="currentColor" />
                </div>
                <span className="text-xs font-bold whitespace-nowrap text-white drop-shadow-md">
                  AI-Driven Analysis
                </span>
              </motion.div>
            </div>

            <div className="absolute bottom-[16%] right-[22%] translate-x-1/2 translate-y-1/2 z-30">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/50">
                  <Lock className="w-7 h-7" fill="currentColor" />
                </div>
                <span className="text-xs font-bold whitespace-nowrap text-white drop-shadow-md">
                  Zero Trust Architecture
                </span>
              </motion.div>
            </div>

            <div className="absolute bottom-[22%] left-[20%] -translate-x-1/2 translate-y-1/2 z-30">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 border-2 border-red-500 rounded bg-black flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                  <Server className="w-7 h-7 text-red-500" />
                </div>
                <span className="text-xs font-bold whitespace-nowrap text-white drop-shadow-md">
                  STABLE CONNECTIONS
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left lg:pl-10"
        >
          <h3
            className="text-red-500 font-bold tracking-wider text-xl mb-4"
            style={{ fontFamily: "serif" }}
          >
            OUR MISSION
          </h3>
          <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-tight mb-8 font-sans">
            DEFENDING THE PERIMETER <br />
            OF YOUR <span className="text-red-600">DIGITAL EXISTENCE</span>
          </h2>
          <p className="text-neutral-400 text-base md:text-lg font-medium leading-relaxed max-w-xl">
            We don't just fix vulnerabilities; we engineer resilience. In an era
            of ceaseless cyber warfare,{" "}
            <span className="text-red-600 font-bold">PharaohX</span> stands as
            the unbreakable shield between your enterprise and chaos.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
