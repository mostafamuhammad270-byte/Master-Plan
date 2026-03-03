import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function PartnershipForm() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPartnership, setSelectedPartnership] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const partnershipOptions = [
    { value: "strategic-alliance", label: "Strategic Alliance" },
    { value: "marketing-partnership", label: "Marketing Partnership" },
    { value: "product-collaboration", label: "Product Collaboration" },
    { value: "technology-partnership", label: "Technology Partnership" },
    { value: "other", label: "Other" },
  ];

  const timeSlots = [
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-red-600/30 backdrop-blur-md border border-red-500/30 rounded-3xl p-8 lg:p-10 shadow-[0_0_50px_rgba(220,38,38,0.3)]"
    >
      <h2 className="text-2xl font-bold text-white mb-8 tracking-wide">
        SEND US A MESSAGE
      </h2>

      <form className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium">Full Name</label>
            <input
              type="text"
              placeholder="first"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="flex flex-col justify-end gap-2">
            <input
              type="text"
              placeholder="last"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium">
              Company Name
            </label>
            <input
              type="text"
              placeholder="enter company name"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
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
            <label className="text-white text-sm font-medium">Phone</label>
            <input
              type="tel"
              placeholder="enter your phone number"
              className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="flex flex-col gap-2" ref={dropdownRef}>
            <label className="text-white text-sm font-medium">
              Type of partnership
            </label>
            <div className="relative">
              <div
                className={`w-full bg-white rounded-lg px-4 py-3 cursor-pointer flex items-center justify-between border-2 transition-colors ${
                  isDropdownOpen
                    ? "border-red-500"
                    : "border-transparent hover:border-gray-300"
                }`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <span
                  className={
                    selectedPartnership ? "text-black" : "text-gray-400"
                  }
                >
                  {selectedPartnership
                    ? partnershipOptions.find(
                        (o) => o.value === selectedPartnership,
                      )?.label
                    : "Please Select"}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-gray-500 transition-transform duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-20 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {partnershipOptions.map((option) => (
                    <div
                      key={option.value}
                      className={`px-4 py-2.5 cursor-pointer transition-colors ${
                        selectedPartnership === option.value
                          ? "bg-red-50 text-red-600 font-medium"
                          : "text-gray-700 hover:bg-gray-100 hover:text-black"
                      }`}
                      onClick={() => {
                        setSelectedPartnership(option.value);
                        setIsDropdownOpen(false);
                      }}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-2">
          <label className="text-white text-sm font-medium">
            Preferred Meeting Date and Time
          </label>
          <div className="flex flex-col gap-4">
            <input
              type="date"
              className="w-full bg-white rounded-lg px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`font-medium py-3 rounded-lg text-sm transition-all duration-300 cursor-pointer ${
                    selectedTime === time
                      ? "bg-red-600 text-white shadow-lg shadow-red-500/40 scale-105"
                      : "bg-white/90 hover:bg-white text-gray-600 hover:scale-105"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-2">
          <label className="text-white text-sm font-medium">Message</label>
          <textarea
            rows="4"
            placeholder="Say what you want to say"
            className="w-full bg-white rounded-lg px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black resize-none"
          ></textarea>
        </div>

        <div className="flex justify-center mt-6">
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
