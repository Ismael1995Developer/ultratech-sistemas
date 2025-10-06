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
    installment?: string;
    image?: string;
    saleUrl?: string;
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
    itemListElement: cards
      .filter(
        (card) =>
          card &&
          card.title &&
          card.title.trim() !== "" &&
          card.description &&
          card.description.trim() !== ""
      ) // Filtrar itens sem nome ou descrição
      .map((card, index) => ({
        "@type": "Product",
        position: index + 1,
        name: card.title.trim(),
        description: card.description.trim(),
        image: card.image || "https://ultratechsistemas.com.br/images/logoUltratechAzul.jpeg",
        category: card.category || "Produto",
        brand: {
          "@type": "Brand",
          name: "Ultratech Sistemas",
        },
        offers:
          card.price && card.price.trim() !== ""
            ? {
                "@type": "Offer",
                price: card.price,
                priceCurrency: "BRL",
                availability: "https://schema.org/InStock",
                url: card.saleUrl || "https://ultratechsistemas.com.br",
                priceSpecification: card.installment
                  ? {
                      "@type": "CompoundPriceSpecification",
                      price: card.price,
                      priceCurrency: "BRL",
                      billingIncrement: 1,
                      billingDuration: "P1M",
                      installmentCount: card.installment.match(/\d+/)?.[0] || "1",
                      installmentValue:
                        card.installment
                          .match(/R\$\s*[\d,]+/)?.[0]
                          ?.replace("R$", "")
                          .trim() || card.price,
                    }
                  : undefined,
                shippingDetails: {
                  "@type": "OfferShippingDetails",
                  shippingRate: {
                    "@type": "MonetaryAmount",
                    value: "0",
                    currency: "BRL",
                  },
                  deliveryTime: {
                    "@type": "ShippingDeliveryTime",
                    businessDays: {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    },
                    cutoffTime: "18:00",
                  },
                },
                hasMerchantReturnPolicy: {
                  "@type": "MerchantReturnPolicy",
                  applicableCountry: "BR",
                  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
                  merchantReturnDays: 30,
                  returnMethod: "https://schema.org/ReturnByMail",
                  returnFees: "https://schema.org/FreeReturn",
                },
              }
            : {
                "@type": "Offer",
                price: "0",
                priceCurrency: "BRL",
                availability: "https://schema.org/InStock",
                url: "https://ultratechsistemas.com.br",
              },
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

      {/* FAQ removido para evitar duplicação - já está sendo gerado pelo StructuredDataScripts */}

      {/* Dados estruturados para LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
            image: "https://ultratechsistemas.com.br/icon.png",
            "@id": "https://ultratechsistemas.com.br",
            url: "https://ultratechsistemas.com.br",
            telephone: "+55-54-99996-1487",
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
