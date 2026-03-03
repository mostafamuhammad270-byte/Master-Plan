import React from "react";
import { motion } from "framer-motion";

export default function EfficiencyRedefinedSection() {
  return (
    <section className="bg-[#111] py-24 px-4 relative border-t-2 border-red-600">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2"
        >
          <div className="w-16 h-1 bg-red-600 mb-8"></div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            Efficiency Redefined. <br />
            <span className="text-gray-500">Scalability Unlocked.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2"
        >
          <p className="text-gray-400 text-sm leading-relaxed mb-10">
            In today's fast-paced digital landscape, manual workflows are the
            bottleneck to growth. Pharaonx BPA solutions analyze, re-engineer,
            and automate your core business functions. We don't just speed
            things up; we eliminate errors and free your workforce to focus on
            high-value strategic initiatives.
          </p>

          <div className="flex gap-12">
            <div>
              <h3 className="text-white text-5xl font-black mb-2">40%</h3>
              <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                Cost Reduction
              </p>
            </div>
            <div>
              <h3 className="text-white text-5xl font-black mb-2">2x</h3>
              <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                Output Velocity
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
