"use client";

import React from "react";

interface GoogleSearchConsoleOptimizerProps {
  sections?: Array<{
    id: string;
    title: string;
    description: string;
    type: string;
  }>;
  cards?: Array<{
    title: string;
    description: string;
    price?: string;
    category: string;
  }>;
}

export default function GoogleSearchConsoleOptimizer({
  sections = [],
  cards = [],
}: GoogleSearchConsoleOptimizerProps) {
  // Dados estruturados para seções
  const sectionsStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Empresa especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético",
    url: "https://ultratechsistemas.com.br",
    mainEntity: sections.map((section) => ({
      "@type": "WebPageElement",
      name: section.title,
      description: section.description,
      url: `https://ultratechsistemas.com.br/#${section.id}`,
      isPartOf: {
        "@type": "WebPage",
        url: "https://ultratechsistemas.com.br",
      },
    })),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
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
          name: "Cursos",
          item: "https://ultratechsistemas.com.br/#cursos",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Planos",
          item: "https://ultratechsistemas.com.br/#planos",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Contato",
          item: "https://ultratechsistemas.com.br/#contato",
        },
      ],
    },
  };

  // Dados estruturados para cards/produtos
  const cardsStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Produtos e Serviços Ultratech Sistemas",
    description: "Lista de produtos e serviços oferecidos pela Ultratech Sistemas",
    itemListElement: cards.map((card, index) => ({
      "@type": "Product",
      position: index + 1,
      name: card.title,
      description: card.description,
      category: card.category,
      brand: {
        "@type": "Brand",
        name: "Ultratech Sistemas",
      },
      offers: card.price
        ? {
            "@type": "Offer",
            price: card.price,
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
          }
        : undefined,
    })),
  };

  return (
    <>
      {/* Dados estruturados para seções */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(sectionsStructuredData),
        }}
      />

      {/* Dados estruturados para cards */}
      {cards.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cardsStructuredData),
          }}
        />
      )}

      {/* Dados estruturados para FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Quanto tempo demora a homologação de um sistema solar?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia. Com nossa consultoria especializada, conseguimos acelerar este processo.",
                },
              },
              {
                "@type": "Question",
                name: "O laudo SPDA precisa de ART?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado no CREA.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês atendem outras regiões além do RS e SC?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, atendemos todo o Brasil através de consultoria remota e deslocamento quando necessário.",
                },
              },
              {
                "@type": "Question",
                name: "Qual a garantia dos projetos elaborados?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oferecemos garantia de 12 meses para todos os projetos, com suporte técnico especializado durante todo o período.",
                },
              },
              {
                "@type": "Question",
                name: "Os cursos emitem certificado válido?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, todos os nossos cursos emitem certificado válido e reconhecido pelo mercado, com carga horária adequada para cada modalidade.",
                },
              },
            ],
          }),
        }}
      />

      {/* Dados estruturados para LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
            image: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
            "@id": "https://ultratechsistemas.com.br",
            url: "https://ultratechsistemas.com.br",
            telephone: "+55-54-99214-3922",
            email: "ultratechsistemas@gmail.com",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rua Henrique Leonardi, 645",
              addressLocality: "Caxias do Sul",
              addressRegion: "RS",
              postalCode: "95084-020",
              addressCountry: "BR",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: -29.167,
              longitude: -51.179,
            },
            openingHours: "Mo-Fr 09:00-18:00",
            foundingDate: "2019",
            numberOfEmployees: "5-10",
            areaServed: "Rio Grande do Sul e Santa Catarina",
            sameAs: [
              "https://www.facebook.com/ultratechsistemas",
              "https://www.instagram.com/ultratechsistemas",
              "https://www.linkedin.com/company/ultratechsistemas",
            ],
          }),
        }}
      />
    </>
  );
}
