import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Coins, Zap, Target } from "lucide-react";

export default function WhyChooseBPASection() {
  const cards = [
    {
      title: "Increased Productivity",
      desc: "Automated processes execute tasks at machine speed with logic-based predictability.",
      icon: <TrendingUp className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Reduced Costs",
      desc: "Slash administrative overhead by eliminating manual data entry routines.",
      icon: <Coins className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Faster Workflows",
      desc: "Accelerate approvals and data transfers within and between departments.",
      icon: <Zap className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Better Accuracy",
      desc: "Eliminate human data errors with fully scripted, rule-based digital interactions.",
      icon: <Target className="w-5 h-5 text-red-500" />,
    },
  ];

  return (
    <section className="bg-white py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tight mb-4">
            Why Choose BPA?
          </h2>
          <p className="text-gray-500 text-sm">
            Unlock potential by reducing manual tasks and minimizing errors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-[0_5px_15px_rgb(0,0,0,0.03)] border border-gray-100 hover:shadow-xl hover:border-red-100 transition-all duration-300"
            >
              <div className="mb-6 bg-red-50 w-12 h-12 flex items-center justify-center rounded-lg">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {card.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
