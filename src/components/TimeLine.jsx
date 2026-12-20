import React from "react";
import "./Timeline.css";
import image1 from "../assets/image1.png";
import indiaMap from "../assets/brochure/india-network-map.png";

const eventStages = [
  {
    stage: "Stage 01",
    title: "Expert Talk Session",
    description:
      "A series of expert talk sessions featuring renowned personalities who have achieved excellence in their respective fields. In each session, these experts share their insights, experiences, and wisdom, offering valuable lessons for aspiring individuals and enthusiasts.",
  },
  {
    stage: "Stage 02",
    title: "Executive Summary Round",
    description:
      "Participants are required to furnish a comprehensive description of their startup idea, providing a detailed overview of their business concept. Subsequently, participants are also expected to respond to fundamental questions related to their startup idea.",
  },
  {
    stage: "Stage 03",
    title: "PAN-India Networking Meet",
    description:
      "PAN-India Networking Meets are arranged in various cities across the country for participants, giving them more exposure and inculcating collaborative and supportive relationships that can be made through networking.",
  },
  {
    stage: "Stage 04",
    title: "Mentorship Round",
    description:
      "Shortlisted teams receive mentoring sessions from renowned and experienced entrepreneurs. Each team submits its pitch deck and elevator pitch, and mentors guide the teams in their further endeavors.",
  },
  {
    stage: "Stage 05",
    title: "Shark Tank Round",
    description:
      "Leading teams present their startup at Consortium (Annual E-Summit) at VNIT. The essential traits of an entrepreneur are put to the test in front of investors to negotiate, evaluating presentation, speaking, and negotiation skills.",
  },
];

const networkingHighlights = [
  "Live sessions and Q&A with eminent speakers",
  "Opportunities of getting facilitated by useful resources",
  "Networking meets in different parts of India",
  "Chance to socialize and network with like-minded individuals",
];

const TimeLine = () => (
  <section id="timeline" className="text-white py-16 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col lg:flex-row items-start gap-12">
      {/* Left Intro Column */}
      <div className="w-full lg:w-1/3 lg:sticky lg:top-28 space-y-4">
        <p className="text-sm sm:text-base font-semibold text-yellow-400 uppercase tracking-widest">
          Structure of Event
        </p>
        <h2
          className="text-3xl sm:text-4xl font-bold font-serif leading-tight"
          id="same"
        >
          START UP CONCLAVE 2027
        </h2>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          Explore the five-stage journey of Startup Conclave 2027—from expert
          talks and executive summaries to PAN-India networking meets,
          mentorship, and the final Shark Tank pitch at Consortium, VNIT.
        </p>
        <a
          href="https://unstop.com/competitions/startup-conclave-2027-vnit-nagpur-1873445"
          target="_blank"
          rel="noreferrer"
          className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/50 text-yellow-300 hover:bg-yellow-400/20 transition-colors"
        >
          Registrations Open on Unstop &rarr;
        </a>
      </div>

      {/* Right Timeline Column */}
      <div className="w-full lg:w-2/3">
        {/* Desktop alternating timeline */}
        <div className="relative py-4">
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-600 via-yellow-400 to-red-600"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {eventStages.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <div
                  key={item.stage}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isRight ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-full md:w-1/2 ${
                      isRight
                        ? "md:pl-10 md:text-left"
                        : "md:pr-10 md:text-right"
                    }`}
                  >
                    <div className="rounded-xl bg-black/70 border border-red-900/40 hover:border-yellow-400/60 transition-colors p-6 shadow-lg">
                      <span className="inline-block text-xs font-bold uppercase tracking-widest text-yellow-400 mb-2">
                        {item.stage}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-serif text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center numbered node on desktop */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-black border-2 border-yellow-400 items-center justify-center text-xs font-bold text-yellow-400 shadow">
                    {idx + 1}
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <img
            className="max-w-xs sm:max-w-sm opacity-90"
            src={image1}
            alt="Startup Conclave process illustration"
          />
        </div>
      </div>
    </div>

    {/* PAN-India Networking Meet Spotlight (Page 5 of brochure) */}
    <div className="mt-16 rounded-2xl bg-black/70 border border-red-900/40 p-6 sm:p-10 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <img
            src={indiaMap}
            alt="PAN-India Networking Meet network map"
            className="w-64 sm:w-80 object-contain drop-shadow-[0_0_25px_rgba(220,38,38,0.3)]"
          />
        </div>
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-red-400 uppercase tracking-widest mb-1">
              Across Major Cities
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide">
              PAN-India <span className="text-red-500">Networking Meet</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {networkingHighlights.map((highlight, idx) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-xl bg-zinc-900/80 border border-red-600/30 p-4"
              >
                <span className="shrink-0 w-7 h-7 rounded-full bg-red-600/20 border border-red-500/60 text-red-400 flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-gray-200 leading-snug">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default TimeLine;
