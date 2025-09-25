"use client";

import { useEffect } from "react";
import { useCookies } from "../hooks/useCookies";

// Configurações do Google AdSense
const ADSENSE_CLIENT_ID = "ca-pub-2168289191342379";

interface CookieScriptManagerProps {
  children?: React.ReactNode;
}

export default function CookieScriptManager({ children }: CookieScriptManagerProps) {
  const { canUseAnalytics, canUseMarketing, isLoading } = useCookies();

  useEffect(() => {
    if (isLoading) return;

    // Configurar consentimento inicial do GTM
    const configureGTMConsent = () => {
      if (typeof window === "undefined" || !window.dataLayer) return;

      // Configura consentimento inicial do GTM
      window.dataLayer.push({
        event: "gtm.init",
        gtm: {
          consent: {
            analytics_storage: canUseAnalytics() ? "granted" : "denied",
            ad_storage: canUseMarketing() ? "granted" : "denied",
            ad_user_data: canUseMarketing() ? "granted" : "denied",
            ad_personalization: canUseMarketing() ? "granted" : "denied",
            functionality_storage: "granted", // Sempre permitido
            personalization_storage: canUseMarketing() ? "granted" : "denied",
            security_storage: "granted", // Sempre permitido
          },
        },
      });
    };

    configureGTMConsent();

    // Google Analytics já está carregado no layout principal
    // Apenas configuramos consentimento se necessário
    if (canUseAnalytics()) {
      // Google Analytics já carregado, apenas configuramos consentimento
      configureGoogleAnalyticsConsent(true);
    } else {
      // Usuário não consentiu com analytics
      configureGoogleAnalyticsConsent(false);
    }

    // Google AdSense (Marketing)
    if (canUseMarketing()) {
      loadGoogleAdSense();
    }

    // Facebook Pixel (Marketing)
    if (canUseMarketing()) {
      loadFacebookPixel();
    }
  }, [canUseAnalytics, canUseMarketing, isLoading]);

  const configureGoogleAnalyticsConsent = (consent: boolean) => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;

    // Configura o consentimento do Google Analytics
    window.gtag("consent", "update", {
      analytics_storage: consent ? "granted" : "denied",
      ad_storage: "denied", // Sempre negado para LGPD
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  };

  const loadGoogleAdSense = () => {
    if (typeof window === "undefined") return;

    // Verifica se já existe
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  };

  const loadFacebookPixel = () => {
    if (typeof window === "undefined") return;

    // Verifica se já existe
    if (typeof window.fbq === "function") return;

    const script = document.createElement("script");
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);
  };

  return <>{children}</>;
}

// Extensão do Window para TypeScript
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}
