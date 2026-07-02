"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "VisionAI",
    category: "AI Business Website",
    description:
      "A modern AI startup website concept showcasing intelligent automation, premium branding and seamless user experiences.",
    image: "/portfolio/visionai.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI"],
  },
  {
    title: "CommerceFlow",
    category: "E-Commerce Platform",
    description:
      "A premium e-commerce platform concept designed with modern shopping experiences, fast performance and intuitive navigation.",
    image: "/portfolio/commerceflow.png",
    technologies: ["Next.js", "Stripe", "Supabase", "Tailwind CSS"],
  },
  {
    title: "Pulse Dashboard",
    category: "SaaS Dashboard",
    description:
      "A sleek SaaS dashboard concept featuring real-time analytics, authentication and beautiful data visualizations.",
    image: "/portfolio/pulsedashboard.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-[#050816] py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            FEATURED PROJECTS
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Work We're Proud Of
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Explore concept projects showcasing premium websites, AI products
            and modern web applications.
          </p>
        </motion.div>

        {/* Projects */}

        <div className="mt-20 space-y-12">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
            >
              <div className="grid lg:grid-cols-2">

                {/* Browser Preview */}

                <div className="bg-[#0f1322] p-8">

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
                  >

                    {/* Browser Top */}

                    <div className="flex items-center gap-3 border-b border-white/10 bg-[#171b2c] px-5 py-4">
                      <div className="h-3 w-3 rounded-full bg-red-400" />
                      <div className="h-3 w-3 rounded-full bg-yellow-400" />
                      <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>

                    {/* Screenshot */}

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

                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}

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