"use client";

import { motion } from "framer-motion";

const values = [
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We embrace modern technologies and creative thinking to build future-ready digital experiences.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    description:
      "Transparency, honesty and trust are at the heart of every client relationship we build.",
  },
  {
    icon: "⭐",
    title: "Excellence",
    description:
      "From design to development, every detail is refined to deliver exceptional quality.",
  },
  {
    icon: "🚀",
    title: "Growth",
    description:
      "Our success is measured by helping businesses grow, scale and reach new opportunities.",
  },
];

export default function Values() {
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
            OUR VALUES
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            The Principles That
            <br />
            Drive Everything We Do
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Every project at Comorynto is guided by these core values,
            ensuring we deliver work we're proud of and clients love.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="group rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-cyan-400/10 text-5xl transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-400/20">
                {value.icon}
              </div>

              <h3 className="mt-8 text-3xl font-bold text-white">
                {value.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                {value.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}