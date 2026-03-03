import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Cloud,
  Code,
  ShieldCheck,
  BrainCircuit,
  Activity,
  Headset,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const EcosystemModal = ({ isOpen, onClose, cardData }) => {
  const navigate = useNavigate();

  if (!isOpen || !cardData) return null;

  const defaultServices = [
    {
      title: "Cloud Migration",
      icon: Cloud,
      path: "/ecosystem/cloud-migration",
    },
    {
      title: "Business Application Development",
      icon: Code,
      path: "/ecosystem/business-application-development",
    },
    {
      title: "AI-Enabled DevSecOps",
      icon: ShieldCheck,
      path: "/ecosystem/ai-enabled-devsecops",
    },
    {
      title: "AI Agent Solutions",
      icon: BrainCircuit,
      path: "/ecosystem/ai-agent-solutions",
    },
    {
      title: "Business Process Automation",
      icon: Activity,
      path: "/ecosystem/business-process-automation",
    },
    {
      title: "Call Center as a Service (CCaaS)",
      icon: Headset,
      path: "/ecosystem/ccaas",
    },
  ];

  const handleNavigate = (path) => {
    if (path) {
      navigate(path);
      onClose();
      window.scrollTo(0, 0);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-red-700 w-full relative pt-6 pb-4 px-6 text-center border-b-[6px] border-red-800">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #000 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            ></div>

            <button
              onClick={onClose}
              className="absolute cursor-pointer top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
            >
              <X size={20} />
            </button>

            <h2 className="text-3xl md:text-5xl font-black text-white relative z-10 tracking-wide drop-shadow-md">
              {cardData.title}
            </h2>
          </div>

          <div className="p-4 md:p-6 flex flex-col items-center bg-gray-50 flex-grow">
            <p className="text-gray-500 text-center mb-4 max-w-xl text-sm leading-relaxed">
              {cardData.description ||
                "Critical infrastructure, such as hospitals, power plants, and financial service providers, is in need for everyone. Maintaining the operation of our society depends on the security of these and other institutions."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {(cardData.subServices || defaultServices).map((service, idx) => {
                const IconComp = service.icon || Cloud;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgb(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_8px_25px_rgb(0,0,0,0.08)] transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-2 text-red-600">
                      <IconComp size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2 text-xs md:text-sm leading-snug">
                      {service.title}
                    </h4>
                    <button
                      onClick={() => handleNavigate(service.path)}
                      className="mt-auto px-6 cursor-pointer py-1.5 border border-red-600 text-red-600 font-bold text-[10px] md:text-xs uppercase tracking-wider rounded transition-colors hover:bg-red-600 hover:text-white"
                    >
                      Read More
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EcosystemModal;
