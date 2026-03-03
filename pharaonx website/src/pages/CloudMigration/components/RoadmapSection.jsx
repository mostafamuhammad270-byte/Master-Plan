import React from "react";
import { motion } from "framer-motion";

export default function RoadmapSection() {
  const steps = [
    {
      num: "1",
      title: "Assessment",
      desc: "Analyzing current infrastructure.",
    },
    { num: "2", title: "Planning", desc: "Strategic architecture design." },
    { num: "3", title: "Migration", desc: "Executing step-by-step transfer." },
    { num: "4", title: "Validation", desc: "Testing integrity & security." },
    { num: "5", title: "Optimization", desc: "Post-migration performance." },
  ];

  return (
    <section className="bg-black py-24 px-4 overflow-hidden relative">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-black text-white mb-20"
        >
          The Roadmap
        </motion.h2>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-6 left-[10%] right-[10%] h-[2px] bg-red-900/40 hidden md:block z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-[4px] border-red-600 text-red-600 font-bold text-xl mb-4 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                  {step.num}
                </div>
                <h3 className="text-white font-bold text-[15px] mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs italic opacity-80">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
