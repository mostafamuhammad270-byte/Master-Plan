import React from "react";
import { motion } from "framer-motion";
import { Box, Settings, Target, Zap } from "lucide-react";

export default function WorkflowSection() {
  const steps = [
    {
      num: "1",
      title: "Integration",
      desc: "Connect Pharaonx bots directly into existing pipelines.",
      icon: <Box className="w-5 h-5 text-red-600" />,
    },
    {
      num: "2",
      title: "Automation",
      desc: "Machine learning triggers security scans upon commit.",
      icon: <Settings className="w-5 h-5 text-red-600" />,
    },
    {
      num: "3",
      title: "Monitoring",
      desc: "Continuous threat detection ensures application purity in prod.",
      icon: <Target className="w-5 h-5 text-red-600" />,
    },
    {
      num: "4",
      title: "Optimization",
      desc: "AI identifies architectural flaws and hardens defenses.",
      icon: <Zap className="w-5 h-5 text-red-600" />,
    },
  ];

  return (
    <section className="bg-white py-24 px-4 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-black text-black uppercase tracking-widest mb-4">
            The Workflow
          </h2>
          <p className="text-gray-500 text-sm">
            A seamless integration into your existing ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 relative">
          <div className="absolute top-10 left-[10%] right-[10%] h-[1px] bg-gray-200 z-0 hidden md:block"></div>

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col items-center z-10"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-md">
                  {step.icon}
                </div>
                <div className="absolute top-0 right-0 bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                  {step.num}
                </div>
              </div>
              <h4 className="text-black text-sm font-bold mb-2">
                {step.title}
              </h4>
              <p className="text-gray-500 text-xs px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
