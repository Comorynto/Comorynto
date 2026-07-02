"use client";

import { motion } from "framer-motion";

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        GET IN TOUCH
      </p>

      <h2 className="mt-6 text-5xl font-black text-white">
        Let's Talk About
        <br />
        Your Project
      </h2>

      <p className="mt-8 text-lg leading-8 text-gray-400">
        Whether you're starting from scratch or improving an existing
        product, we'd love to hear your ideas and help bring them to life.
      </p>

      <div className="mt-12 space-y-6">

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
        >
          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl">
              📧
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Email
              </h3>

              <p className="mt-1 text-gray-400">
                comorynto@gmail.com
              </p>
            </div>

          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
        >
          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl">
              ⏱
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Response Time
              </h3>

              <p className="mt-1 text-gray-400">
                Usually within 24 hours.
              </p>
            </div>

          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
        >
          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl">
              🌍
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Worldwide
              </h3>

              <p className="mt-1 text-gray-400">
                Working with clients globally.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}