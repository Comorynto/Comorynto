"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "💻",
    title: "Web Development",
    description:
      "Fast, responsive and premium websites built with modern technologies like Next.js and React.",
    features: [
      "Responsive Design",
      "SEO Optimized",
      "Lightning Fast",
      "Modern UI/UX",
    ],
  },
  {
    icon: "🤖",
    title: "AI Solutions",
    description:
      "Integrate AI into your business with intelligent automations, chatbots and custom AI-powered experiences.",
    features: [
      "AI Chatbots",
      "Automation",
      "AI Integration",
      "Future Ready",
    ],
  },
  {
    icon: "🎨",
    title: "UI / UX Design",
    description:
      "Beautiful interfaces that combine aesthetics with usability to create memorable digital experiences.",
    features: [
      "Modern Design",
      "Wireframes",
      "Prototypes",
      "User Experience",
    ],
  },
  {
    icon: "📈",
    title: "SEO Optimization",
    description:
      "Websites engineered to rank higher, load faster and convert more visitors into customers.",
    features: [
      "Technical SEO",
      "Performance",
      "Analytics",
      "Optimization",
    ],
  },
];

export default function ServiceDetails() {
  return (
    <section className="bg-[#050816] py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            WHAT WE OFFER
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Premium Digital Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Every solution is designed to help your business grow with
            performance, creativity and modern technology.
          </p>
        </motion.div>

        <div className="mt-20 space-y-10">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
              }}
              className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
            >
              <div className="grid items-center gap-10 lg:grid-cols-[120px_1fr]">

                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-cyan-400/10 text-6xl">
                  {service.icon}
                </div>

                <div>

                  <h3 className="text-3xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-3xl leading-8 text-gray-400">
                    {service.description}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">

                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-gray-300"
                      >
                        <span className="text-cyan-400">✓</span>
                        {feature}
                      </div>
                    ))}

                  </div>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}