"use client";

import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section className="relative bg-[#050816] py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            OUR PURPOSE
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Mission & Vision
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Everything we create is driven by a simple philosophy—build
            experiences that are beautiful, fast and meaningful.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-4xl">
              🎯
            </div>

            <h3 className="mt-8 text-3xl font-bold text-white">
              Our Mission
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              To help businesses establish a powerful digital presence through
              premium design, modern development and innovative AI solutions
              that deliver measurable results.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-4xl">
              🚀
            </div>

            <h3 className="mt-8 text-3xl font-bold text-white">
              Our Vision
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              To become a globally recognized digital agency known for
              creativity, innovation and building experiences that inspire
              businesses to reach their full potential.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}