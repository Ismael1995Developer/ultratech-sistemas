import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
  description:
    "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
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
  alternates: {
    canonical: "https://ultratechsistemas.com.br",
  },
  openGraph: {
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2168289191342379"
          crossOrigin="anonymous"
          strategy="afterInteractive"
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
      <body>{children}</body>
    </html>
  );
}
