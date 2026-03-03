import React from "react";
import bgImage from "../../assets/red and black.jpg";
import PartnershipForm from "./components/PartnershipForm";

export default function Partnership() {
  return (
    <div className="relative w-full min-h-screen bg-black flex flex-col pt-32 pb-20">
      <div
        className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="flex flex-col text-white">
          <h1 className="text-4xl md:text-5xl font-black tracking-wider uppercase mb-8">
            FOR <span className="text-red-600">PARTNERSHIP</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-md">
            Ready to secure your digital assets? Reach out to our expert team
            for comprehensive cybersecurity solutions.
          </p>
        </div>

        <div className="flex items-start justify-center mt-10">
          <PartnershipForm />
        </div>
      </div>
    </div>
  );
}
