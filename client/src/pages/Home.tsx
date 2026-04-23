/**
 * Moura Lash Studio - Home Page
 * Design: "Pétala" — Orgânico Feminino
 * Paleta: Rose Gold (#B76E79), Blush Pink (#FDF2F0), Preto Profundo (#1A1A1A), Branco
 * Tipografia: Cormorant Garamond (títulos) + Lato (corpo)
 */
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
