import Header from "./components/Header";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import GoogleReviewsSection from "./components/GoogleReviewsSection";
import CoverageSection from "./components/CoverageSection";
import FaqSection from "./components/FaqSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-teal-500 selection:text-white">
      {/* Top Header & Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero with LCP & Direct Action */}
        <Hero />

        {/* 2. Key Pillars & Trust Factors */}
        <Highlights />

        {/* 3. Services Catalog & Inquiry Actions */}
        <ServicesSection />

        {/* 4. Real Work Gallery with Lightbox */}
        <GallerySection />

        {/* 5. Trust and direct-contact proof points */}
        <GoogleReviewsSection />

        {/* 6. Geographic Coverage (Brasília & DF) */}
        <CoverageSection />

        {/* 7. Contact & WhatsApp Lead Generation Form */}
        <ContactForm />

        {/* 8. FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer with Business Data & Socials */}
      <Footer />

      {/* Responsive Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
