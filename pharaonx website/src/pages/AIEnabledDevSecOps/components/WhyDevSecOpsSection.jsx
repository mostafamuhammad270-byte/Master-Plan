import React from "react";
import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Cpu, Eye } from "lucide-react";

export default function WhyDevSecOpsSection() {
  const features = [
    {
      title: "Faster Deployments",
      desc: "Eliminate security bottlenecks by automating compliance checks for code pushed to production CI/CD pipelines.",
      icon: <Rocket className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Secure Lifecycle",
      desc: "Embed security from design to deployment. Protect your SDLC with immutable policies.",
      icon: <ShieldCheck className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Automated Testing",
      desc: "AI-driven SAST and DAST tools run autonomously, identifying flaws without human intervention.",
      icon: <Cpu className="w-6 h-6 text-red-600" />,
    },
    {
      title: "Continuous Monitoring",
      desc: "Real-time observability into your production environment. Detect anomalies and stop exploits.",
      icon: <Eye className="w-6 h-6 text-red-600" />,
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
          <h2 className="text-3xl md:text-4xl font-black text-black uppercase">
            Why DevSecOps?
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
              className="bg-white border text-center p-8 hover:shadow-[0_10px_30px_rgb(220,38,38,0.1)] border-gray-100 hover:border-red-200 transition-all duration-300"
            >
              <div className="mb-6 flex justify-center">
                <div className="w-12 h-12 bg-red-50 flex items-center justify-center border border-red-100 rounded rotate-45">
                  <div className="-rotate-45">{feature.icon}</div>
                </div>
              </div>
              <h3 className="text-sm font-bold text-red-600 mb-4 uppercase tracking-widest">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
