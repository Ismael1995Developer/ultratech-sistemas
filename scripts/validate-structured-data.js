/**
 * Script para validar os dados estruturados da Ultratech Sistemas
 * Executa: node scripts/validate-structured-data.js
 */

// Scripts de validação de dados estruturados - imports removidos para evitar warnings ESLint

// Simula os dados estruturados (em produção, estes viriam do build)
const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
    url: "https://ultratechsistemas.com.br",
    logo: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
    description:
      "Empresa de engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Henrique Leonardi, 645",
      addressLocality: "Caxias do Sul",
      addressRegion: "RS",
      postalCode: "95084-020",
      addressCountry: "BR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-54-99214-3922",
      email: "ultratechsistemas@gmail.com",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: ["Portuguese", "English"],
    },
    sameAs: [
      "https://www.facebook.com/ultratechsistemas",
      "https://www.instagram.com/ultratechsistemas",
      "https://www.linkedin.com/company/ultratechsistemas",
    ],
  },

  localBusiness: {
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
  },

  service: {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Laudo e Inspeção de SPDA",
    provider: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
    },
    areaServed: {
      "@type": "Place",
      name: "Rio Grande do Sul e Santa Catarina",
    },
    description:
      "Serviço especializado de inspeção e elaboração de Laudo de SPDA conforme NBR 5419, com emissão de ART.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },

  course: {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Curso de Energia Solar Fotovoltaica",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    description:
      "Curso completo de energia solar com prática em campo, certificado e suporte pós-curso.",
    brand: {
      "@type": "Brand",
      name: "Ultratech Sistemas",
    },
    offers: {
      "@type": "Offer",
      url: "https://ultratechsistemas.com.br/cursos/energia-solar",
      priceCurrency: "BRL",
      price: "1497.00",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "112",
    },
  },

  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Como Homologar um Sistema Fotovoltaico Passo a Passo",
    description:
      "Aprenda como funciona o processo de homologação de energia solar junto à concessionária.",
    image: "https://ultratechsistemas.com.br/blog/homologacao.jpg",
    author: {
      "@type": "Person",
      name: "Eng. Harrison da Silveira Vianna",
    },
    publisher: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
      logo: {
        "@type": "ImageObject",
        url: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
      },
    },
    datePublished: "2025-01-15",
    dateModified: "2025-01-15",
  },

  faq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Quanto tempo demora a homologação de um sistema solar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia.",
        },
      },
      {
        "@type": "Question",
        name: "O laudo SPDA precisa de ART?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado.",
        },
      },
    ],
  },
};

// Função para validar schema
function validateSchema(schema, schemaName) {
  console.log(`\n🔍 Validando ${schemaName}...`);

  const errors = [];
  const warnings = [];

  // Validações básicas
  if (!schema["@context"] || schema["@context"] !== "https://schema.org") {
    errors.push("❌ @context deve ser 'https://schema.org'");
  }

  if (!schema["@type"]) {
    errors.push("❌ @type é obrigatório");
  }

  // Validações específicas por tipo
  switch (schema["@type"]) {
    case "Organization":
      if (!schema.name) errors.push("❌ name é obrigatório para Organization");
      if (!schema.url) errors.push("❌ url é obrigatório para Organization");
      if (!schema.logo) warnings.push("⚠️ logo é recomendado para Organization");
      break;

    case "LocalBusiness":
      if (!schema.name) errors.push("❌ name é obrigatório para LocalBusiness");
      if (!schema.address) errors.push("❌ address é obrigatório para LocalBusiness");
      if (!schema.telephone) errors.push("❌ telephone é obrigatório para LocalBusiness");
      if (!schema.geo) warnings.push("⚠️ geo é recomendado para LocalBusiness");
      break;

    case "Service":
      if (!schema.serviceType) errors.push("❌ serviceType é obrigatório para Service");
      if (!schema.provider) errors.push("❌ provider é obrigatório para Service");
      if (!schema.description) warnings.push("⚠️ description é recomendado para Service");
      break;

    case "Product":
      if (!schema.name) errors.push("❌ name é obrigatório para Product");
      if (!schema.offers) errors.push("❌ offers é obrigatório para Product");
      if (!schema.brand) warnings.push("⚠️ brand é recomendado para Product");
      break;

    case "Article":
      if (!schema.headline) errors.push("❌ headline é obrigatório para Article");
      if (!schema.author) errors.push("❌ author é obrigatório para Article");
      if (!schema.publisher) errors.push("❌ publisher é obrigatório para Article");
      if (!schema.datePublished) warnings.push("⚠️ datePublished é recomendado para Article");
      break;

    case "FAQPage":
      if (!schema.mainEntity || !Array.isArray(schema.mainEntity)) {
        errors.push("❌ mainEntity deve ser um array para FAQPage");
      }
      break;
  }

  // Exibir resultados
  if (errors.length === 0) {
    console.log(`✅ ${schemaName} - Válido`);
  } else {
    console.log(`❌ ${schemaName} - ${errors.length} erro(s):`);
    errors.forEach((error) => console.log(`   ${error}`));
  }

  if (warnings.length > 0) {
    console.log(`⚠️ ${schemaName} - ${warnings.length} aviso(s):`);
    warnings.forEach((warning) => console.log(`   ${warning}`));
  }

  return { errors: errors.length, warnings: warnings.length };
}

// Função principal
function main() {
  console.log("🚀 Validando Dados Estruturados da Ultratech Sistemas");
  console.log("=".repeat(60));

  let totalErrors = 0;
  let totalWarnings = 0;

  // Validar cada schema
  Object.entries(structuredData).forEach(([key, schema]) => {
    const result = validateSchema(schema, key.toUpperCase());
    totalErrors += result.errors;
    totalWarnings += result.warnings;
  });

  // Resumo final
  console.log("\n" + "=".repeat(60));
  console.log("📊 RESUMO DA VALIDAÇÃO");
  console.log("=".repeat(60));
  console.log(
    `✅ Schemas válidos: ${Object.keys(structuredData).length - totalErrors}/${Object.keys(structuredData).length}`
  );
  console.log(`❌ Total de erros: ${totalErrors}`);
  console.log(`⚠️ Total de avisos: ${totalWarnings}`);

  if (totalErrors === 0) {
    console.log("\n🎉 Todos os schemas estão válidos!");
    console.log("✅ Pronto para deploy em produção");
  } else {
    console.log("\n⚠️ Corrija os erros antes do deploy");
    process.exit(1);
  }

  // Gerar URLs de teste
  console.log("\n🔗 URLs para Teste:");
  console.log("• Google Rich Results Test: https://search.google.com/test/rich-results");
  console.log("• Schema.org Validator: https://validator.schema.org/");
  console.log("• Google Search Console: https://search.google.com/search-console");
}

// Executar validação
main();
