import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ImplementationProcessSection() {
  const navigate = useNavigate();
  const steps = [
    {
      num: "1",
      title: "Design",
      desc: "We blueprint the neural architecture tailored to your specific upstream KPIs.",
    },
    {
      num: "2",
      title: "Integration",
      desc: "Software fit modules are built into existing pipelines with zero downtime.",
    },
    {
      num: "3",
      title: "Training",
      desc: "Rigorous model training using your proprietary data to ensure accuracy.",
    },
    {
      num: "4",
      title: "Deployment",
      desc: "Live launch with real-time monitoring and continuous optimization loops.",
    },
  ];

  return (
    <section className="bg-white pt-24 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center mb-20 hidden md:block">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-black text-black uppercase tracking-widest mb-2">
            Implementation Process
          </h2>
          <p className="text-gray-500 text-sm italic">
            A systematic approach to deploying intelligence into your ecosystem.
          </p>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute top-8 left-[10%] right-[10%] h-[1px] bg-red-900/20 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10 w-full">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center px-4"
              >
                <div className="w-16 h-16 bg-white rounded-full border-2 border-red-100 flex items-center justify-center text-red-600 font-black text-2xl mb-4 shadow-[0_5px_15px_rgba(220,38,38,0.1)]">
                  {step.num}
                </div>
                <h3 className="text-black font-bold text-sm mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-xs italic opacity-80 max-w-[200px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-red-600 py-16 text-center mt-12 md:mt-24">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
            Empower your business with AI.
          </h2>
          <p className="text-white/90 text-sm mb-8 font-medium">
            Don't get left behind. The future of automation is here.
          </p>
          <button
            onClick={() => navigate("/partnership")}
            className="bg-white text-red-600 px-8 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg shadow-black/20"
          >
            Explore Solutions
          </button>
        </div>
      </div>
    </section>
  );
}
