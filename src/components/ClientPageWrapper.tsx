"use client";

import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import DeveloperBanner from "./DeveloperBanner";
import PopupAd from "./PopupAd";
import PriceTablePopup from "./PriceTablePopup";
import ScrollToTopButton from "./ScrollToTopButton";
import WhatsAppFloatButton from "./WhatsAppFloatButton";
import HeroClient from "./HeroClient";
import PlansClient from "./PlansClient";
import ContactClient from "./ContactClient";

interface ClientPageWrapperProps {
  children: React.ReactNode;
  showHero?: boolean;
  showPlans?: boolean;
  showContact?: boolean;
}

export default function ClientPageWrapper({
  children,
  showHero = false,
  showPlans = false,
  showContact = false,
}: ClientPageWrapperProps) {
  const [isPricePopupOpen, setIsPricePopupOpen] = useState(false);

  const handleOpenPricePopup = () => {
    setIsPricePopupOpen(true);
  };

  const handleClosePricePopup = () => {
    setIsPricePopupOpen(false);
  };

  return (
    <>
      <Header onOpenPricePopup={handleOpenPricePopup} />
      {showHero && <HeroClient onOpenPricePopup={handleOpenPricePopup} />}
      {children}
      {showPlans && <PlansClient onOpenPricePopup={handleOpenPricePopup} />}
      {showContact && <ContactClient onOpenPricePopup={handleOpenPricePopup} />}
      <Footer />
      <DeveloperBanner />
      <PopupAd />
      <ScrollToTopButton />
      <WhatsAppFloatButton />
      <PriceTablePopup isOpen={isPricePopupOpen} onClose={handleClosePricePopup} />
    </>
  );
}
