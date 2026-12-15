"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import DeveloperBanner from "./DeveloperBanner";
import PopupAd from "./PopupAd";
import PriceTablePopup from "./PriceTablePopup";
import ScrollToTopButton from "./ScrollToTopButton";
import WhatsAppFloatButton from "./WhatsAppFloatButton";
import HeroClient from "./HeroClient";
import PlansClient from "./PlansClient";
import PlanSubscriptionPopup from "./PlanSubscriptionPopup";
import ContactClient from "./ContactClient";

interface ClientPageWrapperProps {
  children: React.ReactNode;
  showHero?: boolean;
  showPlans?: boolean;
  showContact?: boolean;
  /** Renderizado logo depois dos planos (ex.: FAQ — as dúvidas são sobre os
   *  planos, então vêm depois deles, não antes). */
  afterPlans?: React.ReactNode;
}

interface PlanSelection {
  plan: string;
  amount: number;
  cycle: "mensal" | "anual";
}

export default function ClientPageWrapper({
  children,
  showHero = false,
  showPlans = false,
  showContact = false,
  afterPlans,
}: ClientPageWrapperProps) {
  const [isPricePopupOpen, setIsPricePopupOpen] = useState(false);
  const [planSelection, setPlanSelection] = useState<PlanSelection | null>(null);

  // Abre a tabela de preços automaticamente quando a URL traz ?orcamento=1 —
  // usado por páginas server (ex.: /servicos/projetos-fotovoltaicos) que não
  // têm acesso ao estado do popup, mas são contexto solar/microgeração.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("orcamento")) {
      setIsPricePopupOpen(true);
    }
  }, []);

  const handleOpenPricePopup = () => {
    setIsPricePopupOpen(true);
  };

  const handleClosePricePopup = () => {
    setIsPricePopupOpen(false);
  };

  const handleSubscribePlan = (plan: string, amount: number, cycle: "mensal" | "anual") => {
    setPlanSelection({ plan, amount, cycle });
  };

  return (
    <>
      <Header onOpenPricePopup={handleOpenPricePopup} />
      {showHero && <HeroClient onOpenPricePopup={handleOpenPricePopup} />}
      {children}
      {showPlans && <PlansClient onSubscribePlan={handleSubscribePlan} />}
      {afterPlans}
      {showContact && <ContactClient onOpenPricePopup={handleOpenPricePopup} />}
      <Footer />
      <DeveloperBanner />
      <PopupAd />
      <ScrollToTopButton />
      <WhatsAppFloatButton />
      <PriceTablePopup isOpen={isPricePopupOpen} onClose={handleClosePricePopup} />
      {planSelection && (
        <PlanSubscriptionPopup
          isOpen={!!planSelection}
          onClose={() => setPlanSelection(null)}
          plan={planSelection.plan}
          amount={planSelection.amount}
          cycle={planSelection.cycle}
        />
      )}
    </>
  );
}
