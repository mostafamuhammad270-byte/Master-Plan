import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Video, UsersRound } from "lucide-react";
import VentureCard from "./VentureCard";

const JointVenturesSection = () => {
  const ventures = [
    {
      icon: MessageSquare,
      title: "Collaboration Endpoint",
      desc: "Providing tools and services to enhance team productivity and communication.",
      delay: 0,
    },
    {
      icon: Video,
      title: "Videoconference",
      desc: "Reliable video communication tools for meetings and remote teamwork.",
      delay: 0.2,
    },
    {
      icon: UsersRound,
      title: "Conferencing & Messaging",
      desc: "Integrated messaging and conferencing solutions for real-time collaboration.",
      delay: 0.4,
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
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight mb-4">
            IT Joint Ventures
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto"></div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {ventures.map((venture, idx) => (
            <VentureCard key={idx} {...venture} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JointVenturesSection;
