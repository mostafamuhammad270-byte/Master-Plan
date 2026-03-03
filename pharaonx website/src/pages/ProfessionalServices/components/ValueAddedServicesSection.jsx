import React from "react";
import { motion } from "framer-motion";
import { UserCog, TrendingUp, Presentation } from "lucide-react";
import bgImage from "../../../assets/prof sevices section back.png";
import ServiceCard from "./ServiceCard";

const ValueAddedServicesSection = () => {
  const services = [
    {
      icon: UserCog,
      title: "24/7 Rapid Diagnosis",
      desc: "Real-time issue detection and troubleshooting",
      delay: 0,
    },
    {
      icon: TrendingUp,
      title: "Proactive Planning",
      desc: "Preparation for future needs, scaling, and optimization",
      delay: 0.2,
    },
    {
      icon: Presentation,
      title: "Creative Execution",
      desc: "High-quality solutions delivered by expert teams",
      delay: 0.4,
    },
  ];

  return (
    <section className="relative w-full py-24 px-6 overflow-hidden bg-black flex flex-col items-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:w-2/3 lg:w-1/2"
        >
          <div className="flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider mb-2">
              VALUE-ADDED SERVICES
            </h2>
            <div className="w-24 h-1 bg-red-600 mb-8"></div>

            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              We provide a wide range of consulting services designed to support
              growth. We combine technology excellence, operational speed, and
              experienced support teams to deliver solutions that consistently
              exceed expectations.
            </p>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {services.map((svc, idx) => (
            <ServiceCard key={idx} {...svc} />
          ))}
        </div>

        {/* Footer CTA area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col items-center text-center pb-8"
        >
          <p className="text-white font-bold text-lg md:text-xl tracking-wide mb-8">
            Top quality services executed by our devoted, yet creative team.
          </p>
          <button className="bg-white text-red-600 font-bold px-10 py-3 rounded text-sm hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Let's Get In Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueAddedServicesSection;
