import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Eye, ChevronDown } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname;

  const getLinkClass = (route) => {
    const active =
      path.startsWith(route) || (route === "/home" && path === "/");
    return `transition-colors py-2 border-b-2 ${
      active
        ? "border-red-600 text-white"
        : "border-transparent hover:text-red-500 hover:border-red-600/50"
    }`;
  };

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 px-6 py-1 flex items-center justify-between border-b border-white/10 select-none">
        <div className="flex items-center z-50">
          <Link to="/home" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src={logo}
              alt="Pharaonx Logo"
              className="h-12 w-12 object-contain"
            />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider text-gray-300">
          <Link to="/home" className={getLinkClass("/home")}>
            Home
          </Link>
          <div className="relative group py-4">
            <Link
              to="/solutions"
              className={`${getLinkClass("/solutions")} flex items-center gap-1`}
            >
              Solutions
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </Link>

            {/* Dropdown Menu - Modern Glassmorphism */}
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 pt-6 opacity-0 invisible group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 group-hover:visible transition-all duration-300 z-50">
              <div className="relative w-[320px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.8)] overflow-hidden p-2 flex flex-col gap-1">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>

                <Link
                  to="/solutions/cyber-security"
                  className="relative flex flex-col px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 group/item overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 group-hover/item:bg-red-500 group-hover/item:scale-150 transition-all shrink-0"></div>
                    <span className="font-bold text-[14px] text-neutral-200 tracking-widest group-hover/item:translate-x-1 group-hover/item:text-white transition-all duration-300">
                      CYBER SECURITY
                    </span>
                  </div>
                </Link>

                <Link
                  to="/solutions/professional-services"
                  className="relative flex flex-col px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 group/item overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 group-hover/item:bg-red-500 group-hover/item:scale-150 transition-all shrink-0"></div>
                    <span className="font-bold text-[14px] text-neutral-200 tracking-widest group-hover/item:translate-x-1 group-hover/item:text-white transition-all duration-300">
                      PROFESSIONAL SERVICES
                    </span>
                  </div>
                </Link>

                <Link
                  to="/solutions/data-center"
                  className="relative flex flex-col px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 group/item overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 group-hover/item:bg-red-500 group-hover/item:scale-150 transition-all shrink-0"></div>
                    <span className="font-bold text-[14px] text-neutral-200 tracking-widest group-hover/item:translate-x-1 group-hover/item:text-white transition-all duration-300">
                      DATA CENTER
                    </span>
                  </div>
                </Link>

                <div className="relative w-full">
                  <Link
                    to="/solutions/collaboration"
                    className="relative flex flex-col px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 group/item overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-3 relative z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 group-hover/item:bg-red-500 group-hover/item:scale-150 transition-all shrink-0"></div>
                      <span className="font-bold text-[14px] text-neutral-200 tracking-widest group-hover/item:translate-x-1 group-hover/item:text-white transition-all duration-300">
                        COLLABORATION
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Link to="/about" className={getLinkClass("/about")}>
            About
          </Link>
          <Link to="/contact" className={getLinkClass("/contact")}>
            Contact Us
          </Link>
          <Link to="/partnership" className={getLinkClass("/partnership")}>
            For Partnership
          </Link>
        </div>

        <div className="md:hidden text-white z-50">
          <button
            className="p-2 cursor-pointer transition-transform hover:scale-110 active:scale-95"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-sm z-40 md:hidden flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-xl font-medium tracking-wider text-gray-300 mt-16">
          <Link
            to="/home"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getLinkClass("/home")}
          >
            Home
          </Link>
          <Link
            to="/solutions"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getLinkClass("/solutions")}
          >
            Solutions
          </Link>
          <Link
            to="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getLinkClass("/about")}
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getLinkClass("/contact")}
          >
            Contact Us
          </Link>
          <Link
            to="/partnership"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getLinkClass("/partnership")}
          >
            For Partnership
          </Link>
        </div>
      </div>
    </>
  );
}
