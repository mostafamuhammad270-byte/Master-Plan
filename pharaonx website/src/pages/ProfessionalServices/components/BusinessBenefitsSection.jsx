import React from "react";
import { motion } from "framer-motion";
import { Users, Rocket } from "lucide-react";
import FloatingCard from "./FloatingCard";

const BusinessBenefitsSection = () => {
  const benefitsList = [
    "Access to technologies with high level certifications and diverse experience.",
    "Implementation of industry-recognized best practices.",
    "Reduced risk through proactive monitoring and management.",
    "Knowledge share among your team to get the best out of the service.",
    "Your IT team's focus on core competencies.",
  ];

  return (
    <section className="w-full py-24 px-6 bg-[#f7f8f9]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">
        {/* Left Side: Floating Cards */}
        <div className="flex flex-col gap-6 md:pr-10 relative">
          <FloatingCard
            icon={Users}
            title="Expert Team"
            subtitle="Certified professionals ready to deploy"
          />
          <FloatingCard
            icon={Rocket}
            title="Target Field"
            subtitle="Meeting your goals and problems"
            isOffset={false}
          />
        </div>

        {/* Right Side: Benefits Details */}
        <div className="flex flex-col pl-4 md:pl-12 border-l border-gray-200 relative">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-black text-gray-900 mb-8 tracking-tight"
          >
            Business Benefits:
          </motion.h2>

          <ul className="space-y-6">
            {benefitsList.map((benefit, idx) => (
              <React.Fragment key={idx}>
                <motion.li
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-1.5 h-1.5 rounded-sm bg-red-600 mt-2 shrink-0"></div>
                  <p className="text-gray-500 text-xs md:text-sm font-medium leading-relaxed">
                    {benefit}
                  </p>
                </motion.li>
                {/* Visual separator for the second to last item to match design */}
                {idx === 3 && (
                  <div className="text-gray-300 text-center font-bold tracking-widest leading-none my-2">
                    ***
                  </div>
                )}
              </React.Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BusinessBenefitsSection;
