"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Aurelius",
    category: "Luxury Business Website",
    description:
      "A premium corporate website concept crafted for luxury brands with elegant layouts, refined typography and immersive user experience.",
    image: "/portfolio/aurelius.png",
  },
  {
    title: "AssistIQ",
    category: "AI Business Assistant",
    description:
      "An intelligent AI assistant concept helping businesses automate customer support, streamline workflows and boost productivity.",
    image: "/portfolio/assistiq.png",
  },
  {
    title: "Nova Commerce",
    category: "E-Commerce Platform",
    description:
      "A modern online shopping platform concept focused on premium UI, fast performance and seamless customer experiences.",
    image: "/portfolio/novacommerce.png",
  },
];

export default function Portfolio() {
  return (
    <section className="relative bg-[#060816] py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            PORTFOLIO
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Explore a selection of concept projects demonstrating modern web
            design, AI experiences and premium digital products.
          </p>
        </motion.div>

        {/* Projects */}

        <div className="mt-20 space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/30"
            >
              <div className="grid lg:grid-cols-2">

                {/* Preview */}

                <div className="relative overflow-hidden bg-[#0f1322] p-10">

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
                  >
                    {/* Fake Browser */}

                    <div className="flex items-center gap-3 border-b border-white/10 bg-[#171b2c] px-5 py-4">
                      <div className="h-3 w-3 rounded-full bg-red-400" />
                      <div className="h-3 w-3 rounded-full bg-yellow-400" />
                      <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>

                    <Image
                      src={project.image}
                      alt={project.title}
                      width={900}
                      height={600}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </motion.div>

                </div>

                {/* Content */}

                <div className="flex flex-col justify-center p-10">

                  <span className="w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    Concept Project
                  </span>

                  <h3 className="mt-6 text-3xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-cyan-400">
                    {project.category}
                  </p>

                  <p className="mt-6 leading-8 text-gray-400">
                    {project.description}
                  </p>

                  {/* Tech Stack */}

                  <div className="mt-8 flex flex-wrap gap-3">

                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                      Next.js
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                      Tailwind CSS
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                      TypeScript
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                      Framer Motion
                    </span>

                  </div>

                  <button className="mt-10 flex w-fit items-center gap-2 font-semibold text-cyan-400 transition-all duration-300 group-hover:gap-4">
                    View Concept →
                  </button>

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}