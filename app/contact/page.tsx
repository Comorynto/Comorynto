import Navbar from "@/layout/Navbar";
import ContactHero from "@/sections/contact/ContactHero";
import ContactSection from "@/sections/contact/ContactSection";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <ContactHero />
      <ContactSection />
      <CTA />
      <Footer />
    </main>
  );
}