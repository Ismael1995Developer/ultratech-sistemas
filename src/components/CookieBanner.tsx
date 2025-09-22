"use client";

import { useState, useEffect } from "react";
import { Cookie, X, Settings, Shield, CheckCircle } from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Sempre obrigatório
    analytics: false,
    marketing: false,
    preferences: false,
  });

  useEffect(() => {
    // Verifica se o usuário já deu consentimento
    const cookieConsent = getCookie("cookie-consent");
    if (!cookieConsent) {
      setIsVisible(true);
    }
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

  const acceptAll = () => {
    const consent = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
      timestamp: new Date().toISOString(),
    };

    setCookie("cookie-consent", JSON.stringify(consent));
    setIsVisible(false);

    // Ativa scripts de analytics se necessário
    if (typeof window !== "undefined") {
      // Google Analytics ou outros scripts podem ser ativados aqui
      console.log("Analytics ativado");
    }
  };

  const acceptSelected = () => {
    const consent = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };

    setCookie("cookie-consent", JSON.stringify(consent));
    setIsVisible(false);
    setShowSettings(false);

    // Ativa scripts baseado nas preferências
    if (preferences.analytics && typeof window !== "undefined") {
      console.log("Analytics ativado");
    }
    if (preferences.marketing && typeof window !== "undefined") {
      console.log("Marketing ativado");
    }
  };

  const rejectAll = () => {
    const consent = {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: new Date().toISOString(),
    };

    setCookie("cookie-consent", JSON.stringify(consent));
    setIsVisible(false);
  };

  const handlePreferenceChange = (key: keyof CookiePreferences) => {
    if (key === "necessary") return; // Não pode ser desabilitado

    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" />

      {/* Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto p-6">
          {!showSettings ? (
            // Banner Principal
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Cookie className="w-6 h-6 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Utilizamos Cookies
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Utilizamos cookies para melhorar sua experiência, analisar o tráfego do site e
                  personalizar conteúdo. Ao continuar navegando, você concorda com nossa{" "}
                  <a
                    href="/politica-privacidade"
                    className="text-orange-500 hover:text-orange-600 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de Privacidade
                  </a>
                  .{" "}
                  <a
                    href="/configuracoes-cookies"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    Gerenciar cookies
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    LGPD Compliant
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    GDPR Compliant
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowSettings(true)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Personalizar
                </button>
                <button
                  onClick={rejectAll}
                  className="px-6 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Rejeitar Todos
                </button>
                <button
                  onClick={acceptAll}
                  className="px-6 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium"
                >
                  Aceitar Todos
                </button>
              </div>
            </div>
          ) : (
            // Configurações Detalhadas
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Configurações de Cookies
                </h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                {/* Cookies Necessários */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Cookies Necessários
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Essenciais para o funcionamento básico do site
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Obrigatório</span>
                    <div className="w-12 h-6 bg-orange-500 rounded-full flex items-center justify-end px-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Cookies de Analytics */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Cookies de Analytics
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Nos ajudam a entender como você usa o site
                    </p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange("analytics")}
                    className={`w-12 h-6 rounded-full flex items-center transition-colors ${
                      preferences.analytics
                        ? "bg-orange-500 justify-end"
                        : "bg-gray-300 dark:bg-gray-600 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                  </button>
                </div>

                {/* Cookies de Marketing */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Cookies de Marketing
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Usados para personalizar anúncios e conteúdo
                    </p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange("marketing")}
                    className={`w-12 h-6 rounded-full flex items-center transition-colors ${
                      preferences.marketing
                        ? "bg-orange-500 justify-end"
                        : "bg-gray-300 dark:bg-gray-600 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                  </button>
                </div>

                {/* Cookies de Preferências */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Cookies de Preferências
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Lembram suas configurações e preferências
                    </p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange("preferences")}
                    className={`w-12 h-6 rounded-full flex items-center transition-colors ${
                      preferences.preferences
                        ? "bg-orange-500 justify-end"
                        : "bg-gray-300 dark:bg-gray-600 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-6 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={acceptSelected}
                  className="px-6 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium"
                >
                  Salvar Preferências
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
