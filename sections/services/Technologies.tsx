"use client";

import { motion } from "framer-motion";

const technologies = [
  { icon: "▲", name: "Next.js" },
  { icon: "⚛", name: "React" },
  { icon: "🔷", name: "TypeScript" },
  { icon: "🎨", name: "Tailwind CSS" },
  { icon: "🎬", name: "Framer Motion" },
  { icon: "🤖", name: "OpenAI" },
  { icon: "🗄", name: "Supabase" },
  { icon: "☁", name: "Vercel" },
];

export default function Technologies() {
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
            TECHNOLOGY STACK
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Built With Modern
            <br />
            Technologies
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            We use industry-leading tools to create fast, scalable,
            secure and future-ready digital experiences.
          </p>

        </motion.div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >

              <div className="text-6xl transition-transform duration-300 group-hover:scale-110">
                {tech.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-white">
                {tech.name}
              </h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}