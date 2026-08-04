import Navbar from "@/layout/Navbar";
import Hero from "@/hero/Hero";
import Services from "@/sections/Services";
import Portfolio from "@/sections/Portfolio";
import WhyChoose from "@/sections/WhyChoose";
import Testimonials from "@/sections/Testimonials";
import Process from "@/sections/Process";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Comorynto",
  url: "https://comorynto.vercel.app",
  logo: "https://comorynto.vercel.app/logo.png",
  description:
    "Comorynto builds premium websites, AI-powered business solutions, and modern digital experiences for businesses worldwide.",
  email: "comorynto@gmail.com",
  sameAs: [],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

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
    </>
  );
}