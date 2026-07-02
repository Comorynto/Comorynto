import Navbar from "@/layout/Navbar";
import PortfolioHero from "@/sections/portfolio/PortfolioHero";
import FeaturedProjects from "@/sections/portfolio/FeaturedProjects";
import Workflow from "@/sections/portfolio/Workflow";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <PortfolioHero />
      <FeaturedProjects />
      <Workflow />
      <CTA />
      <Footer />
    </main>
  );
}