import React from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  ShieldCheck,
  BarChart,
  GitMerge,
  Activity,
  Code,
  CheckCircle2,
} from "lucide-react";
import ExpertiseCard from "./ExpertiseCard";

const ExpertiseSection = () => {
  const cards = [
    { icon: Cloud, title: "Cloud Migration", delay: 0 },
    { icon: ShieldCheck, title: "Cyber Security", delay: 0.1 },
    { icon: BarChart, title: "Data Analytics", delay: 0.2 },
    { icon: GitMerge, title: "Network Flow", delay: 0.3 },
    { icon: Activity, title: "Pharaonx Core", delay: 0.4, isRed: true },
    { icon: Code, title: "App Dev", delay: 0.5 },
  ];

  const bulletPoints = [
    "Our team of highly skilled engineers and consultants.",
    "On-site engineers and technical installation services support.",
    "Design, implementation and installation services.",
    "Disaster Recovery Services and Enterprise Business Solutions.",
  ];

  return (
    <section className="w-full py-20 px-6 bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        {/* Left Side: Text Details */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-start gap-4 mb-6"
          >
            <div className="w-1.5 h-12 bg-red-600 shrink-0 rounded-full mt-1"></div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900">
              PharaohX Expertise
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 pl-5"
          >
            PHARAOHX's highly trained and experienced technical consultants and
            engineers provide a wide range of professional services that focus
            precisely on your organization's IT needs. We maximize uptime and
            deliver robust disaster recovery solutions tailored for enterprise
            resilience.
          </motion.p>

          <div className="flex gap-1 pl-5 text-gray-400 mb-6 font-bold tracking-widest text-xl">
            ...
          </div>

          <ul className="space-y-4 mb-10 pl-5">
            {bulletPoints.map((point, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  className="text-red-600 shrink-0 mt-0.5"
                  size={18}
                  fill="currentColor"
                  stroke="white"
                />
                <span className="text-gray-600 text-sm md:text-sm font-medium leading-relaxed">
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="ml-5 self-start px-8 py-3 bg-red-600 text-white font-bold rounded shadow-[0_4px_14px_rgba(220,38,38,0.4)] hover:bg-red-700 hover:shadow-[0_6px_20px_rgba(220,38,38,0.6)] transition-all flex items-center gap-2"
          >
            Contact Us <span className="text-lg">→</span>
          </motion.button>
        </div>

        {/* Right Side: Grid */}
        <div className="relative rounded-3xl p-6 md:p-10 bg-[#f7f7f7] border border-gray-100 shadow-inner">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 relative z-10">
            {cards.map((card, idx) => (
              <ExpertiseCard key={idx} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
