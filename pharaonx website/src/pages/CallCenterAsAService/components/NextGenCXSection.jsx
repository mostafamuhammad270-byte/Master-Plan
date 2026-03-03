import React from "react";
import { motion } from "framer-motion";

export default function NextGenCXSection() {
  return (
    <section className="bg-white py-24 px-4 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2"
        >
          <div className="w-16 h-1 bg-red-600 mb-8 mt-2"></div>
          <h2 className="text-3xl md:text-5xl font-black text-black leading-tight uppercase tracking-tight">
            Next Generation <br />
            <span className="text-red-600">Customer Experience</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2"
        >
          <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
            Outdated, hardware-bound call centers are failing to meet the
            demands of modern consumers. Pharaonx provides a comprehensive Cloud
            Contact Center solution that scales globally out of the box.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed">
            Unify voice, email, chat, SMS, and social media interactions into a
            single, intuitive interface for your agents. Empower them with
            AI-driven insights to resolve issues faster and boost customer
            satisfaction scores instantly.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
