"use client";

import { motion } from "framer-motion";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm font-medium tracking-wide text-cyan-300">
        ✨ Premium Web Development • AI Solutions
      </div>

      {/* Heading */}
      <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl">
        Building
        <br />
        Digital
        <span className="block bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
          Experiences.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
        We create premium websites, modern web applications and AI-powered
        digital experiences that help ambitious businesses stand out and grow.
      </p>

      {/* Buttons */}
      <div className="mt-12 flex flex-wrap gap-5">
        <motion.button
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-2xl bg-cyan-400 px-8 py-4 font-semibold text-black transition-all hover:bg-cyan-300"
        >
          🚀 Get Started
        </motion.button>

        <motion.button
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl hover:border-cyan-400 hover:bg-white/10"
        >
          View Portfolio
        </motion.button>
      </div>

      {/* Features */}
      <div className="mt-14 flex flex-wrap gap-8 text-sm text-gray-500">
        <div>⚡ Lightning Fast</div>
        <div>🔍 SEO Optimized</div>
        <div>🤖 AI Ready</div>
      </div>
    </motion.div>
  );
}