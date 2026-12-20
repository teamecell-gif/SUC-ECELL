import React from "react";

const stats = [
  { value: "1M+", label: "Resources" },
  { value: "600+", label: "Startups" },
  { value: "15+", label: "States Covered" },
  { value: "10+", label: "VCs" },
];

const winnerEditions = [
  {
    year: "2022–2023",
    winners: ["Able Innovation", "Vattam Agro & Dairy Products Pvt. Ltd."],
  },
  {
    year: "2021–2022",
    winners: ["CHLmini", "FLABRR"],
  },
];

const StatsAndWinners = () => {
  return (
    <section id="stats" className="max-w-6xl mx-auto px-6 py-16 text-white">
      {/* Previous Stats */}
      <div className="text-center mb-12">
        <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
          Previous <span className="text-red-500">Stats</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center p-6 rounded-2xl bg-black/65 border border-red-900/40 hover:border-red-500/70 transition-all shadow-lg"
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-red-600 bg-gradient-to-br from-red-950/70 to-black flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.35)] mb-4">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {stat.value}
              </span>
            </div>
            <p className="text-sm sm:text-base font-semibold uppercase tracking-wider text-gray-200 text-center">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Previous Winners */}
      <div className="text-center mb-10">
        <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
          Previous <span className="text-red-500">Winners</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {winnerEditions.map((edition) => (
          <div
            key={edition.year}
            className="rounded-2xl bg-black/65 border border-red-900/40 p-6 sm:p-8 shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-red-900/40 pb-3 mb-5">
              <span className="text-xl sm:text-2xl font-bold text-red-500 tracking-wide">
                {edition.year}
              </span>
              <span className="text-xs uppercase tracking-widest text-yellow-400 font-semibold">
                Winners
              </span>
            </div>
            <ul className="space-y-3">
              {edition.winners.map((winner) => (
                <li
                  key={winner}
                  className="rounded-xl bg-zinc-900/80 border border-red-600/30 px-4 py-3 text-base sm:text-lg font-semibold text-white flex items-center gap-3"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                  <span>{winner}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsAndWinners;
