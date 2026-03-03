import React from "react";
import { motion } from "framer-motion";
import { Shield, Activity, Cpu, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DefenceMatrix() {
  const navigate = useNavigate();
  const cards = [
    {
      title: "CYBER SECURITY",
      description:
        "Proactive threat hunting and impenetrable firewall architecture designed to withstand state-level intrusion attempts.",
      icon: <Shield className="w-8 h-8 text-red-600" fill="currentColor" />,
      bgIcon: (
        <Shield
          className="w-32 h-32 text-gray-200 aspect-square"
          fill="currentColor"
        />
      ),
    },
    {
      title: "NETWORK SOLUTIONS",
      description:
        "Encrypted infrastructure deployment ensuring your data flows securely through hostile digital environments.",
      icon: <Activity className="w-8 h-8 text-red-600" />,
      bgIcon: <Activity className="w-32 h-32 text-gray-200" />,
    },
    {
      title: "IoT PROTECTION",
      description:
        "Securing the edge. We harden your smart devices against botnet recruitment and unauthorized access points.",
      icon: <Cpu className="w-8 h-8 text-red-600" />,
      bgIcon: <Cpu className="w-32 h-32 text-gray-200" />,
    },
  ];

  return (
    <section
      id="matrix"
      className="bg-neutral-100 pt-16 pb-32 px-6 font-sans text-neutral-900 border-t-4 border-red-600"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase text-black">
            OUR DEFENCE MATRIX
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-lg p-8 relative overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-200 flex flex-col items-start cursor-pointer hover:-translate-y-2"
            >
              <div className="absolute -top-6 -right-6 opacity-30 text-neutral-200 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                {card.bgIcon}
              </div>

              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-6 relative z-10 transition-transform duration-300 group-hover:scale-110">
                {card.icon}
              </div>

              <h3 className="text-xl font-bold tracking-wide mb-4 relative z-10 uppercase text-black">
                {card.title}
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed mb-8 relative z-10 min-h-[80px] font-medium">
                {card.description}
              </p>
              <button
                onClick={() => navigate("/solutions")}
                className="mt-auto cursor-pointer inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-colors relative z-10 group/link"
              >
                Learn more
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
