import type { Metadata } from "next";
import Script from "next/script";
import CookieBanner from "../components/CookieBanner";
import CookieScriptManager from "../components/CookieScriptManager";
import ThemeManager from "../components/ThemeManager";
import "./globals.css";

export const metadata: Metadata = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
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
        url: "/images/Logo_ULTRATECH_HorizontalRGB.png",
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
        url: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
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
        url: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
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
        <meta
          name="image"
          content="https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png"
        />
        <meta
          name="logo"
          content="https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png"
        />
        <meta
          property="og:logo"
          content="https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png"
        />
        <meta
          name="twitter:logo"
          content="https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png"
        />

        {/* Schema.org para LocalBusiness */}
        <meta itemProp="name" content="Ultratech Sistemas" />
        <meta
          itemProp="description"
          content="Engenharia especializada em projetos de energia solar e elétrica"
        />
        <meta itemProp="url" content="https://ultratechsistemas.com.br" />
        <meta itemProp="telephone" content="+55 54 99996-1487" />
        <meta itemProp="email" content="ultratechsistemas@gmail.com" />
        <meta
          itemProp="address"
          content="Rua Henrique Leonardi, 645, Caxias do Sul, RS, 95095-180"
        />
        <meta itemProp="openingHours" content="Mo-Fr 09:00-18:00" />

        {/* Preload de recursos críticos */}
        <link
          rel="preload"
          href="/images/Logo_ULTRATECH_HorizontalRGB.png"
          as="image"
          type="image/png"
        />
        <link rel="preload" href="/images/solEnergia.jpg" as="image" type="image/jpeg" />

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

        {/* JSON-LD para LocalBusiness */}
        <Script
          id="json-ld-localbusiness"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://ultratechsistemas.com.br/#organization",
              name: "Ultratech Sistemas",
              alternateName: "Ultratech",
              url: "https://ultratechsistemas.com.br",
              logo: {
                "@type": "ImageObject",
                url: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
                width: 400,
                height: 100,
                caption: "Ultratech Sistemas - Logo",
              },
              image: [
                "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
                "https://ultratechsistemas.com.br/images/solEnergia.jpg",
              ],
              description:
                "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Henrique Leonardi, 645",
                addressLocality: "Caxias do Sul",
                addressRegion: "RS",
                postalCode: "95095-180",
                addressCountry: "BR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -29.196015653901288,
                longitude: -51.206360044175945,
              },
              telephone: "+55 54 99996-1487",
              email: "ultratechsistemas@gmail.com",
              priceRange: "$$",
              openingHours: "Mo-Fr 09:00-18:00",
              foundingDate: "2019",
              numberOfEmployees: "5-10",
              areaServed: {
                "@type": "Country",
                name: "Brasil",
              },
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: -29.196015653901288,
                  longitude: -51.206360044175945,
                },
                geoRadius: "500000",
              },
              sameAs: [
                "https://www.instagram.com/ultratech_projetos/",
                "https://www.facebook.com/profile.php?id=61576290656674",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Serviços de Engenharia",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Projetos de Energia Solar",
                      description: "Projetos fotovoltaicos completos com ART e homologação",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Engenharia Elétrica",
                      description: "Projetos elétricos industriais e prediais",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Consultoria Técnica",
                      description: "Consultoria especializada em energia solar e elétrica",
                    },
                  },
                ],
              },
            }),
          }}
        />

        {/* JSON-LD para Organization */}
        <Script
          id="json-ld-organization"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://ultratechsistemas.com.br/#organization",
              name: "Ultratech Sistemas",
              url: "https://ultratechsistemas.com.br",
              logo: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
              description:
                "Empresa de engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Henrique Leonardi, 645",
                addressLocality: "Caxias do Sul",
                addressRegion: "RS",
                postalCode: "95095-180",
                addressCountry: "BR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+55 54 99996-1487",
                contactType: "customer service",
                availableLanguage: "Portuguese",
                areaServed: "BR",
              },
              sameAs: [
                "https://www.instagram.com/ultratech_projetos/",
                "https://www.facebook.com/profile.php?id=61576290656674",
              ],
            }),
          }}
        />

        {/* JSON-LD para WebSite */}
        <Script
          id="json-ld-website"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://ultratechsistemas.com.br/#website",
              url: "https://ultratechsistemas.com.br",
              name: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
              description:
                "Site oficial da Ultratech Sistemas - Engenharia especializada em projetos de energia solar e elétrica",
              publisher: {
                "@id": "https://ultratechsistemas.com.br/#organization",
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://ultratechsistemas.com.br/?s={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
              inLanguage: "pt-BR",
            }),
          }}
        />

        {/* JSON-LD para BreadcrumbList */}
        <Script
          id="json-ld-breadcrumb"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Início",
                  item: "https://ultratechsistemas.com.br",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Serviços",
                  item: "https://ultratechsistemas.com.br/#servicos",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Energia Solar",
                  item: "https://ultratechsistemas.com.br/#servicos",
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Engenharia Elétrica",
                  item: "https://ultratechsistemas.com.br/#servicos",
                },
              ],
            }),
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
