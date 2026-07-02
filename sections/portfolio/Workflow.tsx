"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, goals and audience to create the right strategy.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Beautiful, modern interfaces are designed with user experience and branding in mind.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build fast, responsive and scalable websites using modern technologies.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "After testing and optimization, your project goes live and is ready to grow.",
  },
];

export default function Workflow() {
  return (
    <section className="relative bg-[#050816] py-32">

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            OUR PROCESS
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            From Idea
            <br />
            To Launch
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Every successful project follows a proven process that keeps
            communication clear and quality consistently high.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
            >
              <p className="text-5xl font-black text-cyan-400">
                {step.number}
              </p>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                {step.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}