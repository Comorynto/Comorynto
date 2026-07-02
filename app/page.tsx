import Navbar from "@/layout/Navbar";
import Hero from "@/hero/Hero";
import Services from "@/sections/Services";
import Portfolio from "@/sections/Portfolio";
import WhyChoose from "@/sections/WhyChoose";
import Testimonials from "@/sections/Testimonials";
import Process from "@/sections/Process";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <WhyChoose />
      <Testimonials />
      <Process />
      <CTA />
      <Footer />
    </main>
  );
}