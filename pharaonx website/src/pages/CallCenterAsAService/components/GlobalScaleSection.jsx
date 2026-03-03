import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function GlobalScaleSection() {
  const navigate = useNavigate();
  return (
    <section className="bg-black py-20 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center mb-20 hidden md:flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-24 h-24 rounded-full bg-red-900/20 flex items-center justify-center border border-red-600/30 mb-8 relative"
        >
          <div className="absolute inset-0 rounded-full border border-red-600/10 animate-ping"></div>
          <Globe className="w-10 h-10 text-red-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-4">
            Unbound by Geography
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Hire the best talent anywhere in the world. Pharaonx CCaaS operates
            purely in the cloud, allowing your agents to log in securely from
            home or branch offices while maintaining enterprise-grade voice
            quality and data compliance.
          </p>
        </motion.div>
      </div>

      <div className="w-full bg-red-600 py-16 text-center transform scale-x-110 mt-12">
        <div className="max-w-4xl mx-auto px-4 scale-x-[0.9]">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
            Elevate Customer Satisfaction
          </h2>
          <p className="text-white/90 text-sm mb-8 font-medium max-w-2xl mx-auto">
            Ready to upgrade your contact center? Migrate to the cloud with zero
            downtime and unlimited scalability.
          </p>
          <button
            onClick={() => navigate("/partnership")}
            className="bg-white text-red-600 px-8 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.2)]"
          >
            Schedule a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
