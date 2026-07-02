import Navbar from "@/layout/Navbar";
import AboutHero from "@/sections/about/AboutHero";
import Story from "@/sections/about/Story";
import Mission from "@/sections/about/Mission";
import Values from "@/sections/about/Values";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <AboutHero />
      <Story />
      <Mission />
      <Values />
      <CTA />
      <Footer />
    </main>
  );
}