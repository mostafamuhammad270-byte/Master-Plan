import React from "react";
import { Linkedin, Twitter } from "lucide-react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-10 pb-4 border-t border-neutral-800 font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-6">
        <div className="flex flex-col gap-6">
          <img
            src={logo}
            alt="Pharaonx Logo"
            className="h-16 w-16 object-contain"
          />
          <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
            Securing the future, one byte at a time. The gold standard in
            digital defense systems.
          </p>
          <div className="flex items-center gap-6 mt-2 text-white">
            <a href="#" className="hover:text-red-500 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-red-500 transition-colors">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-6 h-6 fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold tracking-wider mb-2">COMPANY</h3>
          <ul className="flex flex-col gap-4 text-neutral-400 text-sm font-medium">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Press
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold tracking-wider mb-2">SERVICES</h3>
          <ul className="flex flex-col gap-4 text-neutral-400 text-sm font-medium">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Penetration Testing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Network Security
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Cloud Defense
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Consulting
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold tracking-wider mb-2">Location</h3>
          <address className="not-italic text-sm text-neutral-400 leading-relaxed mb-2">
            Street 106, Maadi Al Khabiri Al Gharbeyah,
            <br />
            Maadi, Cairo Governorate 11728
          </address>
          <div className="w-full h-32 bg-neutral-800 rounded-lg overflow-hidden border border-neutral-700 mt-1 relative opacity-80 hover:opacity-100 transition-opacity duration-300">
            <iframe
              title="Pharaonx Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13824.225916053!2d31.25308631169018!3d29.954751717325514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145847e928255ad9%3A0xe5a3c983a54dca21!2sMaadi%20Al%20Khabiri%20Al%20Gharbeyah%2C%20Maadi%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter:
                  "invert(100%) hue-rotate(180deg) contrast(1.5) brightness(0.8) grayscale(0.5)",
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 mt-8 pt-6 text-center text-neutral-600 text-sm">
        <p>© 2023 Pharaonx Security Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
