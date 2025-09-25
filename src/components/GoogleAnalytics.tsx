"use client";

import Script from "next/script";
import { useEffect } from "react";

interface GoogleAnalyticsProps {
  measurementId: string;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  useEffect(() => {
    // Inicializa o dataLayer se não existir
    window.dataLayer = window.dataLayer || [];

    // Define a função gtag
    window.gtag = function (...args: unknown[]) {
      window.dataLayer.push(args);
    };

    // Configura o Google Analytics
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      page_title: document.title,
      page_location: window.location.href,
      anonymize_ip: true, // Anonimiza IPs para LGPD
      allow_google_signals: false, // Desabilita sinais do Google para LGPD
      allow_ad_personalization_signals: false, // Desabilita personalização de anúncios
    });
  }, [measurementId]);

  return (
    <>
      {/* Script principal do Google Analytics */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />

      {/* Script de configuração */}
      <Script
        id="google-analytics-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_title: document.title,
              page_location: window.location.href,
              anonymize_ip: true,
              allow_google_signals: false,
              allow_ad_personalization_signals: false,
            });
          `,
        }}
      />
    </>
  );
}
