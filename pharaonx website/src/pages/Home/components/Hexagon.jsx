import React from "react";

export default function Hexagon({ children, isCenter, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`relative w-[210px] h-[190px] flex items-center justify-center transition-all duration-300 cursor-pointer group ${isCenter ? "z-40 text-red-500 scale-110 pointer-events-none" : "text-white hover:scale-[1.15] hover:z-50"}`}
    >
      <div
        className={`absolute inset-0 bg-black transition-all duration-300 ${isCenter ? "opacity-100 shadow-[0_0_30px_rgba(234,88,12,0.5)]" : "opacity-80 group-hover:opacity-100"}`}
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          padding: isCenter ? "3px" : "2px",
          background: isCenter
            ? "#ea580c"
            : "linear-gradient(to bottom right, #78350f, #431407)",
        }}
      >
        <div
          className={`w-full h-full bg-black flex flex-col items-center justify-center p-6 text-center ${isCenter ? "shadow-[inset_0_0_50px_rgba(0,0,0,0.9)]" : "shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]"}`}
          style={{
            clipPath:
              "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
