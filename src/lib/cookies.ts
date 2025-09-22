import { cookies } from "next/headers";

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  timestamp: string;
}

const COOKIE_NAME = "cookie_consent";

export async function getCookieConsent(): Promise<CookieConsent | null> {
  try {
    const cookieStore = await cookies();
    const cookieConsent = cookieStore.get(COOKIE_NAME);

    if (!cookieConsent) return null;

    return JSON.parse(cookieConsent.value) as CookieConsent;
  } catch (error) {
    console.error("Erro ao obter consentimento de cookies:", error);
    return null;
  }
}

export async function hasAnalyticsConsent(): Promise<boolean> {
  const consent = await getCookieConsent();
  return consent?.analytics ?? false;
}

export async function hasMarketingConsent(): Promise<boolean> {
  const consent = await getCookieConsent();
  return consent?.marketing ?? false;
}

export async function hasPreferencesConsent(): Promise<boolean> {
  const consent = await getCookieConsent();
  return consent?.preferences ?? false;
}

// Utilitários para o cliente
export function setCookieClient(name: string, value: string, days: number = 365): void {
  if (typeof document === "undefined") return;

  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

export function getCookieClient(name: string): string | null {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

export function deleteCookieClient(name: string): void {
  if (typeof document === "undefined") return;

  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}
