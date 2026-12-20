import React from "react";

import rajivSuri from "../assets/brochure/investors/rajiv-suri.jpg";
import vikasAggarwal from "../assets/brochure/investors/vikas-aggarwal.jpg";
import pranavKoshal from "../assets/brochure/investors/pranav-koshal.jpg";
import shashikantChaudhary from "../assets/brochure/investors/shashikant-chaudhary.jpg";

const investors = [
  {
    name: "Rajiv Suri",
    role: "Managing Partner, Orios Ventures & Ex-CMO, Jio",
    image: rajivSuri,
  },
  {
    name: "Vikas Aggarwal",
    role: "Co-Founder, WeFounder Circle & Invstt",
    image: vikasAggarwal,
  },
  {
    name: "Pranav Koshal",
    role: "Investment Team, Kalaari Capital",
    image: pranavKoshal,
  },
  {
    name: "Shashikant Chaudhary",
    role: "Co-Founder, Babyverse",
    image: shashikantChaudhary,
  },
];

const PastInvestors = () => {
  return (
    <section
      id="investors"
      className="max-w-6xl mx-auto px-6 py-16 text-white"
    >
      <div className="text-center mb-12">
        <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
          Past <span className="text-red-500">Investors</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {investors.map((investor) => (
          <div
            key={investor.name}
            className="flex flex-col items-center text-center rounded-2xl bg-black/65 border border-red-900/40 hover:border-red-500/70 transition-all p-6 shadow-lg group"
          >
            <div className="w-36 h-36 rounded-full p-1 bg-gradient-to-br from-red-600 to-red-950 shadow-[0_0_24px_rgba(220,38,38,0.3)] mb-5">
              <img
                src={investor.image}
                alt={investor.name}
                loading="lazy"
                className="w-full h-full rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-lg font-bold text-red-500 uppercase tracking-wide">
              {investor.name}
            </h3>
            <p className="mt-1.5 text-sm text-gray-300 leading-snug">
              {investor.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PastInvestors;
