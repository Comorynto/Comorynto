"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const quickLinks = [
  "Home",
  "Services",
  "Portfolio",
  "Contact",
];

const services = [
  "Web Development",
  "AI Solutions",
  "UI/UX Design",
  "SEO Optimization",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050816]">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">

        <div className="grid gap-14 lg:grid-cols-4">

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Image
              src="/logo.png"
              alt="Comorynto"
              width={170}
              height={55}
              className="h-auto"
            />

            <p className="mt-6 leading-8 text-gray-400">
              Building premium websites, AI-powered applications and
              digital experiences that help ambitious businesses grow.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 transition hover:text-cyan-400"
                  >
                    {link}
                  </a>
                </li>
              ))}

            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-lg font-bold text-white">
              Services
            </h3>

            <ul className="space-y-4">

              {services.map((service) => (
                <li
                  key={service}
                  className="text-gray-400"
                >
                  {service}
                </li>
              ))}

            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-lg font-bold text-white">
              Contact
            </h3>

            <p className="text-gray-400">
              Have a project in mind?
            </p>

            <a
              href="mailto:comorynto@gmail.com"
              className="mt-4 block font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              📧 comorynto@gmail.com
            </a>

            <div className="mt-8 flex gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl transition hover:border-cyan-400 hover:bg-cyan-400/10">
                🌐
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl transition hover:border-cyan-400 hover:bg-cyan-400/10">
                💼
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl transition hover:border-cyan-400 hover:bg-cyan-400/10">
                ✉️
              </div>

            </div>

          </motion.div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Comorynto. All rights reserved.
        </div>

      </div>

    </footer>
  );
}