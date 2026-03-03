import React from "react";
import { motion } from "framer-motion";
import TeamMemberCard from "../pages/AboutUs/components/TeamMemberCard";

const teamData = {
  leadership: [
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
  ],
  members: [
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
    { name: "Ahmed Tarek", role: "CEO" },
  ],
};

const TeamSection = () => {
  return (
    <section className="w-full py-20 px-4 bg-white font-sans">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-black text-black tracking-widest uppercase mb-4 text-center"
        >
          Leadership & Team Members
        </motion.h2>
        <div className="w-16 h-1 bg-red-600 mb-16 mx-auto"></div>

        <div className="w-full mb-16">
          <div className="flex items-center gap-3 mb-12 border-l-4 border-red-600 pl-3">
            <h3 className="text-lg font-bold text-black border-red-600">
              Leadership
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12 place-items-center w-full max-w-4xl mx-auto">
            {teamData.leadership.map((member, idx) => (
              <TeamMemberCard
                key={`leader-${idx}`}
                name={member.name}
                role={member.role}
                delay={idx * 0.15}
              />
            ))}
          </div>
        </div>

        <div className="w-full mb-8">
          <div className="flex items-center gap-3 mb-12 border-l-4 border-red-600 pl-3">
            <h3 className="text-lg font-bold text-black border-red-600">
              Team Members
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12 place-items-center w-full max-w-4xl mx-auto">
            {teamData.members.map((member, idx) => (
              <TeamMemberCard
                key={`member-${idx}`}
                name={member.name}
                role={member.role}
                delay={idx * 0.15 + 0.3}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
