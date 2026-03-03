import React from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md bg-red-600/30 backdrop-blur-md border border-red-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(220,38,38,0.3)]"
    >
      <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
        SEND US A MESSAGE
      </h2>

      <form className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-white text-sm font-medium">Name</label>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="first"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="text"
              placeholder="last"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="enter your email"
            className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white text-sm font-medium">Subject</label>
          <input
            type="text"
            placeholder="enter a subject"
            className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white text-sm font-medium">Message</label>
          <textarea
            rows="4"
            placeholder="Say what you want to say"
            className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black resize-none"
          ></textarea>
        </div>

        <div className="flex justify-center mt-4">
          <button
            type="button"
            className="bg-white text-red-700 font-bold uppercase tracking-wider px-10 py-3 rounded-lg cursor-pointer hover:scale-105 transition-all duration-300"
          >
            SUBMIT
          </button>
        </div>
      </form>
    </motion.div>
  );
}
