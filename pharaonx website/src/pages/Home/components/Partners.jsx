import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// Import logos from assets
import logo1 from "../../../assets/nexus-logo-light-1.svg";
import logo2 from "../../../assets/stratos.png";
import logo3 from "../../../assets/vortex.svg";

export default function Partners() {
  const partnerLogos = [
    logo1,
    logo2,
    logo3,
    logo1,
    logo2,
    logo3,
    logo1,
    logo2,
    logo3,
  ];

  return (
    <section className="bg-white pb-20 pt-15 overflow-hidden relative border-t-8 border-neutral-100">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 mb-16 text-center"
      >
        <h2 className="text-2xl md:text-3xl font-black tracking-widest uppercase text-black mb-4">
          TRUSTED BY INDUSTRY LEADERS
        </h2>
        <div className="w-16 h-1 bg-red-600 mx-auto"></div>
      </motion.div>

      <div className="w-full relative flex flex-col gap-12">
        <div className="w-full mask-edges">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={50}
            slidesPerView="auto"
            loop={true}
            speed={8000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            className="w-full ease-linear partners-swiper"
          >
            {partnerLogos.map((logo, index) => (
              <SwiperSlide
                key={`top-${index}`}
                className="w-[200px] md:w-[250px] !flex items-center justify-center"
              >
                <img
                  src={logo}
                  alt="Partner Logo"
                  className="w-full h-auto max-h-20 object-contain hover:scale-105 transition-all duration-300"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full mask-edges">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={50}
            slidesPerView="auto"
            loop={true}
            speed={8000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              reverseDirection: true,
            }}
            className="w-full ease-linear partners-swiper"
          >
            {partnerLogos
              .slice()
              .reverse()
              .map((logo, index) => (
                <SwiperSlide
                  key={`bottom-${index}`}
                  className="w-[200px] md:w-[250px] !flex items-center justify-center"
                >
                  <img
                    src={logo}
                    alt="Partner Logo"
                    className="w-full h-auto max-h-20 object-contain hover:scale-105 transition-all duration-300"
                  />
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
