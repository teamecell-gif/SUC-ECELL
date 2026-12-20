import React from "react";
import "./home.css";
import logo1 from "../assets/SUC logo_1_copy.png";
import brochure from "../assets/SuC Brochure 2027.pdf";

const Home = () => (
  <section
    id="top"
    className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
  >
    <div id="suc_logo" className="flex items-center justify-center">
      <img
        id="image_logo"
        src={logo1}
        alt="Startup Conclave — Make Ideas Happen"
        className="w-[82%] max-w-md mx-auto drop-shadow-[0_10px_30px_rgba(220,38,38,0.25)]"
      />
    </div>

    <div className="flex flex-col items-center md:items-start text-center md:text-left justify-center space-y-5">
      <span className="inline-block px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/50 text-red-400 text-xs sm:text-sm font-semibold uppercase tracking-widest">
        Central India&apos;s Largest B-Plan Competition
      </span>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
        Startup Conclave <span className="text-[#ff1e1e]">2027</span>
      </h1>

      <p className="text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed">
        An amalgamation of innovation, growth, and PAN-India networking by{" "}
        <span className="text-white font-semibold">E-Cell VNIT</span>. Pitch
        your idea, connect with mentors and investors, and make ideas happen.
      </p>

      <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Registrations for Startup Conclave 2027 will open soon"
          className="inline-flex items-center gap-2 bg-zinc-800/90 border border-red-500/50 text-gray-200 font-semibold py-2.5 px-6 rounded-lg cursor-not-allowed opacity-90"
        >
          <span>Registrations Coming Soon</span>
          <span className="text-xs px-2 py-0.5 rounded bg-red-600/30 text-red-300 uppercase tracking-wider">
            2027
          </span>
        </button>

        <a
          href={brochure}
          download="StartUp Conclave 2027 Brochure.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-[#ff0000] hover:bg-red-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-lg shadow-red-600/30 transition-all hover:scale-105"
        >
          Download Brochure
        </a>
      </div>
    </div>
  </section>
);

export default Home;
