import React from "react";
import { motion } from "framer-motion";
import { Rocket, Eye, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ValuePropSection() {
  const navigate = useNavigate();
  const props = [
    {
      title: "Rapid Deployment",
      desc: "Reduce time-to-market by 40% with automated pipelines and CI/CD integration.",
      icon: <Rocket className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Max Performance",
      desc: "Low-latency architecture designed for high-throughput global applications.",
      icon: <Eye className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Zero Downtime",
      desc: "Superb BCDR (Business Continuity/Disaster Recovery) means never experiencing an outage.",
      icon: <ShieldAlert className="w-5 h-5 text-red-500" />,
    },
  ];

  return (
    <section className="bg-black py-20 px-4 relative flex flex-col items-center">
      <div className="max-w-5xl mx-auto w-full text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white"
        >
          <span className="text-red-500">Move Faster.</span> Scale Smarter.{" "}
          <span className="text-red-600">Stay Secure.</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24 w-full">
        {props.map((prop, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col items-center text-center px-4"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 text-red-500 border border-white/10 shadow-[0_0_15px_rgba(220,38,38,0.15)]">
              {prop.icon}
            </div>
            <h3 className="text-white font-bold text-sm mb-2">{prop.title}</h3>
            <p className="text-gray-400 text-xs leading-relaxed max-w-[250px]">
              {prop.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="w-full bg-red-600 py-16 text-center transform scale-x-110">
        <div className="max-w-4xl mx-auto scale-x-[0.9]">
          <h2 className="text-2xl md:text-4xl font-black text-white mb-6">
            Ready to modernize your infrastructure?
          </h2>
          <p className="text-white/90 text-sm mb-8 font-medium">
            Join the hundreds of enterprises that have successfully migrated
            with Pharaonx.
          </p>
          <button
            onClick={() => navigate("/partnership")}
            className="bg-white text-red-600 px-8 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg shadow-black/20"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
