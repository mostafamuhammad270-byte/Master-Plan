import React from "react";
import { motion } from "framer-motion";
import { Cloud, Code, Fingerprint, Eye } from "lucide-react";

export default function CoreServicesSection() {
  const services = [
    {
      title: "Secure CI/CD",
      desc: "Hardened pipelines ensuring only verified code reaches production environments.",
      icon: <Cloud className="w-5 h-5" />,
    },
    {
      title: "Code Analysis",
      desc: "Deep semantic analysis of your codebase to find logic errors and vulnerabilities.",
      icon: <Code className="w-5 h-5" />,
    },
    {
      title: "Vuln. Scanning",
      desc: "Automated dependency and container scanning to keep your stack clean.",
      icon: <Fingerprint className="w-5 h-5" />,
    },
    {
      title: "Monitoring",
      desc: "24/7 transparent surveillance of your application and infrastructure.",
      icon: <Eye className="w-5 h-5" />,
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
          <p className="text-red-700 font-bold text-[10px] tracking-widest uppercase mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Core Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] border border-white/5 p-8 rounded-lg relative overflow-hidden group hover:border-red-600/30 transition-colors"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-red-600 group-hover:h-full transition-all duration-300"></div>
              <div className="text-red-600 mb-6">{svc.icon}</div>
              <h3 className="text-white font-bold text-sm mb-3">{svc.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
