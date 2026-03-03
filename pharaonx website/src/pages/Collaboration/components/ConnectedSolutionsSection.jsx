import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import collabImg from "../../../assets/colab.png";

const ConnectedSolutionsSection = () => {
  return (
    <section className="w-full py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        {/* Left Side: Text Details */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-start gap-6 mb-6 relative pl-6"
          >
            {/* Red accent line on left */}
            <div className="absolute left-0 top-6 bottom-4 w-1 bg-red-600 rounded-full"></div>

            <div className="flex flex-col">
              <div className="flex gap-1 text-gray-400 font-bold tracking-widest text-xl mb-4 ml-2">
                ...
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl border-l mt-2 lg:-ml-6 -ml-4 pl-4 md:pl-6  font-black tracking-tight text-gray-900 border-none leading-tight border-transparent">
                Solutions That Keep You{" "}
                <span className="text-red-600 block sm:inline">Connected</span>
              </h2>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base leading-relaxed mb-10 pl-8 max-w-lg"
          >
            Our collaboration solutions help organizations communicate
            effectively, improve productivity, and enable teams to work together
            securely from anywhere.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="ml-8 self-start px-8 py-3 bg-red-600 text-white font-bold rounded-md shadow-[0_4px_14px_rgba(220,38,38,0.4)] hover:bg-red-700 hover:shadow-[0_6px_20px_rgba(220,38,38,0.6)] transition-all text-sm tracking-wide"
          >
            Explore solutions
          </motion.button>
        </div>

        {/* Right Side: Image and Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white mx-auto lg:ml-auto w-full max-w-md lg:max-w-lg bg-gray-100 mix-blend-multiply"
          style={{ mixBlendMode: "normal" }}
        >
          <img
            src={collabImg}
            alt="Team collaborating in a modern office"
            className="w-full h-auto object-cover rounded-xl"
            onError={(e) => {
              e.target.onerror = null;
              // Fallback gradient if image not found
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='14' fill='%239ca3af' text-anchor='middle'%3EImage placeholder%3C/text%3E%3C/svg%3E";
            }}
          />

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 bg-white/95 backdrop-blur shadow-lg rounded-lg py-2 px-4 flex items-center gap-3 border border-gray-100"
          >
            <CheckCircle2 size={16} className="text-green-500 fill-green-100" />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">
                Status
              </span>
              <span className="text-xs font-bold text-gray-900">
                System Connected
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConnectedSolutionsSection;
