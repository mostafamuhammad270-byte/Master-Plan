import React from "react";
import { motion } from "framer-motion";

const FooterCTA = () => {
  return (
    <section className="w-full bg-[#e52d27] py-16 px-6 relative overflow-hidden flex justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <h2 className="text-white text-2xl md:text-3xl font-black tracking-wide">
          Ready to secure your infrastructure?
        </h2>

        <button className="bg-white text-red-600 font-bold px-10 py-3 rounded shadow-lg hover:bg-gray-50 transition-colors text-sm tracking-wide">
          Let's Get In Touch
        </button>
      </motion.div>
    </section>
  );
};

export default FooterCTA;
