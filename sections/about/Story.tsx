"use client";

import { motion } from "framer-motion";

export default function Story() {
  return (
    <section className="relative bg-[#050816] py-32">

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 sm:px-8 lg:grid-cols-2 lg:px-12">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            OUR STORY
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            More Than Just
            <br />
            Another Agency
          </h2>

          <p className="mt-8 leading-8 text-gray-400">
            Comorynto was founded with one simple goal — to create digital
            experiences that people actually remember. We believe websites
            should do more than just exist; they should inspire confidence,
            build trust and drive real business growth.
          </p>

          <p className="mt-6 leading-8 text-gray-400">
            By combining premium design, modern technologies and AI-powered
            innovation, we help ambitious brands transform ideas into
            beautiful, high-performing products.
          </p>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >

          <div className="absolute inset-0 rounded-[40px] bg-cyan-500/10 blur-[100px]" />

          <div className="relative rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <h3 className="text-3xl font-bold text-white">
              Our Journey
            </h3>

            <div className="mt-10 space-y-8">

              <div className="flex gap-5">
                <div className="text-3xl">💡</div>

                <div>
                  <h4 className="font-semibold text-white">
                    Started with a Vision
                  </h4>

                  <p className="mt-2 text-gray-400">
                    Build premium websites without compromise.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="text-3xl">🚀</div>

                <div>
                  <h4 className="font-semibold text-white">
                    Modern Technologies
                  </h4>

                  <p className="mt-2 text-gray-400">
                    Next.js, AI integrations and scalable architecture.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="text-3xl">🎯</div>

                <div>
                  <h4 className="font-semibold text-white">
                    Client Focused
                  </h4>

                  <p className="mt-2 text-gray-400">
                    Every project is built around the client's goals.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}