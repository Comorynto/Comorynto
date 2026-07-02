"use client";

import { motion } from "framer-motion";

export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex w-full items-center justify-center"
    >
      {/* Background Glow */}
      <div className="absolute h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Browser */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-20 w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-[#0f1322] shadow-[0_40px_120px_rgba(0,0,0,0.45)]"
      >
        {/* Browser Top */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#171b2c] px-6 py-5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />

          <div className="ml-5 flex-1 rounded-full bg-white/10 px-5 py-2 text-xs text-gray-400">
            https://comorynto.com
          </div>
        </div>

        {/* Fake Website */}
        <div className="space-y-8 p-8">
          <div className="flex items-center justify-between">
            <div className="h-6 w-28 rounded bg-cyan-400/70" />

            <div className="flex gap-3">
              <div className="h-3 w-10 rounded bg-white/15" />
              <div className="h-3 w-10 rounded bg-white/15" />
              <div className="h-3 w-10 rounded bg-white/15" />
            </div>
          </div>

          <div>
            <div className="h-8 w-56 rounded bg-white/90" />
            <div className="mt-4 h-4 w-64 rounded bg-white/20" />
            <div className="mt-2 h-4 w-52 rounded bg-white/10" />

            <div className="mt-6 flex gap-4">
              <div className="h-10 w-28 rounded-full bg-cyan-400" />
              <div className="h-10 w-28 rounded-full border border-white/15" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((card) => (
              <div
                key={card}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="h-12 rounded-xl bg-cyan-400/20" />
                <div className="mt-4 h-3 w-16 rounded bg-white/20" />
                <div className="mt-2 h-2 w-10 rounded bg-white/10" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-400">24+</p>
              <p className="text-xs text-gray-400">Projects</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-white">98%</p>
              <p className="text-xs text-gray-400">Performance</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-400">AI</p>
              <p className="text-xs text-gray-400">Ready</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Left Floating Card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-16 z-30 hidden w-60 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl shadow-2xl xl:flex"
      >
        <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/20 text-2xl">
          ⚡
        </div>

        <div>
          <h3 className="font-semibold text-white">
            Lightning Fast
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            Optimized Performance
          </p>
        </div>
      </motion.div>

      {/* Right Floating Card */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-16 right-0 z-30 hidden w-60 translate-x-1/2 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl shadow-2xl xl:flex"
      >
        <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/20 text-2xl">
          🤖
        </div>

        <div>
          <h3 className="font-semibold text-white">
            AI Ready
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            Future Proof Technology
          </p>
        </div>
      </motion.div>

      {/* Accent Dot */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="absolute right-0 top-1/2 z-30 hidden h-4 w-4 translate-x-10 rounded-full bg-cyan-400 xl:block"
      />
    </motion.div>
  );
}