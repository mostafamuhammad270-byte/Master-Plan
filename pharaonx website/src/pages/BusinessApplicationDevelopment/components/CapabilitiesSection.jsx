import React from "react";
import { motion } from "framer-motion";

export default function CapabilitiesSection() {
  const capabilities = [
    {
      num: "01",
      title: "Web Applications",
      desc: "Progressive Web Apps (PWAs) and Single Page Applications (SPAs) that offer native-like performance without installation barriers.",
    },
    {
      num: "02",
      title: "Enterprise Systems",
      desc: "Robust ERPs, CRMs, and internal management tools built with security and data integrity as top priorities.",
    },
    {
      num: "03",
      title: "API Development",
      desc: "RESTful and GraphQL API architectures that serve as the backbone for software products, third-party, and B2B data exchange.",
    },
    {
      num: "04",
      title: "System Integration",
      desc: "Middleware solutions that synchronize data across your organization, eliminating silos and improving decision-making speed.",
    },
  ];

  return (
    <section className="bg-[#111] py-24 px-4 relative border-t-4 border-red-600">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-wide">
            Our Capabilities
          </h2>
          <p className="text-gray-400 text-sm">
            Comprehensive development services covering every layer of the
            enterprise stack.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              className="flex items-start"
            >
              <div className="text-red-600 font-black text-5xl mr-6 leading-none">
                {cap.num}
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-3">
                  {cap.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
