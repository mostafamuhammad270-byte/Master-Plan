import React from "react";
import { motion } from "framer-motion";

export default function CapabilitiesSection() {
  const capabilities = [
    {
      num: "01",
      title: "Workflow Automation",
      desc: "End-to-end task handling with zero human intervention. We map your critical workflows and deploy agents to optimize every step.",
    },
    {
      num: "02",
      title: "Data Analysis",
      desc: "Transform raw data into actionable strategies. Our agents scan petabytes of information to find the golden needles in the haystack.",
    },
    {
      num: "03",
      title: "Virtual Assistants",
      desc: "Deploy LLM-driven chat interfaces that handle customer interactions, internal requests, and routine data queries 24/7/365.",
    },
    {
      num: "04",
      title: "AI Integration",
      desc: "Seamless connection variables cross your existing legacy software stack without disrupting current operations.",
    },
  ];

  return (
    <section className="bg-[#111] py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-wide">
            Our Capabilities
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
            >
              <div className="text-red-600 font-bold text-xs mb-4">
                {cap.num}
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{cap.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">
                {cap.desc}
              </p>

              <button className="text-white text-[10px] font-bold uppercase tracking-widest hover:text-red-500 transition-colors flex items-center space-x-1">
                <span>Learn More</span>
                <span className="text-red-500">{">"}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
