"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "💻",
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built for performance and scalability.",
  },
  {
    icon: "🤖",
    title: "AI Solutions",
    description:
      "AI-powered automations, chatbots and intelligent workflows to help your business grow.",
  },
  {
    icon: "🚀",
    title: "SEO & Growth",
    description:
      "Fast loading, search-engine optimized experiences designed to attract more customers.",
  },
];

export default function Services() {
  return (
    <section className="relative bg-[#050816] py-32">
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
            OUR SERVICES
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            What We Build
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            We create digital experiences that combine beautiful design,
            powerful technology and modern AI to help ambitious brands
            stand out online.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl transition duration-300 group-hover:scale-110 group-hover:bg-cyan-400/20">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-8 text-gray-400">
                {service.description}
              </p>

              {/* Button */}
              <button className="mt-8 flex items-center gap-2 font-semibold text-cyan-400 transition duration-300 group-hover:gap-4">
                Learn More
                <span>→</span>
              </button>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}