import React from "react";
import agastiSignature from "../assets/brochure/agasti-signature.png";

const contacts = [
  {
    name: "Shailesh Tiwari",
    phone: "+91 9792509438",
    href: "tel:+919792509438",
  },
  {
    name: "Jay",
    phone: "+91 75885 89279",
    href: "tel:+917588589279",
  },
  {
    name: "Amrita",
    phone: "+91 78219 21210",
    href: "tel:+917821921210",
  },
];

const emails = [
  {
    label: "Corporate & Association",
    address: "corporate.suc.Ecellvnit@gmail.com",
  },
  {
    label: "Media & Publicity",
    address: "startupconclave.mediapublicity@gmail.com",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-16 text-white">
      <div className="text-center mb-12">
        <h2 className="hover-underline-animation text-3xl sm:text-4xl font-bold uppercase tracking-wide">
          Contact <span className="text-red-500">Us</span>
        </h2>
      </div>

      {/* Point of Contact Cards */}
      <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 mb-12">
        {contacts.map((person) => (
          <a
            key={person.name}
            href={person.href}
            className="w-full sm:w-[250px] p-6 text-center rounded-2xl bg-gradient-to-b from-[#f600005d] to-[#ff0000] border border-red-500/40 shadow-lg transition-transform duration-200 hover:-translate-y-1"
          >
            <h3 className="text-white font-bold text-2xl">{person.name}</h3>
            <p className="mt-2 text-white/95 text-sm sm:text-base font-medium">
              {person.phone}
            </p>
          </a>
        ))}
      </div>

      {/* Mail, Location, and Professor In-charge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-black/70 border border-red-900/40 p-6 space-y-3">
          <h3 className="text-lg font-bold uppercase tracking-wider text-red-500">
            Mail Us At
          </h3>
          <div className="space-y-2.5 text-sm sm:text-base">
            {emails.map((item) => (
              <div key={item.address}>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  {item.label}
                </p>
                <a
                  href={`mailto:${item.address}`}
                  className="text-white hover:text-red-400 transition-colors break-all font-medium"
                >
                  {item.address}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-black/70 border border-red-900/40 p-6 space-y-3">
          <h3 className="text-lg font-bold uppercase tracking-wider text-red-500">
            Our Location
          </h3>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            E-Cell office, 1st Floor VNIT Canteen, Visvesvaraya National
            Institute Of Technology, South Ambazari Road, Abhyankar Nagar,
            Nagpur-440010
          </p>
        </div>

        <div className="rounded-2xl bg-black/70 border border-red-900/40 p-6 flex flex-col items-center justify-center text-center">
          <img
            src={agastiSignature}
            alt="Signature of Dr. Amrut Vijay Agasti"
            className="h-14 w-auto object-contain mb-3 opacity-95"
          />
          <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-red-500">
            Dr. Amrut Vijay Agasti
          </h3>
          <p className="text-sm text-gray-300">
            Professor In-charge, E-Cell, VNIT
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
