"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO • Nova Studio",
    image: "SJ",
    review:
      "Comorynto completely transformed our online presence. The design is stunning, incredibly fast, and our conversions have noticeably improved.",
  },
  {
    name: "Michael Chen",
    role: "Founder • TechWave",
    image: "MC",
    review:
      "Professional from start to finish. Communication was excellent, deadlines were met, and the final product exceeded expectations.",
  },
  {
    name: "Emily Davis",
    role: "Marketing Director",
    image: "ED",
    review:
      "The AI integrations and premium design helped our business stand out immediately. Highly recommended for anyone wanting a modern website.",
  },
];

export default function Testimonials() {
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
            TESTIMONIALS
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            What Our Clients Say
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Trusted by businesses that wanted more than just another website.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 50 }}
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
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              {/* Stars */}
              <div className="mb-6 flex text-xl text-yellow-400">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="leading-8 text-gray-300">
                "{client.review}"
              </p>

              {/* Client */}
              <div className="mt-8 flex items-center">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-lg font-bold text-black">
                  {client.image}
                </div>

                <div className="ml-4">
                  <h3 className="font-semibold text-white">
                    {client.name}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {client.role}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}