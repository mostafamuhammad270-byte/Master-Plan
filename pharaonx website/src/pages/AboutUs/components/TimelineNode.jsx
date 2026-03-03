import React from "react";
import { motion } from "framer-motion";

const TimelineNode = ({ item, index }) => {
  const isLeft = item.align === "left";

  return (
    <div
      className={`relative flex items-center justify-between w-full mb-8 ${isLeft ? "flex-row-reverse" : ""}`}
    >
      {/* Spacer for the opposite side */}
      <div className="hidden md:block w-5/12"></div>

      {/* Timeline Dot */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 border-4 border-black z-10 md:block hidden"></div>

      {/* Content Box */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
        className={`w-full md:w-5/12 flex flex-col ${isLeft ? "md:items-end md:text-right" : "md:items-start md:text-left"} pl-8 md:pl-0 relative`}
      >
        {/* Mobile Dot */}
        <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-red-600 md:hidden"></div>

        <h3 className="text-2xl font-bold text-red-600">{item.year}</h3>
        <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
        {item.description && (
          <p className="text-sm text-gray-400">{item.description}</p>
        )}
      </motion.div>
    </div>
  );
};

export default TimelineNode;
