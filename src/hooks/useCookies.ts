"use client";

import { useState, useEffect } from "react";

interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  timestamp: string;
}

export function useCookies() {
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const cookieConsent = getCookie("cookie-consent");
    if (cookieConsent) {
      try {
        const parsed = JSON.parse(cookieConsent) as CookieConsent;
        setConsent(parsed);
      } catch (error) {
        console.error("Erro ao parsear consentimento de cookies:", error);
      }
    }
    setIsLoading(false);
  }, []);

  const getCookie = (name: string): string | null => {
    if (typeof document === "undefined") return null;

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
    return null;
  };

  const setCookie = (name: string, value: string, days: number = 365) => {
    if (typeof document === "undefined") return;

    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
  };

  const hasConsent = (type: keyof Omit<CookieConsent, "timestamp">): boolean => {
    if (!consent) return false;
    return consent[type];
  };

  const canUseAnalytics = (): boolean => {
    return hasConsent("analytics");
  };

  const canUseMarketing = (): boolean => {
    return hasConsent("marketing");
  };

  const canUsePreferences = (): boolean => {
    return hasConsent("preferences");
  };

  return {
    consent,
    isLoading,
    hasConsent,
    canUseAnalytics,
    canUseMarketing,
    canUsePreferences,
    setCookie,
    getCookie,
  };
}
