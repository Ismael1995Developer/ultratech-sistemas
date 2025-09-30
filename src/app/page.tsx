"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import ElectricalServices from "../components/ElectricalServices";
import Projects from "../components/Projects";
import Values from "../components/Values";
import About from "../components/About";
import Courses from "../components/Courses";
import Plans from "../components/Plans";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import DeveloperBanner from "../components/DeveloperBanner";
import PopupAd from "../components/PopupAd";
import PriceTablePopup from "../components/PriceTablePopup";
import ScrollToTopButton from "../components/ScrollToTopButton";
import StructuredDataScripts from "../components/StructuredDataScripts";

export default function Home() {
  const [isPricePopupOpen, setIsPricePopupOpen] = useState(false);

  // Verificação de ambiente para carregar Analytics e SpeedInsights apenas em produção
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <div className="font-sans">
      <Header onOpenPricePopup={() => setIsPricePopupOpen(true)} />
      <Hero onOpenPricePopup={() => setIsPricePopupOpen(true)} />
      <Benefits />
      <Services />
      <ElectricalServices />
      <Projects />
      <Values />
      <About />
      <Courses />
      <Plans onOpenPricePopup={() => setIsPricePopupOpen(true)} />
      <Testimonials />
      <Contact onOpenPricePopup={() => setIsPricePopupOpen(true)} />
      <Footer />
      <DeveloperBanner />

      {/* Popup de Preços */}
      <PriceTablePopup isOpen={isPricePopupOpen} onClose={() => setIsPricePopupOpen(false)} />

      {/* Popup de Anúncio */}
      <PopupAd />

      {/* Botão de Scroll to Top */}
      <ScrollToTopButton />

      {/* Analytics e Speed Insights apenas em produção */}
      {isProduction && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}

      {/* Dados Estruturados para SEO */}
      <StructuredDataScripts
        includeServices={true}
        includeCourses={true}
        includeFAQ={true}
        includePlans={true}
      />
    </div>
  );
}
