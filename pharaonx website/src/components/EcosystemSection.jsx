import React, { useState } from "react";
import {
  TrendingUp,
  Trophy,
  MonitorSmartphone,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import EcosystemCard from "./EcosystemCard";
import EcosystemModal from "./EcosystemModal";

const EcosystemSection = () => {
  const [selectedCardData, setSelectedCardData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (cardData) => {
    setSelectedCardData(cardData);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedCardData(null);
    setIsModalOpen(false);
  };

  const cardsInfo = [
    {
      title: "AppnovaX",
      subtitle: "business Application",
      icon: <TrendingUp className="w-10 h-10 text-red-600" />,
      isDark: true,
      delay: 0.1,
    },
    {
      title: "BrandPulse",
      subtitle: "Markting",
      icon: <Trophy className="w-10 h-10 text-red-600" />,
      isDark: false,
      delay: 0.2,
    },
    {
      title: "PharaonX 3C Nexus",
      subtitle: "Cloud Connectivity Computing",
      icon: <MonitorSmartphone className="w-10 h-10 text-red-600" />,
      bgColor: "bg-red-900",
      textColor: "text-red-300",
      titleColor: "text-white",
      isDark: false,
      delay: 0.3,
    },
    {
      title: "Managed Cyber Resilience",
      subtitle: "Cyber Security",
      icon: <ShieldCheck className="w-10 h-10 text-red-600" />,
      bgColor: "bg-red-900",
      textColor: "text-red-300",
      titleColor: "text-white",
      isDark: false,
      delay: 0.4,
    },
    {
      title: "PharaonX Bridge Academy",
      subtitle: "Learning",
      icon: <GraduationCap className="w-10 h-10 text-red-600" />,
      isDark: true,
      delay: 0.5,
    },
  ];

  return (
    <section className="w-full py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase text-black">
            OUR SUCCESS STORIES
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {cardsInfo.slice(0, 3).map((card, idx) => (
            <EcosystemCard
              key={idx}
              {...card}
              onClick={() => openModal(card)}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full md:w-2/3 mx-auto">
          {cardsInfo.slice(3, 5).map((card, idx) => (
            <EcosystemCard
              key={idx + 3}
              {...card}
              onClick={() => openModal(card)}
            />
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <EcosystemModal
        isOpen={isModalOpen}
        onClose={closeModal}
        cardData={selectedCardData}
      />
    </section>
  );
};

export default EcosystemSection;
