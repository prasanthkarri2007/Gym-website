"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Programs", "#programs"],
    ["Coaches", "#coaches"],
    ["Results", "#results"],
    ["Membership", "#membership"],
    ["Contact", "#contact"],
  ];

  return (
    <header
      className="
      sticky
      top-0
      z-50
      border-b
      border-white/5
      backdrop-blur-xl
      bg-black/60
      "
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-lime-400" />

            <div>
              <h1 className="text-2xl font-bold">
                FITNESS FOREST
              </h1>

              <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                PERFORMANCE CLUB
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-10">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="
                  text-sm
                  uppercase
                  tracking-wider
                  text-zinc-400
                  transition-all
                  duration-300
                  hover:text-lime-400
                "
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop Join Button */}
          <Link
            href="/register"
            className="
              hidden
              md:block
              bg-lime-400
              px-5
              py-3
              font-bold
              text-black
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-[0_0_30px_rgba(198,255,0,.4)]
            "
          >
            JOIN NOW
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="
          md:hidden
          border-t
          border-white/10
          bg-black
          "
        >
          <div className="flex flex-col p-6 gap-2">

            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setIsOpen(false)}
                className="
                  py-4
                  text-lg
                  font-medium
                  border-b
                  border-white/5
                  text-zinc-300
                  hover:text-lime-400
                "
              >
                {label}
              </a>
            ))}

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="
                mt-8
                block
                w-full
                bg-lime-400
                py-4
                text-center
                font-bold
                text-black
              "
            >
              JOIN NOW
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}