import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useAnimationControls } from "framer-motion";
import logo from "../assets/logo.png";

export default function SplashScreen() {
  const navigate = useNavigate();
  const controls = useAnimationControls();

  useEffect(() => {
    async function runAnimationSequence() {
      await controls.start({
        y: ["-100vh", "0vh"],
        scale: 1,
        opacity: 1,
        transition: {
          type: "spring",
          stiffness: 70,
          damping: 12,
          duration: 1.5,
        },
      });

      await new Promise((resolve) => setTimeout(resolve, 300));

      await controls.start({
        scale: [1, 150],
        opacity: [1, 0],
        transition: {
          duration: 1.2,
          ease: "easeInOut",
        },
      });

      navigate("/home", { replace: true });
    }

    runAnimationSequence();
  }, [controls, navigate]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black to-red-950 flex justify-center items-center overflow-hidden m-0 p-0 absolute inset-0">
      <motion.img
        src={logo}
        alt="Pharaonx Logo"
        initial={{ y: "-100vh", opacity: 0, scale: 1 }}
        animate={controls}
        className="w-48 h-48 sm:w-64 sm:h-64 object-contain origin-center"
      />
    </div>
  );
}
