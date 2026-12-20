import React from "react";
import "./Timeline.css";
import image1 from "../assets/image1.png";

const timelineSteps = [
  {
    date: "31 December, 2026",
    title: "Application",
    description:
      "Submit your application for Startup Conclave 2027 on Unstop by 31 December, 2026. Applications from all sectors are welcome, with a special focus on DeepTech.",
  },
  {
    date: "Round 1 Screening",
    title: "Executive Summary with Application",
    description:
      "Answer a few basic questions about your startup idea, problem statement, proposed solution, and business model. Your responses will help our team understand your venture and evaluate it during the first round of screening. Applications from all sectors are welcome, with a special focus on DeepTech.",
  },
  {
    date: "7 – 12 January, 2027",
    title: "Round 2: Pitch Deck Submission",
    description:
      "After qualifying Round 1 screening, submit your startup pitch deck for Round 2 evaluation highlighting your problem statement, proposed solution, business model, market opportunity, innovation, and growth potential to determine your startup's potential for selection in the final round.",
  },
  {
    date: "25 January – 5 February, 2027",
    title: "Mentorship Round",
    description:
      "Shortlisted teams receive mentoring sessions from renowned and experienced entrepreneurs. Each team has to submit its pitch deck and elevator pitch, and mentors will guide the teams in their further endeavors.",
  },
  {
    date: "7 February, 2027",
    title: "Shark Tank Round",
    description:
      "Leading teams present their startup offline at Consortium (Annual E-Summit) at VNIT. The essential traits of an entrepreneur are put to the test in front of investors to negotiate, testing the presentation, speaking, evaluation, and negotiation skills of the startups.",
  },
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
          Mark your calendars as we present the timeline of Startup Conclave
          2027—from application and executive summary screening to pitch deck
          submission, mentorship, and the offline Shark Tank finale at
          Consortium, VNIT.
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
        <div className="relative py-4">
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-600 via-yellow-400 to-red-600"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timelineSteps.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <div
                  key={item.title}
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
                        {item.date}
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
            alt="Startup Conclave timeline illustration"
          />
        </div>
      </div>
    </div>
  </section>
);

export default TimeLine;
