import type { Metadata } from "next";
import Script from "next/script";
import CookieBanner from "../components/CookieBanner";
import CookieScriptManager from "../components/CookieScriptManager";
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
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#ff6b00" }],
  },
  keywords: [
    "energia solar",
    "painéis solares",
    "engenharia elétrica",
    "projetos elétricos",
    "consultoria em engenharia",
    "eficiência energética",
    "sustentabilidade",
    "Ultratech Sistemas",
  ],
  openGraph: {
    type: "website",
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor.",
    url: "https://ultratechsistemas.com.br",
    siteName: "Ultratech Sistemas",
    images: [
      {
        url: "https://ultratechsistemas.com.br/Logo_ULTRATECH_HorizontalRGB.png",
        width: 1200,
        height: 630,
        alt: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
    images: ["https://ultratechsistemas.com.br/public/imagens/solEnergia.jpg"],
  },
  alternates: { canonical: "https://ultratechsistemas.com.br" },
  category: "technology",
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

        {/* Inicializa tema - sempre light por padrão */}
        <Script id="theme-init-script" strategy="beforeInteractive">
          {`(function(){
            try {
              // Sempre inicia com light para evitar hidratação
              var r = document.documentElement;
              r.classList.remove('dark', 'hc');
              
              // Aplica tema salvo apenas após hidratação
              setTimeout(function() {
                var t = localStorage.getItem('theme');
                if (t === 'dark') {
                  r.classList.add('dark');
                }
              }, 0);
            } catch(e) {
              // Fallback: sempre light
              document.documentElement.classList.remove('dark', 'hc');
            }
          })();`}
        </Script>
        {/* Google AdSense - carregamento otimizado */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2168289191342379"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />

        {/* JSON-LD para ProfessionalService */}
        <Script
          id="json-ld-ultratech"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Ultratech Sistemas",
              url: "https://ultratechsistemas.com.br",
              logo: "https://ultratechsistemas.com.br/logoUltratechAzul.jpeg",
              image: "https://ultratechsistemas.com.br/Logo_ULTRATECH_HorizontalRGB.png",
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
              priceRange: "$$",
              openingHours: "Mo-Fr 09:00-18:00",
              sameAs: [
                "https://www.instagram.com/ultratech_projetos/",
                "https://www.facebook.com/profile.php?id=61576290656674",
              ],
            }),
          }}
        />
      </head>
      <body>
        <CookieScriptManager>
          {children}
          <CookieBanner />
        </CookieScriptManager>
      </body>
    </html>
  );
}
