"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How long does a website take to build?",
    answer:
      "Every project is different, but most websites are completed within 2–6 weeks depending on complexity and features.",
  },
  {
    question: "Do you build custom websites?",
    answer:
      "Absolutely. Every website we build is custom-designed and developed to match your brand and business goals.",
  },
  {
    question: "Can you integrate AI into my website?",
    answer:
      "Yes. We can integrate AI chatbots, automation, content generation, intelligent search and many other AI-powered features.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Every website is fully responsive and optimized for desktop, tablet and mobile devices.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer maintenance, updates and support after launch to ensure your website continues performing at its best.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-[#050816] py-32">

      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            FAQ
          </p>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Answers to some of the questions we receive most often.
          </p>
        </motion.div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                className="flex w-full items-center justify-between px-8 py-6 text-left"
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>

                <motion.span
                  animate={{
                    rotate: open === index ? 45 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="text-3xl font-light text-cyan-400"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence>

                {open === index && (
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <p className="px-8 pb-8 leading-8 text-gray-400">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}

              </AnimatePresence>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}