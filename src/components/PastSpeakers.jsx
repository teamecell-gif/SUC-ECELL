import React from "react";

import amanDhattarwal from "../assets/brochure/speakers/aman-dhattarwal.jpg";
import anilSwarup from "../assets/brochure/speakers/anil-swarup.jpg";
import satishDua from "../assets/brochure/speakers/satish-dua.jpg";
import jatinSapru from "../assets/brochure/speakers/jatin-sapru.jpg";
import shraddhaShashidhar from "../assets/brochure/speakers/shraddha-shashidhar.jpg";
import kiranBedi from "../assets/brochure/speakers/kiran-bedi.jpg";
import kapilKapoor from "../assets/brochure/speakers/kapil-kapoor.jpg";
import alokSaraogi from "../assets/brochure/speakers/alok-saraogi.png";
import arunMalhotra from "../assets/brochure/speakers/arun-malhotra.jpg";
import satishKrishnan from "../assets/brochure/speakers/satish-krishnan.jpg";
import ashwaniLohani from "../assets/brochure/speakers/ashwani-lohani.jpg";
import anuragBatra from "../assets/brochure/speakers/anurag-batra.jpg";
import dipankarBose from "../assets/brochure/speakers/dipankar-bose.jpg";
import amitChatterjee from "../assets/brochure/speakers/amit-chatterjee.jpg";
import santoshPanpaliya from "../assets/brochure/speakers/santosh-panpaliya.jpg";
import nitinBawankule from "../assets/brochure/speakers/nitin-bawankule.jpg";
import saurabhJain from "../assets/brochure/speakers/saurabh-jain.jpg";
import saviSharma from "../assets/brochure/speakers/savi-sharma.jpg";
import pawanAgarwal from "../assets/brochure/speakers/pawan-agarwal.jpg";
import balajiVishwanathan from "../assets/brochure/speakers/balaji-vishwanathan.jpg";
import harshGoela from "../assets/brochure/speakers/harsh-goela.jpg";
import jayAlani from "../assets/brochure/speakers/jay-alani.jpg";
import ishanSharma from "../assets/brochure/speakers/ishan-sharma.jpg";
import nehaAgarwal from "../assets/brochure/speakers/neha-agarwal.jpg";

const speakers = [
  {
    name: "Aman Dhattarwal",
    role: "Founder, Apni Kaksha & Apna College",
    image: amanDhattarwal,
  },
  {
    name: "Anil Swarup",
    role: "Former IAS Officer, Former Coal Secretary of India",
    image: anilSwarup,
  },
  {
    name: "Lt. Gen. Satish Dua",
    role: "Corps Commander, Surgical Strike, Uri",
    image: satishDua,
  },
  {
    name: "Jatin Sapru",
    role: "Indian Sports Journalist, Broadcaster & Cricket Commentator",
    image: jatinSapru,
  },
  {
    name: "Shraddha Shashidhar",
    role: "Miss Diva Universe 2017",
    image: shraddhaShashidhar,
  },
  {
    name: "Dr. Kiran Bedi",
    role: "1st Female IPS Officer, Former Governor, Puducherry",
    image: kiranBedi,
  },
  {
    name: "Kapil Kapoor",
    role: "CTO, Loylogic",
    image: kapilKapoor,
  },
  {
    name: "Alok Saraogi",
    role: "Former Country Manager, Amazon",
    image: alokSaraogi,
  },
  {
    name: "Arun Malhotra",
    role: "Former MD, Nissan",
    image: arunMalhotra,
  },
  {
    name: "Satish Krishnan",
    role: "Managing Director, Standard Chartered Bank",
    image: satishKrishnan,
  },
  {
    name: "Ashwani Lohani",
    role: "CEO, GMR Group",
    image: ashwaniLohani,
  },
  {
    name: "Anurag Batra",
    role: "Chairman, Businessworld",
    image: anuragBatra,
  },
  {
    name: "Dipankar Bose",
    role: "Creative Director, Discovery Channel",
    image: dipankarBose,
  },
  {
    name: "Amit Chatterjee",
    role: "Country Director, HP",
    image: amitChatterjee,
  },
  {
    name: "Santosh Panpaliya",
    role: "Vice President, Infosys",
    image: santoshPanpaliya,
  },
  {
    name: "Nitin Bawankule",
    role: "Director, Google India",
    image: nitinBawankule,
  },
  {
    name: "Saurabh Jain",
    role: "Vice President, Paytm",
    image: saurabhJain,
  },
  {
    name: "Savi Sharma",
    role: "Author",
    image: saviSharma,
  },
  {
    name: "Pawan Agarwal",
    role: "Founder & Educationalist",
    image: pawanAgarwal,
  },
  {
    name: "Balaji Vishwanathan",
    role: "CEO, Invento Robotics",
    image: balajiVishwanathan,
  },
  {
    name: "Harsh Goela",
    role: "Founder, Goela ASF",
    image: harshGoela,
  },
  {
    name: "Jay Alani",
    role: "Paranormal Investigator",
    image: jayAlani,
  },
  {
    name: "Ishan Sharma",
    role: "Co-Founder, MarkitUp & Young Entrepreneur",
    image: ishanSharma,
  },
  {
    name: "Neha Agarwal",
    role: "Founder, Mathematically Inclined",
    image: nehaAgarwal,
  },
];

const PastSpeakers = () => {
  return (
    <section
      id="speakers"
      className="max-w-7xl mx-auto px-6 py-16 text-white"
    >
      <div className="text-center mb-12">
        <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
          Past <span className="text-red-500">Speakers</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {speakers.map((speaker) => (
          <div
            key={speaker.name}
            className="flex flex-col items-center text-center rounded-2xl bg-black/65 border border-red-900/35 hover:border-red-500/70 transition-all p-4 shadow-md group"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-red-600 to-red-950 shadow-[0_0_18px_rgba(220,38,38,0.25)] mb-3.5">
              <img
                src={speaker.image}
                alt={speaker.name}
                loading="lazy"
                className="w-full h-full rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-red-500 uppercase tracking-wide leading-tight">
              {speaker.name}
            </h3>
            <p className="mt-1 text-xs text-gray-300 leading-snug">
              {speaker.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PastSpeakers;
