import React from "react";
import { motion } from "framer-motion";
import { PhoneCall, MessageSquare, Fingerprint, PieChart } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      title: "Omnichannel Routing",
      desc: "Automatically route interactions from any channel to the best-equipped agent based on skill mapping and load capacity.",
      icon: <PhoneCall className="w-6 h-6 text-red-600" />,
    },
    {
      title: "AI Co-pilot",
      desc: "Real-time acoustic analysis and transcription help agents with suggested responses and live sentiment tracking.",
      icon: <MessageSquare className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Workforce Identity",
      desc: "Secure MFA login, SSO integration, and strict RBAC ensures only authorized personnel access sensitive PII.",
      icon: <Fingerprint className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Advanced Analytics",
      desc: "Historical and real-time dashboards track AHT, CSAT, FCR, and agent performance to drive continuous improvement.",
      icon: <PieChart className="w-6 h-6 text-red-600" />,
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
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Core Capabilities
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0f0f0f] p-8 border border-white/5 hover:border-red-600/40 hover:bg-black transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-900/10 rounded-bl-full -mr-8 -mt-8 group-hover:bg-red-600/20 transition-colors"></div>

              <div className="mb-6 relative z-10 w-12 h-12 bg-white/5 flex items-center justify-center rounded-lg border border-white/10 group-hover:border-red-600/30 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3 relative z-10">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed relative z-10">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
