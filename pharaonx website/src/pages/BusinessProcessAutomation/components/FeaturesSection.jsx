import React from "react";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      title: "Workflow Automation",
      desc: "Design and deploy custom bots to handle data entry, email processing, and file management without human interaction.",
    },
    {
      title: "System Integration",
      desc: "Seamlessly connect your ERP, CRM, and legacy systems to create a unified data ecosystem that speaks one language.",
    },
    {
      title: "Advanced Reporting",
      desc: "Generate real-time insights and dashboards automatically, giving stakeholders instant access to critical KPIs.",
    },
    {
      title: "Process Optimization",
      desc: "Continuous monitoring and refinement of automated processes to ensure maximum efficiency over time.",
    },
  ];

  return (
    <section className="bg-black py-20 px-4 relative border-t-[8px] border-[#111]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="border-t-2 border-red-600 pt-6"
            >
              <h3 className="text-red-500 font-bold text-sm mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
