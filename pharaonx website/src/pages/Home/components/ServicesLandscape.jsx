import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../../../assets/logo.png";
import Hexagon from "./Hexagon";

export default function ServicesLandscape() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <section className="bg-black pt-16 pb-0 px-4 overflow-hidden -mt-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-white mb-4 text-center"
        >
          Services Landscape
        </motion.h2>
        <div className="w-16 h-1 bg-red-600 mb-20 mx-auto"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-start w-full max-w-[1200px] mx-auto scale-[0.55] sm:scale-75 md:scale-90 lg:scale-100 origin-top pb-32"
        >
          <div className="flex flex-col space-y-[15px] mt-[102px]">
            <Hexagon
              onClick={() => handleNavigate("/ecosystem/cloud-migration")}
            >
              <span className="text-[13px] font-bold leading-snug text-neutral-200">
                Cloud
                <br />
                Migration
              </span>
            </Hexagon>
            <Hexagon onClick={() => handleNavigate("/ecosystem/ccaas")}>
              <span className="text-[13px] font-bold leading-snug text-neutral-300">
                Call Center as a<br />
                Service (CCaaS)
              </span>
            </Hexagon>
            <Hexagon
              onClick={() =>
                handleNavigate("/ecosystem/business-process-automation")
              }
            >
              <span className="text-[13px] font-bold leading-snug">
                Business
                <br />
                Process
                <br />
                Automation
              </span>
            </Hexagon>
          </div>

          <div className="flex flex-col space-y-[15px] -ml-[45px]">
            <Hexagon>
              <span className="text-[14px] font-bold leading-snug text-neutral-200">
                XDR as a<br />
                service
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[14px] font-bold leading-snug">
                NAC as a<br />
                service
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[14px] font-bold leading-snug">
                WAF as a<br />
                service
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[12px] font-bold leading-snug">
                Real Time
                <br />
                Vulnerability
                <br />
                scanning as a<br />
                service
              </span>
            </Hexagon>
          </div>

          <div className="flex flex-col space-y-[15px] mt-[102px] -ml-[45px]">
            <Hexagon
              onClick={() =>
                handleNavigate("/ecosystem/business-application-development")
              }
            >
              <span className="text-[13px] font-bold leading-snug text-white">
                Business
                <br />
                Application
                <br />
                Development
              </span>
            </Hexagon>

            <Hexagon isCenter={true}>
              <img
                src={logo}
                alt="Pharaonx Logo"
                className="w-[70px] h-[70px] object-contain mb-2 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]"
              />
              <span className="text-[14px] font-black tracking-widest text-[#ea580c] leading-none mb-1">
                PHARAONX
              </span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-[#ea580c]/60 leading-none">
                NO LIMITATIONS
              </span>
            </Hexagon>

            <Hexagon>
              <span className="text-[14px] font-bold leading-snug text-neutral-200">
                Threat
                <br />
                Hunting
                <br />
                Services
              </span>
            </Hexagon>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col space-y-[15px] -ml-[45px]">
            <Hexagon>
              <span className="text-[12px] font-bold leading-snug text-neutral-200">
                Insider Risk
                <br />
                Management as a<br />
                service
              </span>
            </Hexagon>
            <Hexagon
              onClick={() => handleNavigate("/ecosystem/ai-enabled-devsecops")}
            >
              <span className="text-[14px] font-bold leading-snug text-[#ffedd5] drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                AI-Enabled
                <br />
                DevSecOps
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[13px] font-bold leading-snug">
                OT Security
                <br />
                Reporting
                <br />
                services
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[13px] font-bold leading-snug">
                Firewall
                <br />
                auditing as a<br />
                service
              </span>
            </Hexagon>
          </div>

          {/* Col 5 */}
          <div className="flex flex-col space-y-[15px] mt-[102px] -ml-[45px]">
            <Hexagon>
              <span className="text-[14px] font-bold leading-snug">
                NDR as a<br />
                service
              </span>
            </Hexagon>
            <Hexagon>
              <span className="text-[14px] font-bold leading-snug">
                Central
                <br />
                Logging
                <br />
                SIEM
              </span>
            </Hexagon>
            <Hexagon
              onClick={() => handleNavigate("/ecosystem/ai-agent-solutions")}
            >
              <span className="text-[14px] font-bold leading-snug text-neutral-300">
                AI Agent
                <br />
                Solutions
              </span>
            </Hexagon>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
