import Navbar from "@/layout/Navbar";
import ServicesHero from "@/sections/services/ServicesHero";
import ServiceDetails from "@/sections/services/ServiceDetails";
import Technologies from "@/sections/services/Technologies";
import FAQ from "@/sections/services/FAQ";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <ServicesHero />
      <ServiceDetails />
      <Technologies />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}