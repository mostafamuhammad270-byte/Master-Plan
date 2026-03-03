import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SubscriptionCard } from "./SubscriptionCard";

const SubscriptionPackagesSection = () => {
  const packages = [
    {
      title: "SMALL-TO-MID SIZE",
      bgMode: "light",
      desc: "Designed for businesses with up to 1000 users. Ideal for organizations looking for an all-in-one, cloud collaboration solution in a single, flexible user subscription.",
      features: ["Up to 1000 Users", "Cloud Deployment", "Flexible Terms"],
      delay: 0,
    },
    {
      title: "LARGE ENTERPRISE",
      bgMode: "dark",
      desc: "Organizations with a mix of on-premises and cloud unified communications. Extend ROI with user-based or enterprise-wide agreements",
      features: ["Unlimited Users", "Hybrid Deployment", "Enterprise Support"],
      delay: 0.2,
    },
    {
      title: "EDUCATION & PUBLIC",
      bgMode: "light",
      desc: "Allow faculty and students to create, meet, and share together or apart. Mix and match deployment models depending on your needs.",
      features: ["Custom Pricing", "Compliance Ready", "Mix & Match"],
      delay: 0.4,
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-black min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-widest mb-2 uppercase">
            ADAPTABLE SUBSCRIPTION PACKAGES
          </h2>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-red-600 tracking-widest mb-6 uppercase">
            FOR YOUR BUSINESS
          </h2>
          <div className="flex items-center gap-4 text-gray-500 text-xs tracking-widest font-bold uppercase">
            <span className="w-8 h-[1px] bg-gray-600"></span>
            choose your scale
            <span className="w-8 h-[1px] bg-gray-600"></span>
          </div>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-6 md:pt-10">
          {packages.map((pkg, idx) => (
            <SubscriptionCard key={idx} {...pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubscriptionPackagesSection;
