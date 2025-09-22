"use client";

import { useEffect } from "react";
import { useCookies } from "../hooks/useCookies";

interface CookieScriptManagerProps {
  children?: React.ReactNode;
}

export default function CookieScriptManager({ children }: CookieScriptManagerProps) {
  const { canUseAnalytics, canUseMarketing, isLoading } = useCookies();

  useEffect(() => {
    if (isLoading) return;

    // Google Analytics
    if (canUseAnalytics()) {
      loadGoogleAnalytics();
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

  const loadGoogleAnalytics = () => {
    if (typeof window === "undefined") return;

    // Carrega Google Analytics apenas se não estiver já carregado
    if (typeof window.gtag === "function") return;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
    document.head.appendChild(script);

    script.onload = () => {
      window.dataLayer = window.dataLayer || [];
      function gtag(...args: unknown[]) {
        if (window.dataLayer) {
          window.dataLayer.push(args);
        }
      }
      window.gtag = gtag;
      gtag("js", new Date());
      gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
        anonymize_ip: true,
        cookie_flags: "SameSite=Lax;Secure",
      });
    };
  };

  const loadGoogleAdSense = () => {
    if (typeof window === "undefined") return;

    // Verifica se já existe
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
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
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}
