import React from "react";
import { motion } from "framer-motion";
import {
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProcessSection() {
  const navigate = useNavigate();
  const steps = [
    { name: "Requirements", icon: <ClipboardList className="w-5 h-5" /> },
    { name: "Design", icon: <PenTool className="w-5 h-5" /> },
    { name: "Development", icon: <Code2 className="w-5 h-5" /> },
    { name: "Testing", icon: <ShieldCheck className="w-5 h-5" /> },
    { name: "Deployment", icon: <Rocket className="w-5 h-5" /> },
  ];

  return (
    <section className="bg-black pt-24 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center mb-20 hidden md:block">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-2">
            The Process
          </h2>
          <p className="text-gray-500 text-sm italic">
            A systematic approach to guaranteed delivery.
          </p>
        </motion.div>

        <div className="flex justify-between items-center mt-16 relative">
          <div className="absolute left-[10%] right-[10%] h-[1px] bg-red-900/30 top-1/2 -translate-y-1/2 z-0"></div>

          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center z-10 w-24"
              >
                <div className="w-14 h-14 bg-black border border-red-900/50 rounded-lg flex items-center justify-center text-white mb-4 rotate-45 transform hover:scale-110 transition-transform shadow-[0_0_15px_rgba(220,38,38,0.1)]">
                  <div className="-rotate-45 text-red-500">{step.icon}</div>
                </div>
                <h4 className="text-white text-xs font-bold">{step.name}</h4>
              </motion.div>
              {idx < steps.length - 1 && (
                <div className="text-red-900 z-10 opacity-50 text-xs">
                  {">"}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="w-full bg-red-600 py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            Build smarter systems for your business.
          </h2>
          <p className="text-white/90 text-sm mb-8 font-medium max-w-2xl mx-auto">
            Ready to transform your operations? Let's engineer a solution that
            scales with your ambition.
          </p>
          <button
            onClick={() => navigate("/partnership")}
            className="bg-white text-red-600 px-8 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.2)]"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
