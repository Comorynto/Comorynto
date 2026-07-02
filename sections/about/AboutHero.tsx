"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#050816] pt-44 pb-32">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            ABOUT COMORYNTO
          </p>

          <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">
            Crafting Digital
            <span className="block bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
              Experiences
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            At Comorynto, we build premium websites, modern web applications,
            and AI-powered digital solutions that help businesses stand out,
            grow faster, and leave lasting impressions.
          </p>

        </motion.div>

      </div>
    </section>
  );
}