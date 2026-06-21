"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[80vh] lg:min-h-[90vh]"
    >
      {/* Background Gradient */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black
          via-black
          to-[#0a1200]
        "
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 min-h-[80vh] lg:min-h-[90vh] flex items-center">
        <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[1fr_0.9fr]">

          {/* LEFT SIDE */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center border border-lime-400/30 px-4 py-2"
            >
              <span className="text-xs sm:text-sm uppercase tracking-wider text-lime-400">
                Stronger Than Yesterday
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="
                heading-font
                uppercase
                text-white
                leading-[0.85]
                tracking-tight
              "
            >
              <span className="block text-[3.8rem] sm:text-[5rem] md:text-[7rem] lg:text-[11rem]">
                Become
              </span>

              <span className="block text-[3.8rem] sm:text-[5rem] md:text-[7rem] lg:text-[11rem]">
                Impossible
              </span>

              <span className="block text-[3.8rem] sm:text-[5rem] md:text-[7rem] lg:text-[11rem]">
                To Ignore.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 max-w-xl text-base md:text-lg text-zinc-400"
            >
              Elite coaching. Strength systems. Real transformation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Link
  href="/register"
  className="
  bg-lime-400
  px-8
  py-4
  font-bold
  text-black
  transition-all
  duration-300
  hover:scale-105
  hover:shadow-[0_0_60px_rgba(198,255,0,.65)]
  "
>
  START TODAY
</Link>

              <a
  href="#contact"
  className="
  border
  border-white/10
  px-8
  py-4
  text-white
  transition-all
  hover:border-lime-400/40
  "
>
  BOOK CONSULTATION
</a>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <div
            className="
              relative
              mt-2
              lg:mt-0
              lg:translate-x-20
            "
          >
            {/* Glow */}
            <div
              className="
                absolute
                top-1/2
                left-1/2
                h-[300px]
                w-[300px]
                lg:h-[500px]
                lg:w-[500px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-lime-400/15
                blur-[180px]
              "
            />

            <motion.div
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <Image
                src="/images/hero-athlete.png"
                alt="Fitness Forest Athlete"
                width={1200}
                height={1600}
                priority
                className="
                  relative
                  z-10
                  w-full
                  max-w-[280px]
                  mx-auto
                  lg:max-w-none
                  lg:scale-[1.35]
                  object-contain
                  drop-shadow-[0_0_80px_rgba(198,255,0,0.08)]
                "
              />
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="
                relative
                mt-4
                mx-auto
                w-fit
                lg:absolute
                lg:bottom-0
                lg:left-0
                z-20
                border
                border-white/10
                bg-black/80
                backdrop-blur-md
                px-6
                py-4
              "
            >
              <p className="heading-font text-4xl lg:text-5xl text-lime-400">
                500+
              </p>

              <p className="text-xs tracking-[0.3em] text-zinc-400 uppercase">
                Active Members
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}