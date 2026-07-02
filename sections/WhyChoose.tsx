"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description:
      "Optimized websites built for speed, smooth performance and exceptional user experience.",
  },
  {
    icon: "🎨",
    title: "Premium Design",
    description:
      "Modern interfaces crafted with attention to detail that leave a lasting impression.",
  },
  {
    icon: "🤖",
    title: "AI Ready",
    description:
      "Future-proof solutions powered by intelligent automation and AI integrations.",
  },
  {
    icon: "📈",
    title: "Growth Focused",
    description:
      "Built with SEO, conversions and scalability in mind from the very beginning.",
  },
  {
    icon: "🔒",
    title: "Secure",
    description:
      "Reliable architecture following modern security standards and best practices.",
  },
  {
    icon: "🚀",
    title: "Scalable",
    description:
      "Your website grows alongside your business without compromising performance.",
  },
];

export default function WhyChoose() {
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
            WHY CHOOSE US
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Built For Modern Businesses
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            We combine beautiful design, modern development and intelligent
            technology to create experiences that help businesses grow.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-400/20">
                {feature.icon}
              </div>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}