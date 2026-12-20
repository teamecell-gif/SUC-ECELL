import React from "react";

import bluelearn from "../assets/brochure/collaborations/bluelearn.png";
import icreate from "../assets/brochure/collaborations/icreate.png";
import fiire from "../assets/brochure/collaborations/fiire.png";
import lemonIdeas from "../assets/brochure/collaborations/lemon-ideas.png";
import headstart from "../assets/brochure/collaborations/headstart.png";

import cocaCola from "../assets/brochure/sponsors/coca-cola.png";
import uber from "../assets/brochure/sponsors/uber.png";
import airIndia from "../assets/brochure/sponsors/air-india.png";
import adobe from "../assets/brochure/sponsors/adobe.jpg";
import coalIndia from "../assets/brochure/sponsors/coal-india.png";
import central from "../assets/brochure/sponsors/central.png";
import hp from "../assets/brochure/sponsors/hp.png";
import moil from "../assets/brochure/sponsors/moil.png";
import bsnl from "../assets/brochure/sponsors/bsnl.png";
import kawasaki from "../assets/brochure/sponsors/kawasaki.png";
import radisson from "../assets/brochure/sponsors/radisson.png";
import radioCity from "../assets/brochure/sponsors/radio-city.png";
import sidbi from "../assets/brochure/sponsors/sidbi.png";
import sponsorPartner from "../assets/brochure/sponsors/sponsor-partner.png";
import dhl from "../assets/brochure/sponsors/dhl.png";
import cafeCoffeeDay from "../assets/brochure/sponsors/cafe-coffee-day.png";
import itc from "../assets/brochure/sponsors/itc.png";
import astral from "../assets/brochure/sponsors/astral.png";
import imerys from "../assets/brochure/sponsors/imerys.png";
import ola from "../assets/brochure/sponsors/ola.png";
import oyo from "../assets/brochure/sponsors/oyo.jpg";
import lenskart from "../assets/brochure/sponsors/lenskart.png";
import iball from "../assets/brochure/sponsors/iball.png";
import maxon from "../assets/brochure/sponsors/maxon.png";
import harleyDavidson from "../assets/brochure/sponsors/harley-davidson.png";
import dtdc from "../assets/brochure/sponsors/dtdc.png";
import chaturIdeas from "../assets/brochure/sponsors/chatur-ideas.png";
import sbi from "../assets/brochure/sponsors/sbi.png";
import zebronics from "../assets/brochure/sponsors/zebronics.png";
import veracity from "../assets/brochure/sponsors/veracity.png";
import keystoBikes from "../assets/brochure/sponsors/keysto-bikes.png";
import akudo from "../assets/brochure/sponsors/akudo.png";

const collaborations = [
  { name: "Bluelearn", logo: bluelearn },
  { name: "iCreate", logo: icreate },
  { name: "FiiRE", logo: fiire, lightEdge: true },
  { name: "Lemon Ideas", logo: lemonIdeas },
  { name: "Headstart", logo: headstart },
];

const sponsors = [
  { name: "Coca-Cola", logo: cocaCola },
  { name: "Uber", logo: uber },
  { name: "Air India", logo: airIndia },
  { name: "Adobe", logo: adobe, rounded: true },
  { name: "Coal India", logo: coalIndia },
  { name: "Central", logo: central },
  { name: "HP", logo: hp },
  { name: "MOIL", logo: moil },
  { name: "BSNL", logo: bsnl, lightEdge: true },
  { name: "Kawasaki", logo: kawasaki },
  { name: "Radisson", logo: radisson },
  { name: "91.1 FM Radio City", logo: radioCity },
  { name: "SIDBI", logo: sidbi },
  { name: "Past Sponsor Partner", logo: sponsorPartner },
  { name: "DHL", logo: dhl },
  { name: "Café Coffee Day", logo: cafeCoffeeDay },
  { name: "ITC Limited", logo: itc, lightEdge: true },
  { name: "Astral Informatics", logo: astral, lightEdge: true },
  { name: "Imerys", logo: imerys },
  { name: "Ola", logo: ola },
  { name: "OYO Rooms", logo: oyo, rounded: true },
  { name: "Lenskart", logo: lenskart, lightEdge: true },
  { name: "iBall", logo: iball },
  { name: "Maxon", logo: maxon },
  { name: "Harley-Davidson", logo: harleyDavidson },
  { name: "DTDC", logo: dtdc, lightEdge: true },
  { name: "Chatur Ideas", logo: chaturIdeas, lightEdge: true },
  { name: "SBI", logo: sbi, lightEdge: true },
  { name: "Zebronics", logo: zebronics },
  { name: "Veracity", logo: veracity, lightEdge: true },
  { name: "Keysto Bikes", logo: keystoBikes },
  { name: "Akudo", logo: akudo },
];

const PartnersAndSponsors = () => {
  return (
    <section
      id="partners"
      className="max-w-7xl mx-auto px-6 py-16 text-white space-y-20"
    >
      {/* Past Collaborations */}
      <div>
        <div className="text-center mb-12">
          <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
            Past <span className="text-red-500">Collaborations</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {collaborations.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center h-32 rounded-2xl bg-black/65 border border-red-900/40 hover:border-red-500/70 p-5 transition-all shadow-lg"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className={`max-h-20 w-auto object-contain ${
                  partner.lightEdge
                    ? "[filter:drop-shadow(0_0_2px_rgba(255,255,255,0.85))_drop-shadow(0_0_8px_rgba(255,255,255,0.35))]"
                    : ""
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Past Sponsors */}
      <div>
        <div className="text-center mb-12">
          <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
            Past <span className="text-red-500">Sponsors</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.name}
              title={sponsor.name}
              className="flex items-center justify-center h-24 rounded-xl bg-black/65 border border-red-900/35 hover:border-red-500/70 p-3.5 transition-all shadow-md"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                loading="lazy"
                className={`max-h-14 w-auto object-contain ${
                  sponsor.rounded ? "rounded-md" : ""
                } ${
                  sponsor.lightEdge
                    ? "[filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.9))_drop-shadow(0_0_6px_rgba(255,255,255,0.45))]"
                    : ""
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersAndSponsors;
