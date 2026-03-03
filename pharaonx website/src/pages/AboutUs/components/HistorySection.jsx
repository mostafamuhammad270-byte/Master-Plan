import React from "react";
import { motion } from "framer-motion";
import TimelineNode from "./TimelineNode";

const timelineData = [
  {
    year: "2015",
    title: "Foundation",
    description: "",
    align: "left",
  },
  {
    year: "2015",
    title: "Foundation",
    description:
      "PharaonX is established with a vision for next-generation cybersecurity solutions.",
    align: "right",
  },
  {
    year: "2015",
    title: "Foundation",
    description:
      "PharaonX is established with a vision for next-generation cybersecurity solutions.",
    align: "left",
  },
  {
    year: "2026",
    title: "Foundation",
    description:
      "PharaonX is established with a vision for next-generation cybersecurity solutions.",
    align: "right",
  },
];

const HistorySection = () => {
  return (
    <section className="w-full py-20 bg-black overflow-hidden px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white uppercase tracking-wider relative"
          >
            Our History
            <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-red-600"></span>
          </motion.h2>
        </div>

        <div className="relative w-full max-w-4xl mx-auto mt-20">
          {/* Vertical Line */}
          <div className="absolute left-[11px] md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-red-800/50"></div>

          <div className="flex flex-col">
            {timelineData.map((item, idx) => (
              <TimelineNode key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
