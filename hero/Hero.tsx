"use client";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#060816]">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 pt-36 pb-24 sm:px-8 lg:px-12">

        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          <HeroContent />

          <HeroVisual />

        </div>

      </div>
    </section>
  );
}