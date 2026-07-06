import type { Metadata } from "next";
import Script from "next/script";
import CookieBanner from "../components/CookieBanner";
import CookieScriptManager from "../components/CookieScriptManager";
import ThemeManager from "../components/ThemeManager";
import {
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateWebSiteSchema,
} from "../lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ultratechsistemas.com.br"),
  title: {
    default: "Ultratech Sistemas — Energia Solar e Engenharia Elétrica",
    template: "%s | Ultratech Sistemas",
  },
  description:
    "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#ff6b00" },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
        sizes: "400x100",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  // Keywords enxutas e relevantes — a lista antiga tinha 250+ termos
  // (inclusive "Módulo 3".."Módulo 100"), o que é keyword stuffing: o Google
  // ignora a meta keywords e o lixo só inflava o HTML de TODAS as páginas.
  keywords: [
    "energia solar",
    "engenharia elétrica",
    "projetos fotovoltaicos",
    "homologação concessionária",
    "ART engenharia",
    "laudos técnicos elétricos",
    "SPDA",
    "aterramento",
    "termografia elétrica",
    "projetos elétricos industriais",
    "integradores energia solar",
    "instaladores energia solar",
    "planos de projetos solares",
    "NBR 5419",
    "NBR 5410",
    "geração distribuída",
    "Caxias do Sul",
    "Rio Grande do Sul",
    "Ultratech Sistemas",
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
    url: "https://ultratechsistemas.com.br",
    siteName: "Ultratech Sistemas",
    locale: "pt_BR",
    countryName: "Brasil",
    // og-image real 1200x630 (padrão de compartilhamento) — antes usava o
    // favicon 512x512, que fica cortado/pequeno no WhatsApp/LinkedIn.
    images: [
      {
        url: "https://ultratechsistemas.com.br/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ultratech Sistemas — Energia Solar e Engenharia Elétrica",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/og-image.jpg",
        alt: "Ultratech Sistemas — Energia Solar e Engenharia Elétrica",
        width: 1200,
        height: 630,
      },
    ],
    creator: "@ultratechsistemas",
    site: "@ultratechsistemas",
  },
  alternates: {
    canonical: "https://ultratechsistemas.com.br",
    languages: {
      "pt-BR": "https://ultratechsistemas.com.br",
    },
  },
  category: "technology",
  authors: [{ name: "Ultratech Sistemas" }],
  creator: "Ultratech Sistemas",
  publisher: "Ultratech Sistemas",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "googlefd5591f9b1ad46e7",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Preconnect só pro que carrega IMEDIATAMENTE (GTM/GA). AdSense só
            entra após consentimento (CookieScriptManager) — dns-prefetch basta.
            Fontes do Google não são usadas (fontes do sistema em globals.css). */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://fundingchoicesmessages.google.com" />

        {/* Metadados adicionais para SEO */}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="geo.region" content="BR-RS" />
        <meta name="geo.placename" content="Caxias do Sul" />

        {/* Inicializa tema - sempre light por padrão */}
        <Script id="theme-init-script" strategy="beforeInteractive">
          {`(function(){
            try {
              // Força tema light no servidor e cliente
              var r = document.documentElement;
              r.classList.remove('dark', 'hc');
              r.setAttribute('data-theme', 'light');
            } catch(e) {
              // Fallback silencioso
            }
          })();`}
        </Script>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KR5TMVZQ');
            `,
          }}
        />

        {/* Google Analytics - carregamento imediato com configurações de privacidade */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-9DRY88GZ8W"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9DRY88GZ8W', {
                anonymize_ip: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
                cookie_flags: 'SameSite=Lax;Secure'
              });
            `,
          }}
        />

        {/* Google AdSense será carregado pelo CookieScriptManager quando o usuário consentir */}

        {/* JSON-LD renderizado NO SERVIDOR (script inline, não next/script):
            crawlers e IAs que não executam JS enxergam os dados estruturados
            direto no HTML inicial — antes (afterInteractive) só apareciam
            depois da hidratação. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebSiteSchema()),
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KR5TMVZQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <ThemeManager />
        <CookieScriptManager>
          {children}
          <CookieBanner />
        </CookieScriptManager>
      </body>
    </html>
  );
}
