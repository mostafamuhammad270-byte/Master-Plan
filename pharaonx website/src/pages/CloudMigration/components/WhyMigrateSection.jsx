import React from "react";
import { motion } from "framer-motion";
import { PiggyBank, TrendingUp, Zap, ShieldCheck } from "lucide-react";

export default function WhyMigrateSection() {
  const cards = [
    {
      title: "Reduce Costs",
      description:
        "Shift from current IT infrastructure to a fully dynamic environment reducing operational costs and paying only for what you use.",
      icon: <PiggyBank className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Scalability",
      description:
        "Easily scale your resources up or down rapidly to optimally manage peak usage patterns effectively.",
      icon: <TrendingUp className="w-6 h-6 text-red-600" />,
    },
    {
      title: "High Availability",
      description:
        "Ensure business continuity with automated backups and recovery features built natively into the cloud.",
      icon: <Zap className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Security",
      description:
        "Leverage cloud-scale threat protection, network compliance, and granular access control logic.",
      icon: <ShieldCheck className="w-6 h-6 text-red-600" />,
    },
  ];

  return (
    <section className="bg-white py-24 px-4 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-black text-black">
            Why Migrate?
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-[0_5px_20px_rgb(0,0,0,0.05)] border border-red-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="mb-6 bg-red-50 w-12 h-12 flex items-center justify-center rounded-lg group-hover:bg-red-600 transition-colors duration-300">
                {React.cloneElement(card.icon, {
                  className:
                    "w-6 h-6 text-red-600 group-hover:text-white transition-colors duration-300",
                })}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
