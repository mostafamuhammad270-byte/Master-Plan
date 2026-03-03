import React from "react";
import { motion } from "framer-motion";
import { Cog, Zap, Shield, Search } from "lucide-react";

export default function TransformingWorkflowsSection() {
  const benefits = [
    {
      title: "Automation",
      desc: "Delegate repetitive tasks to autonomous agents that work 24/7 without fatigue.",
      icon: <Cog className="w-5 h-5 text-red-600" />,
    },
    {
      title: "Faster Decisions",
      desc: "Accelerate critical choices with instant data analysis and predictive modeling.",
      icon: <Zap className="w-5 h-5 text-red-600" />,
    },
    {
      title: "Reduced Workload",
      desc: "Free up human capital for high-value creative play by offloading the minutiae.",
      icon: <Shield className="w-5 h-5 text-red-600" />,
    },
    {
      title: "Intelligent Insights",
      desc: "Gain deep understanding of customer behavior through advanced pattern recognition.",
      icon: <Search className="w-5 h-5 text-red-600" />,
    },
  ];

  return (
    <section className="bg-white py-24 px-4 w-full relative border-t-4 border-red-600">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-l-4 border-red-600 pl-6 mb-16 max-w-3xl"
        >
          <h2 className="text-3xl font-black text-black mb-4">
            Transforming Business Workflows
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Our AI agents don't just automate; they think, adapt, and evolve
            with your business needs. By integrating deep learning with
            real-time data processing, we create digital workflows that handle
            complex cognitive tasks with zero latency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-gray-100 p-6 rounded-lg border border-white/5 hover:border-red-600/30 transition-colors"
            >
              <div className="mb-6">{benefit.icon}</div>
              <h3 className="text-black font-bold text-sm mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
