import React from "react";
import { motion } from "framer-motion";
import ProtectionCard from "./ProtectionCard";

const ProtectionSection = () => {
  const protections = [
    {
      title: "Control Access",
      desc: "Restrict access to sensitive information. Limit access based on user roles, and only to the amount of data needed.",
      delay: 0,
      isDark: false,
    },
    {
      title: "Multi-Factor Authentication",
      desc: "Require users to verify their identity using a second factor in addition to passwords.",
      delay: 0.1,
      isDark: true,
    },
    {
      title: "Secure Your Network",
      desc: "Ensure networks are protected with firewalls and encryption. Never use open or unsecured Wi-Fi connections.",
      delay: 0.2,
      isDark: false,
    },
    {
      title: "Safeguard Your Data",
      desc: "Use proper encryption, strong backups, and secure storage methods to protect sensitive information.",
      delay: 0.3,
      isDark: true,
    },
  ];

  return (
    <section className="w-full py-16 px-6 bg-white mb-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">
            HOW TO PROTECT <span className="text-red-500">YOUR BUSINESS</span>
          </h2>
        </motion.div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full items-stretch">
          {protections.map((item, idx) => (
            <ProtectionCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProtectionSection;
