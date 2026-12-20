import React from "react";
import "./about1.css";
import logo from "../assets/SUC logo_1_copy.png";
import logo1 from "../assets/ecell logo.png";

const AboutSection = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-16 text-white">
      <div className="flex items-center justify-center mb-12">
        <h2
          className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide text-center"
          id="aboutus"
        >
          About <span className="text-red-500">Us</span>
        </h2>
      </div>

      <div className="space-y-12">
        {/* Startup Conclave 2027 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl bg-black/60 border border-red-900/40 p-6 sm:p-10 shadow-xl">
          <div className="md:col-span-4 flex justify-center">
            <img
              id="img1"
              src={logo}
              alt="Startup Conclave Logo"
              className="w-52 sm:w-60 transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <h3 className="text-2xl font-bold text-red-500 uppercase tracking-wide">
              Start Up Conclave 2027
            </h3>
            <p className="text-gray-200 text-base leading-relaxed">
              Startup Conclave 2027, a national-level business plan competition,
              is an amalgamation of innovation, growth, and networking. We
              provide a platform for aspiring entrepreneurs to pitch their
              innovations, giving them the guidance and expertise for the
              advancement of their idea.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Our goal is to promote entrepreneurship and turn ideas into
              reality. We also aim for participants to strengthen their quality
              connections, gain knowledge about entrepreneurship, improve their
              growing startup, and focus on growth utilizing collaborative &amp;
              supportive relationships made through networking. This time,
              PAN-India Networking Meets are arranged in various cities across
              the country for participants, giving them more exposure and
              opportunities.
            </p>
          </div>
        </div>

        {/* E-Cell VNIT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl bg-black/60 border border-red-900/40 p-6 sm:p-10 shadow-xl">
          <div className="md:col-span-8 space-y-3 order-2 md:order-1">
            <h3 className="text-2xl font-bold text-red-500 uppercase tracking-wide">
              E-Cell VNIT
            </h3>
            <p className="text-gray-200 text-base leading-relaxed">
              E-Cell VNIT, short for the Entrepreneurship Cell of Visvesvaraya
              National Institute of Technology, is dedicated to nurturing a
              vibrant community of both seasoned and contemporary entrepreneurs
              while also providing guidance and mentorship to emerging startups
              across India.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Since its establishment in 2003, E-Cell has played a pivotal role
              in guiding and supporting over 5,000 startups and has left a
              lasting impact on more than 200,000 students and aspiring
              entrepreneurs. Through a variety of programs and initiatives, the
              E-Cell organization has been instrumental in cultivating
              entrepreneurial skills, offering opportunities to individuals with
              innovative ideas, and instilling social responsibility by
              empowering social startups that aim to make a positive impact on
              the nation.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-center order-1 md:order-2">
            <img
              id="img2"
              src={logo1}
              alt="E-Cell VNIT Logo"
              className="w-52 sm:w-60 transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
