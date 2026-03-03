import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Settings, BrainCircuit, Globe } from "lucide-react";
import FeatureCard from "./FeatureCard";

const WhyImportantSection = () => {
  const cards = [
    {
      icon: ShieldCheck,
      title: "Defense",
      desc: "Proactive strategies against evolving cyber threats and attack vectors.",
      delay: 0,
      isOffsetRow: false,
    },
    {
      icon: Settings,
      title: "Continuity",
      desc: "Ensuring uninterrupted operations and infrastructure resilience.",
      delay: 0.1,
      isOffsetRow: true,
    },
    {
      icon: BrainCircuit,
      title: "Research",
      desc: "Discovering new attack vectors and analyzing vulnerabilities.",
      delay: 0.2,
      isOffsetRow: false,
    },
    {
      icon: Globe,
      title: "Global Safety",
      desc: "Maintaining security across multiple regions and infrastructures.",
      delay: 0.3,
      isOffsetRow: true,
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        {/* Left Side: Text Details */}
        <div className="flex flex-col relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 border-none leading-tight uppercase relative">
              WHY IS <span className="text-red-600">CYBERSECURITY</span>
              <br className="hidden md:block" />
              IMPORTANT?
            </h2>
            <div className="w-16 h-1 bg-red-600 mt-6"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base leading-relaxed space-y-8 max-w-lg font-medium pr-4"
          >
            <p>
              In the linked world of today, sophisticated cyberdefense
              initiatives are beneficial to everybody. Individuals, a
              cybersecurity key role is to keep their environment private, and
              to be safe from malware such as family pictures.
            </p>
            <p>
              Critical infrastructure, such as hospitals, power plants, and
              financial service providers, is in need for everyone. Maintaining
              the operation of our society depends on the security of these and
              other institutions.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Staggered Grid */}
        <div className="relative lg:ml-auto w-full max-w-lg">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Column 1 */}
            <div className="flex flex-col">
              <FeatureCard {...cards[0]} />
              <FeatureCard {...cards[2]} />
            </div>

            {/* Column 2 */}
            <div className="flex flex-col">
              <FeatureCard {...cards[1]} />
              <FeatureCard {...cards[3]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyImportantSection;
