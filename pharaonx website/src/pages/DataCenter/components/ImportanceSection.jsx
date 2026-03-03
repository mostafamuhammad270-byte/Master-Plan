import React from "react";
import { motion } from "framer-motion";
import dcImg from "../../../assets/data center.png";

const ImportanceSection = () => {
  return (
    <section className="w-full py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        {/* Left Side: Text Details */}
        <div className="flex flex-col relative pl-6 lg:border-l-4 lg:border-l-red-600 lg:pl-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 border-none leading-tight uppercase">
              WHY <span className="text-red-500">ARE DATA CENTERS</span>{" "}
              <br className="hidden md:block" />
              IMPORTANT TO ANY BUSINESS?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-sm leading-relaxed space-y-6 max-w-lg font-medium"
          >
            <p>
              With the growing dependence on premise operation and increasing
              demand for cloud services, data centers are coming to the
              forefront of IT investment for both enterprises and service
              providers.
            </p>
            <p>
              Data will be an important, or the most important, asset for many
              organizations in the near future. Investing in data is becoming a
              requirement for business continuity, and organizations need to be
              able to securely store, access, and retrieve it.
            </p>
            <p>
              We are working with innovative solutions in this highly dynamic
              area and we work with our customers to guide them through the
              myriad options to reach the solution best fitting their needs.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative lg:ml-auto w-full max-w-md lg:max-w-lg shadow-xl"
        >
          <img
            src={dcImg}
            alt="Data Center Server Racks"
            className="w-full h-auto object-cover rounded shadow-[15px_15px_0px_rgba(239,68,68,0.1)]"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='14' fill='%239ca3af' text-anchor='middle'%3EImage placeholder%3C/text%3E%3C/svg%3E";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ImportanceSection;
