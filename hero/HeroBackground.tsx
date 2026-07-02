"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Main Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Top Right Glow */}
      <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-[160px]" />

      {/* Bottom Left Glow */}
      <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[180px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating Orb 1 */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[12%] top-[18%] h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_25px_#22d3ee]"
      />

      {/* Floating Orb 2 */}
      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[18%] top-[28%] h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_20px_#818cf8]"
      />

      {/* Floating Orb 3 */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[18%] left-[30%] h-5 w-5 rounded-full bg-cyan-300 shadow-[0_0_30px_#67e8f9]"
      />

    </div>
  );
}