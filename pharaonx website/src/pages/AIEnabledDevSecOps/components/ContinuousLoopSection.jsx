import React from "react";
import { motion } from "framer-motion";

export default function ContinuousLoopSection() {
  return (
    <section className="bg-black py-20 px-4 relative border-b border-white/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pl-6 md:pl-10 border-l-4 border-red-600"
        >
          <h2 className="text-xl md:text-3xl font-bold text-white mb-4">
            Security isn't a gate. It's a continuous loop.
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Traditional security models slow down deployment. Pharaonx
            integrates <strong className="text-white">adaptive AI</strong>{" "}
            directly into your development lifecycle, predicting vulnerabilities
            before code is ever committed. We shift security left, right, and
            everywhere in between.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
