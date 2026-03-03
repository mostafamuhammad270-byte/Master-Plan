import React from "react";
import bgImage from "../../assets/red and black.jpg";
import OfficeInfo from "./components/OfficeInfo";
import ContactForm from "./components/ContactForm";

export default function ContactUs() {
  const offices = [
    {
      title: "EGYPT OFFICE",
      address: [
        "Street 106, Maadi Al Khabiri",
        "Al Gharbeyah, Maadi,",
        "Cairo Governorate 11728",
      ],
      phoneNumbers: ["(+02) 252 - 739 - 99", "(+02) 252 - 739 - 98"],
    },
    {
      title: "CANADA OFFICE",
      address: ["18 Yonge St Suite 901, Toronto,", "ON M5E 1Z8, Canada"],
      phoneNumbers: ["(02) 25273998"],
    },
    {
      title: "KSA OFFICE",
      address: ["18 Yonge St Suite 901, Toronto,", "ON M5E 1Z8, Canada"],
      phoneNumbers: ["(02) 25273998"],
    },
    {
      title: "UAE OFFICE",
      address: ["18 Yonge St Suite 901, Toronto,", "ON M5E 1Z8, Canada"],
      phoneNumbers: ["(02) 25273998"],
    },
  ];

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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div className="flex flex-col text-white">
          <h1 className="text-4xl md:text-5xl font-black tracking-wider uppercase mb-8">
            CONTACT <span className="text-red-600">US</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-md mb-12">
            Ready to secure your digital assets? Reach out to our expert team
            for comprehensive cybersecurity solutions.
          </p>

          <div className="flex flex-col gap-10">
            {offices.map((office, index) => (
              <OfficeInfo
                key={index}
                title={office.title}
                address={office.address}
                phoneNumbers={office.phoneNumbers}
              />
            ))}
          </div>
        </div>

        <div className="flex items-start justify-center lg:justify-end">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
