import { Metadata } from "next";
import CookieSettings from "../../components/CookieSettings";

export const metadata: Metadata = {
  title: "Configurações de Cookies",
  description:
    "Gerencie suas preferências de cookies na Ultratech Sistemas. Configure quais tipos de cookies deseja permitir.",
  robots: "noindex, nofollow", // Não indexar página de configurações
};

export default function CookieSettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <CookieSettings />
      </div>
    </div>
  );
}
