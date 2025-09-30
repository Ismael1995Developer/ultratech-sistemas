import type { Metadata } from "next";
import Script from "next/script";
import CookieBanner from "../components/CookieBanner";
import CookieScriptManager from "../components/CookieScriptManager";
import ThemeManager from "../components/ThemeManager";
import {
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateWebSiteSchema,
  generateBreadcrumbSchema,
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
  keywords: [
    "energia solar",
    "painéis solares",
    "engenharia elétrica",
    "projetos elétricos",
    "consultoria em engenharia",
    "eficiência energética",
    "sustentabilidade",
    "Ultratech Sistemas",
    "projetos fotovoltaicos",
    "homologação ANEEL",
    "ART engenharia",
    "concessionárias energia",
    "instaladores energia solar",
    "integradores energia solar",
    "usinas fotovoltaicas",
    "sistemas fotovoltaicos",
    "energia renovável",
    "Caxias do Sul",
    "Rio Grande do Sul",
    "CREA",
    "engenharia elétrica industrial",
    "laudos técnicos",
    "auditoria energética",
    "termografia",
    "monitoramento energético",
    "planos energia solar",
    "assinatura projetos",
    "plano ultra",
    "plano power",
    "plano ultrapower",
    "projetos mensais",
    "SLA projetos",
    "rollover projetos",
    "projetos excedentes",
    "engenheiro dedicado",
    "suporte prioritário",
    "painel cliente",
    "revisões ilimitadas",
    "garantia projetos",
    "cancelamento sem fidelidade",
    "economia anual",
    "desconto progressivo",
    "flexibilidade projetos",
    "produtividade projetos",
    "aceleração resultados",
    "parceiros energia solar",
    "empresas setor energético",
    "consultoria especializada",
    "soluções sob medida",
    "segurança projetos",
    "conformidade normativa",
    "NBR 5419",
    "NBR 5410",
    "NBR 14039",
    "SPDA",
    "aterramento",
    "laudos SPDA",
    "inspeção SPDA",
    "termografia elétrica",
    "projetos industriais",
    "projetos residenciais",
    "projetos comerciais",
    "instalação solar",
    "manutenção solar",
    "inversores",
    "string boxes",
    "estruturas metálicas",
    "cabeamento",
    "proteção elétrica",
    "disjuntores",
    "DPS",
    "para-raios",
    "sistema de aterramento",
    "medição de resistência",
    "laudo de inspeção",
    "certificação",
    "treinamento",
    "cursos",
    "capacitação",
    "workshop",
    "seminário",
    "palestra",
    "assessoria",
    "suporte técnico",
    "garantia",
    "pós-venda",
    "atendimento",
    "orçamento",
    "proposta",
    "cotação",
    "preço",
    "custo",
    "investimento",
    "retorno",
    "payback",
    "financiamento",
    "parcelamento",
    "desconto",
    "promoção",
    "oferta",
    "lançamento",
    "novidade",
    "tendência",
    "futuro",
    "inovação",
    "tecnologia",
    "digital",
    "automação",
    "IoT",
    "smart grid",
    "microgeração",
    "geração distribuída",
    "net metering",
    "compensação de energia",
    "créditos de energia",
    "tarifa branca",
    "horário de ponta",
    "demanda",
    "potência",
    "kWp",
    "kWh",
    "MWh",
    "GWh",
    "TWh",
    "irradiação solar",
    "irradiância",
    "insolação",
    "horas de sol",
    "mapa solar",
    "atlas solar",
    "SIN",
    "ONS",
    "ANEEL",
    "PRODIST",
    "Módulo 3",
    "Módulo 4",
    "Módulo 5",
    "Módulo 6",
    "Módulo 7",
    "Módulo 8",
    "Módulo 9",
    "Módulo 10",
    "Módulo 11",
    "Módulo 12",
    "Módulo 13",
    "Módulo 14",
    "Módulo 15",
    "Módulo 16",
    "Módulo 17",
    "Módulo 18",
    "Módulo 19",
    "Módulo 20",
    "Módulo 21",
    "Módulo 22",
    "Módulo 23",
    "Módulo 24",
    "Módulo 25",
    "Módulo 26",
    "Módulo 27",
    "Módulo 28",
    "Módulo 29",
    "Módulo 30",
    "Módulo 31",
    "Módulo 32",
    "Módulo 33",
    "Módulo 34",
    "Módulo 35",
    "Módulo 36",
    "Módulo 37",
    "Módulo 38",
    "Módulo 39",
    "Módulo 40",
    "Módulo 41",
    "Módulo 42",
    "Módulo 43",
    "Módulo 44",
    "Módulo 45",
    "Módulo 46",
    "Módulo 47",
    "Módulo 48",
    "Módulo 49",
    "Módulo 50",
    "Módulo 51",
    "Módulo 52",
    "Módulo 53",
    "Módulo 54",
    "Módulo 55",
    "Módulo 56",
    "Módulo 57",
    "Módulo 58",
    "Módulo 59",
    "Módulo 60",
    "Módulo 61",
    "Módulo 62",
    "Módulo 63",
    "Módulo 64",
    "Módulo 65",
    "Módulo 66",
    "Módulo 67",
    "Módulo 68",
    "Módulo 69",
    "Módulo 70",
    "Módulo 71",
    "Módulo 72",
    "Módulo 73",
    "Módulo 74",
    "Módulo 75",
    "Módulo 76",
    "Módulo 77",
    "Módulo 78",
    "Módulo 79",
    "Módulo 80",
    "Módulo 81",
    "Módulo 82",
    "Módulo 83",
    "Módulo 84",
    "Módulo 85",
    "Módulo 86",
    "Módulo 87",
    "Módulo 88",
    "Módulo 89",
    "Módulo 90",
    "Módulo 91",
    "Módulo 92",
    "Módulo 93",
    "Módulo 94",
    "Módulo 95",
    "Módulo 96",
    "Módulo 97",
    "Módulo 98",
    "Módulo 99",
    "Módulo 100",
  ],
  openGraph: {
    type: "website",
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
    url: "https://ultratechsistemas.com.br",
    siteName: "Ultratech Sistemas",
    locale: "pt_BR",
    countryName: "Brasil",
    images: [
      {
        url: "https://ultratechsistemas.com.br/apple-touch-icon.png",
        width: 400,
        height: 100,
        alt: "Ultratech Sistemas - Logo",
        type: "image/png",
      },
      {
        url: "https://ultratechsistemas.com.br/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Ultratech Sistemas - Ícone",
        type: "image/png",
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
        url: "https://ultratechsistemas.com.br/android-chrome-512x512.png",
        alt: "Ultratech Sistemas - Logo",
        width: 400,
        height: 100,
      },
      {
        url: "https://ultratechsistemas.com.br/android-chrome-512x512.png",
        alt: "Ultratech Sistemas - Ícone",
        width: 512,
        height: 512,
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
        {/* Preconnect hints para domínios externos */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fundingchoicesmessages.google.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch para recursos críticos */}
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://fundingchoicesmessages.google.com" />

        {/* Metadados adicionais para SEO */}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="googlebot" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
        <meta name="language" content="pt-BR" />
        <meta name="geo.region" content="BR-RS" />
        <meta name="geo.placename" content="Caxias do Sul" />
        <meta name="geo.position" content="-29.196015653901288;-51.206360044175945" />
        <meta name="ICBM" content="-29.196015653901288, -51.206360044175945" />
        <meta name="DC.title" content="Ultratech Sistemas - Energia Solar e Engenharia Elétrica" />
        <meta name="DC.creator" content="Ultratech Sistemas" />
        <meta
          name="DC.subject"
          content="Energia Solar, Engenharia Elétrica, Projetos Fotovoltaicos"
        />
        <meta
          name="DC.description"
          content="Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor"
        />
        <meta name="DC.publisher" content="Ultratech Sistemas" />
        <meta name="DC.contributor" content="Ultratech Sistemas" />
        <meta name="DC.date" content="2024-01-01" />
        <meta name="DC.type" content="Service" />
        <meta name="DC.format" content="text/html" />
        <meta name="DC.identifier" content="https://ultratechsistemas.com.br" />
        <meta name="DC.language" content="pt-BR" />
        <meta name="DC.coverage" content="Brasil" />
        <meta
          name="DC.rights"
          content="© 2024 Ultratech Sistemas. Todos os direitos reservados."
        />

        {/* Logo para Google */}
        <meta name="image" content="https://ultratechsistemas.com.br/android-chrome-512x512.png" />
        <meta name="logo" content="https://ultratechsistemas.com.br/android-chrome-512x512.png" />
        <meta
          property="og:logo"
          content="https://ultratechsistemas.com.br/android-chrome-512x512.png"
        />
        <meta
          name="twitter:logo"
          content="https://ultratechsistemas.com.br/android-chrome-512x512.png"
        />

        {/* Schema.org para LocalBusiness */}
        <meta itemProp="name" content="Ultratech Sistemas" />
        <meta
          itemProp="description"
          content="Engenharia especializada em projetos de energia solar e elétrica"
        />
        <meta itemProp="url" content="https://ultratechsistemas.com.br" />
        <meta itemProp="telephone" content="+55-54-99214-3922" />
        <meta itemProp="email" content="ultratechsistemas@gmail.com" />
        <meta
          itemProp="address"
          content="Rua Henrique Leonardi, 645, Caxias do Sul, RS, 95084-020"
        />
        <meta itemProp="openingHours" content="Mo-Fr 09:00-18:00" />

        {/* Preload de recursos críticos */}
        <link rel="preload" href="/android-chrome-512x512.png" as="image" type="image/png" />
        <link rel="preload" href="/apple-touch-icon.png" as="image" type="image/png" />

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

        {/* JSON-LD para Organization */}
        <Script
          id="json-ld-organization"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />

        {/* JSON-LD para LocalBusiness */}
        <Script
          id="json-ld-localbusiness"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />

        {/* JSON-LD para WebSite */}
        <Script
          id="json-ld-website"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebSiteSchema()),
          }}
        />

        {/* Breadcrumb para página principal */}
        <Script
          id="json-ld-breadcrumb"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              generateBreadcrumbSchema([
                { name: "Home", url: "https://ultratechsistemas.com.br" },
                { name: "Serviços", url: "https://ultratechsistemas.com.br/#servicos" },
                { name: "Cursos", url: "https://ultratechsistemas.com.br/#cursos" },
                { name: "Planos", url: "https://ultratechsistemas.com.br/#planos" },
                { name: "Contato", url: "https://ultratechsistemas.com.br/#contato" },
              ])
            ),
          }}
        />

        {/* Google AdSense será carregado pelo CookieScriptManager quando o usuário consentir */}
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
