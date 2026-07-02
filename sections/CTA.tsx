"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-36">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-[40px] border border-white/10 bg-white/5 px-10 py-20 text-center backdrop-blur-xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            LET'S BUILD SOMETHING AMAZING
          </p>

          <h2 className="mt-8 text-4xl font-black text-white md:text-6xl">
            Ready To Grow
            <br />
            Your Business?
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Whether you're launching a startup, redesigning your website,
            or building an AI-powered platform, we're ready to bring your
            vision to life.
          </p>

          <div className="mt-14 flex flex-wrap justify-center gap-6">

            <motion.a
              href="mailto:comorynto@gmail.com"
              whileHover={{
                scale: 1.04,
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-9 py-4 font-semibold text-black shadow-[0_20px_45px_rgba(34,211,238,0.35)] transition-all duration-300 hover:shadow-[0_25px_55px_rgba(34,211,238,0.5)]"
            >
              🚀 Start Your Project
            </motion.a>

            <motion.a
              href="mailto:comorynto@gmail.com"
              whileHover={{
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="rounded-2xl border border-white/10 bg-white/5 px-9 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:bg-white/10"
            >
              📧 Email Us
            </motion.a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}