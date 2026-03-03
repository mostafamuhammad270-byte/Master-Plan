import React from "react";
import { motion } from "framer-motion";

export default function MigrationServicesSection() {
  const services = [
    {
      title: "Cloud Readiness",
      features: ["Infrastructure Check", "Risk Analysis", "ROI Calculation"],
    },
    {
      title: "App Migration",
      features: ["Rehosting (Lift & Shift)", "Replatforming", "Refactoring"],
    },
    {
      title: "Data Transfer",
      features: ["Database Migration", "Mass Data Move", "Zero-downtime Sync"],
    },
    {
      title: "Security & Compliance",
      features: ["Identity Setup", "Compliance Mapping", "Threat Detection"],
    },
    {
      title: "Optimization",
      features: ["Cost Management", "Performance Tuning", "Right-sizing Nodes"],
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
          className="mb-12"
        >
          <p className="text-red-600 font-bold text-sm tracking-widest uppercase mb-2">
            Our Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Migration Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] border border-white/5 p-6 rounded-lg hover:border-red-600/30 hover:bg-black transition-all duration-300 group"
            >
              <h3 className="text-red-500 font-bold text-lg mb-4">
                {svc.title}
              </h3>
              <ul className="space-y-3">
                {svc.features.map((feature, fIdx) => (
                  <li
                    key={fIdx}
                    className="flex items-start text-xs text-gray-400 group-hover:text-gray-300 transition-colors"
                  >
                    <span className="text-red-600 mr-2 mt-0.5 mt-0">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
