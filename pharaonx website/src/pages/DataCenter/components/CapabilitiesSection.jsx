import React from "react";
import { motion } from "framer-motion";
import {
  Database,
  Code,
  Wifi,
  Share2,
  Check,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import CapabilityCard from "./CapabilityCard";

// For the third card, it has extra bullet points

const CapabilitiesSection = () => {
  const capabilities = [
    {
      icon: Database,
      title: "DATA CENTER COMPUTING & STORAGE SOLUTIONS",
      desc: "Providing integrated solutions for data center computing and storage, offering high-performance computing and enterprise storage.",
      delay: 0,
    },
    {
      icon: Code,
      title: "DATACENTER SOFTWARE-DEFINED NETWORKS",
      desc: "SDN brings numerous benefits to your data center, including improved network agility and automation with centralized management.",
      delay: 0.1,
    },
    {
      icon: Wifi,
      title: "DATACENTER SWITCHING SOLUTIONS",
      desc: "DC switching enables performance for high-capacity environments, delivering low latency, scalability, and high availability.",
      delay: 0.2,
    },
    {
      icon: Share2,
      title: "CONVERGED INFRASTRUCTURE",
      desc: "Flexible infrastructure solutions designed to simplify management and increase efficiency through integrated systems.",
      delay: 0.3,
    },
    {
      icon: Share2, // Reusing icon for the large card
      title: "DATACENTER SWITCHING SOLUTION",
      desc: "SDN brings numerous benefits to your data center, including improved network agility and automation with centralized management.",
      bulletPoints: [
        { title: "Access Controls" },
        { title: "Threat Protection" },
        { title: "Segmentation" },
      ],
      isLarge: true,
      delay: 0.4,
    },
    {
      icon: Check,
      title: "TAILORED SOLUTIONS",
      desc: "Specialized engineering and implementing technology environments built to meet the unique requirements of each organization.",
      delay: 0.5,
    },
    {
      icon: TrendingUp,
      title: "PERFORMANCE PLATFORM",
      desc: "Enable optimal performance, availability, and scalability of your infrastructure with monitoring and automation solutions.",
      delay: 0.6,
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-[#f7f8f9]">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight mb-2 uppercase flex items-center justify-center gap-2">
            OUR <span className="text-red-600">CAPABILITIES</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        {/* Masonry-like Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full items-start">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <CapabilityCard {...capabilities[0]} />
            <CapabilityCard {...capabilities[2]} />
            <CapabilityCard {...capabilities[5]} />
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            <CapabilityCard {...capabilities[1]} />
            <CapabilityCard {...capabilities[3]} />
            <CapabilityCard {...capabilities[6]} />
          </div>

          {/* Column 3 - Large Card */}
          <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-1 h-full">
            <div className="h-full">
              <CapabilityCard {...capabilities[4]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
