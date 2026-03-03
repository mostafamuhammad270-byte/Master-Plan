import React from "react";
import { MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function OfficeInfo({ title, address, phoneNumbers }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-red-600"></div>
        <h3 className="text-xl font-bold uppercase tracking-wider">{title}</h3>
      </div>
      <div className="flex items-start gap-3 pl-6 text-gray-400 text-sm">
        <MapPin size={18} className="text-red-500 shrink-0 mt-0.5" />
        <p>
          {address.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < address.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </div>
      <div className="flex items-start gap-3 pl-6 text-gray-400 text-sm">
        <Phone size={18} className="text-red-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs text-gray-500 uppercase mb-0.5">TELEPHONE</p>
          {phoneNumbers.map((phone, index) => (
            <p key={index}>{phone}</p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
