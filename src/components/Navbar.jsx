import React, { Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

import ecell from "../assets/ecell logo.png";

const navigation = [
  { name: "Home", href: "#top" },
  { name: "About", href: "#about" },
  { name: "Structure", href: "#timeline" },
  { name: "Stats", href: "#stats" },
  { name: "Investors", href: "#investors" },
  { name: "Speakers", href: "#speakers" },
  { name: "Partners", href: "#partners" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <Popover className="sticky top-0 w-full bg-black/95 backdrop-blur-md border-b border-red-900/40 z-50">
      <div className="max-w-7xl mx-auto pl-6 pr-5 flex items-center justify-between py-2.5 md:space-x-6">
        <div className="flex gap-4 justify-start shrink-0">
          <a
            href="https://www.ecellvnit.org/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">E-Cell VNIT</span>
            <img
              height={48}
              width={110}
              src={ecell}
              alt="E-Cell VNIT"
              className="h-10 w-auto object-contain"
            />
          </a>
        </div>

        <div className="-my-2 mr-1 md:hidden">
          <Popover.Button className="inline-flex items-center justify-center rounded-md bg-[#181818] p-2 text-gray-300 hover:bg-red-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600">
            <span className="sr-only">Open menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </Popover.Button>
        </div>

        <Popover.Group
          as="nav"
          className="hidden md:flex md:items-center md:justify-end md:space-x-5 lg:space-x-7"
        >
          {navigation.map((item) => (
            <a
              key={item.name}
              className="text-xs lg:text-sm font-medium uppercase tracking-wider text-gray-200 hover:text-red-500 transition-colors whitespace-nowrap"
              href={item.href}
            >
              {item.name}
            </a>
          ))}
        </Popover.Group>
      </div>

      <Transition
        as={Fragment}
        enter="duration-200 ease-out"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="duration-100 ease-in"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Popover.Panel className="absolute inset-x-0 top-0 origin-top-right transform transition md:hidden z-50">
          <div className="bg-black border-b border-red-900/50 shadow-xl ring-1 ring-white/10">
            <div className="px-5 pt-4 pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <img
                    height={40}
                    width={100}
                    src={ecell}
                    alt="E-Cell VNIT"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <div className="-mr-2">
                  <Popover.Button className="inline-flex items-center justify-center rounded-md bg-[#181818] p-2 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600">
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </Popover.Button>
                </div>
              </div>
              <div className="mt-6">
                <nav className="grid gap-y-4 text-center">
                  {navigation.map((item) => (
                    <Popover.Button
                      as="a"
                      key={item.name}
                      className="text-sm font-medium uppercase tracking-wider text-gray-100 hover:text-red-500 py-1"
                      href={item.href}
                    >
                      {item.name}
                    </Popover.Button>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};

export default Navbar;
