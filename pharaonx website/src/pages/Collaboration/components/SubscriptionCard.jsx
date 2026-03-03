import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export const FeatureItem = ({ text, isRedText }) => (
  <li className="flex items-center gap-3 mb-3">
    <Check
      size={16}
      className={isRedText ? "text-red-500" : "text-red-600"}
      strokeWidth={3}
    />
    <span
      className={`text-[11px] lg:text-xs font-semibold ${isRedText ? "text-gray-300" : "text-gray-600"}`}
    >
      {text}
    </span>
  </li>
);

export const SubscriptionCard = ({ title, bgMode, desc, features, delay }) => {
  const isDark = bgMode === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={`relative rounded-xl border flex flex-col h-full overflow-hidden ${
        isDark
          ? "bg-black border-red-600 shadow-2xl shadow-red-900/20 transform md:-translate-y-4"
          : "bg-white border-white/10"
      }`}
    >
      {/* Popular Badge for middle card */}
      {isDark && (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-bl-lg">
          POPULAR
        </div>
      )}

      {/* Card Header (Red background for light cards, transparent for dark) */}
      <div
        className={`p-6 md:p-8 flex items-center justify-center text-center ${isDark ? "pt-10" : "bg-[#e53935]"}`}
      >
        <h3
          className={`font-black text-sm md:text-base tracking-widest uppercase ${isDark ? "text-white" : "text-white"}`}
        >
          {title}
        </h3>
      </div>

      {/* Card Body */}
      <div
        className={`p-6 md:p-8 flex flex-col flex-1 ${isDark ? "pt-2" : ""}`}
      >
        <p
          className={`text-[11px] lg:text-xs leading-relaxed mb-8 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          {desc}
        </p>

        <ul className="mb-10 flex-1">
          {features.map((feat, idx) => (
            <FeatureItem key={idx} text={feat} isRedText={isDark} />
          ))}
        </ul>

        <button
          className={`w-full py-3 rounded text-sm font-bold tracking-wider transition-colors border ${
            isDark
              ? "bg-red-600 text-white border-red-600 hover:bg-red-700"
              : "bg-white text-red-600 border-red-600 hover:bg-red-50"
          }`}
        >
          SELECT PLAN
        </button>
      </div>
    </motion.div>
  );
};
