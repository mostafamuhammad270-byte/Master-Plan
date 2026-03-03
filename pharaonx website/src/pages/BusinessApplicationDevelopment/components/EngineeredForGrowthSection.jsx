import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Cloud, GitMerge, Star } from "lucide-react";

export default function EngineeredForGrowthSection() {
  const features = [
    {
      title: "Tailored Solutions",
      desc: "Software built specifically for your unique business logic, ensuring perfect fit and optimal performance.",
      icon: <Lightbulb className="w-5 h-5 text-black" />,
    },
    {
      title: "Scalable Architecture",
      desc: "Systems designed to handle growth effortlessly, from 100 to 1,000,000 users seamlessly.",
      icon: <Cloud className="w-5 h-5 text-black" />,
    },
    {
      title: "Workflow Automation",
      desc: "Eliminate manual redundancies, streamlining operations for high-value activities.",
      icon: <GitMerge className="w-5 h-5 text-black" />,
    },
    {
      title: "System Integration",
      desc: "Maintain a unified data flow by connecting new custom tools with legacy business components.",
      icon: <Star className="w-5 h-5 text-black" />,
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
          className="text-center mb-16"
        >
          <p className="text-red-600 font-bold text-xs tracking-widest uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-black uppercase">
            Engineered for Growth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-t-4 border-red-50 p-8 shadow-[0_5px_20px_rgb(0,0,0,0.05)] hover:border-red-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6 bg-gray-100 w-10 h-10 flex items-center justify-center rounded">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
