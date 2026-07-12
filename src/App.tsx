import { useState, useRef } from "react";
import Header from "./components/Header";
import MobileDrawer from "./components/MobileDrawer";
import Hero from "./components/Hero";
import CapabilityIndex from "./components/CapabilityIndex";
import IndustryTabs from "./components/IndustryTabs";
import PrinterCarousel from "./components/PrinterCarousel";
import CaseStudyRegistry from "./components/CaseStudyRegistry";
import ProofBand from "./components/ProofBand";
import Testimonial from "./components/Testimonial";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#e2e2e2] font-sans selection:bg-[#ff6b00]/30 selection:text-[#ffdbcc]">
      {/* 
        Mobile Navigation Drawer.
        We place this outside the main content layout.
      */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        hamburgerRef={hamburgerRef}
      />

      {/* 
        The main-content container.
        We apply the native React 19 `inert` prop when the mobile drawer is open
        to satisfy accessibility focus requirements.
      */}
      <div id="main-content" inert={isDrawerOpen ? "" : undefined}>
        <Header onOpenDrawer={openDrawer} hamburgerRef={hamburgerRef} />
        
        <main>
          <Hero />
          <CapabilityIndex />
          <IndustryTabs />
          <PrinterCarousel />
          <CaseStudyRegistry />
          <ProofBand />
          <Testimonial />
          <ContactForm />
        </main>

        <Footer />
      </div>
    </div>
  );
}
