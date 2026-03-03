import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const CapabilityCard = ({
  icon,
  title,
  desc,
  bulletPoints = [],
  delay,
  isLarge = false,
}) => {
  const IconComponent = icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={`bg-[#fdfdfd] border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all flex flex-col items-start relative overflow-hidden group ${
        isLarge ? "md:row-span-2" : ""
      }`}
    >
      <div className="absolute top-4 right-4 text-gray-200 group-hover:text-red-50 transition-colors">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <IconComponent
            size={120}
            className="absolute -top-4 -right-4 stroke-red-100/30"
            strokeWidth={1}
          />
        </div>
      </div>

      <div className="mb-2 text-gray-300 font-bold text-xl tracking-widest relative z-10">
        ...
      </div>

      <div className="flex w-full items-start justify-between mb-4 relative z-10">
        <h3 className="text-red-600 font-black text-xs md:text-sm tracking-widest uppercase max-w-[80%] leading-relaxed">
          {title}
        </h3>
        <div className="text-red-500 bg-red-50 p-2 rounded-full shrink-0">
          <IconComponent size={20} />
        </div>
      </div>

      <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed font-medium mb-4 relative z-10">
        {desc}
      </p>

      {bulletPoints.length > 0 && (
        <div className="mt-auto pt-4 relative z-10 w-full">
          <div className="mb-2 text-gray-300 font-bold tracking-widest">
            ...
          </div>
          <ul className="space-y-3 mt-4">
            {bulletPoints.map((pt, i) => (
              <li key={i} className="flex flex-col gap-1 text-[11px]">
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  <span className="text-gray-600 font-medium">{pt.title}</span>
                </div>
                {pt.desc && (
                  <span className="text-gray-400 pl-6">{pt.desc}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
};

export default CapabilityCard;
