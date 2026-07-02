"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, goals, audience and vision before writing a single line of code.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Beautiful UI/UX prototypes are crafted to match your brand and create an unforgettable experience.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Using modern technologies, we build a lightning-fast, responsive and scalable website.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "After testing and optimization, your website goes live and is ready to grow your business.",
  },
];

export default function Process() {
  return (
    <section className="bg-[#050816] py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            OUR PROCESS
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            From Idea To Launch
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            A simple, transparent workflow designed to deliver exceptional
            digital experiences.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-4">

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              <span className="text-5xl font-black text-cyan-400/30">
                {step.number}
              </span>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                {step.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}