import React from "react";
import { useNavigate } from "react-router-dom";

export default function CTASection() {
  const navigate = useNavigate();
  return (
    <div className="w-full bg-red-600 py-16 text-center transform scale-x-110">
      <div className="max-w-4xl mx-auto px-4 scale-x-[0.9]">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase">
          Let's Automate Your Success
        </h2>
        <p className="text-white/90 text-sm mb-8 font-medium max-w-2xl mx-auto">
          Stop losing time to manual tasks. Let Pharaonx build the intelligent
          workflows your business needs to scale effortlessly.
        </p>
        <button
          onClick={() => navigate("/partnership")}
          className="bg-white text-red-600 px-8 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg shadow-black/20"
        >
          Request an Audit
        </button>
      </div>
    </div>
  );
}
