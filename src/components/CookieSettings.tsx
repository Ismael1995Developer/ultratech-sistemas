"use client";

import { useState, useEffect } from "react";
import { Cookie, Shield, CheckCircle, Settings } from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export default function CookieSettings() {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
  });

  useEffect(() => {
    const cookieConsent = getCookie("cookie-consent");
    if (cookieConsent) {
      try {
        const parsed = JSON.parse(cookieConsent);
        setPreferences(parsed);
      } catch (error) {
        console.error("Erro ao parsear consentimento de cookies:", error);
      }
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

  const handlePreferenceChange = (key: keyof CookiePreferences) => {
    if (key === "necessary") return;

    const newPreferences = {
      ...preferences,
      [key]: !preferences[key],
    };

    setPreferences(newPreferences);
  };

  const savePreferences = () => {
    const consent = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };

    setCookie("cookie-consent", JSON.stringify(consent));
    alert("Preferências de cookies salvas com sucesso!");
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
    setPreferences(consent);
    alert("Todos os cookies foram aceitos!");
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
    setPreferences(consent);
    alert("Todos os cookies opcionais foram rejeitados!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <Cookie className="w-8 h-8 text-orange-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Configurações de Cookies
        </h1>
      </div>

      <div className="mb-8">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Utilize as configurações abaixo para gerenciar suas preferências de cookies. Você pode
          ativar ou desativar diferentes tipos de cookies conforme sua necessidade.
        </p>

        <div className="flex flex-wrap gap-3 text-sm">
          <span className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
            <Shield className="w-4 h-4" />
            LGPD Compliant
          </span>
          <span className="flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
            <CheckCircle className="w-4 h-4" />
            GDPR Compliant
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Cookies Necessários */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Settings className="w-6 h-6 text-orange-500" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Cookies Necessários
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Essenciais para o funcionamento básico do site
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                Obrigatório
              </span>
              <div className="w-12 h-6 bg-orange-500 rounded-full flex items-center justify-end px-1">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <p className="mb-2">
              Estes cookies são necessários para que o site funcione corretamente. Eles incluem:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Cookies de sessão para manter você logado</li>
              <li>Preferências de idioma e região</li>
              <li>Configurações de segurança</li>
              <li>Cookies de consentimento</li>
            </ul>
          </div>
        </div>

        {/* Cookies de Analytics */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">A</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Cookies de Analytics
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Nos ajudam a entender como você usa o site
                </p>
              </div>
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
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <p className="mb-2">
              Estes cookies coletam informações sobre como você usa o site, incluindo:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Páginas visitadas e tempo gasto</li>
              <li>Como você chegou ao site</li>
              <li>Informações de dispositivo e navegador</li>
              <li>Dados anonimizados para melhorar a experiência</li>
            </ul>
          </div>
        </div>

        {/* Cookies de Marketing */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-green-600 dark:text-green-400">M</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Cookies de Marketing
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Usados para personalizar anúncios e conteúdo
                </p>
              </div>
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
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <p className="mb-2">
              Estes cookies são usados para mostrar anúncios relevantes e incluem:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Anúncios personalizados baseados em seus interesses</li>
              <li>Medição da eficácia de campanhas publicitárias</li>
              <li>Integração com redes sociais</li>
              <li>Remarketing para visitantes anteriores</li>
            </ul>
          </div>
        </div>

        {/* Cookies de Preferências */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400">P</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Cookies de Preferências
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Lembram suas configurações e preferências
                </p>
              </div>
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
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <p className="mb-2">
              Estes cookies lembram suas escolhas para personalizar sua experiência:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Preferências de idioma e região</li>
              <li>Configurações de acessibilidade</li>
              <li>Tema claro ou escuro</li>
              <li>Configurações de notificações</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={rejectAll}
          className="px-6 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          Rejeitar Todos
        </button>
        <button
          onClick={savePreferences}
          className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium"
        >
          Salvar Preferências
        </button>
        <button
          onClick={acceptAll}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
        >
          Aceitar Todos
        </button>
      </div>
    </div>
  );
}
