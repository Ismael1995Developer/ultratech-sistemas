/**
 * Utilitários para dados estruturados (JSON-LD) da Ultratech Sistemas
 * Implementa schemas do Schema.org para melhor SEO e rich snippets
 */

export interface OrganizationData {
  name: string;
  url: string;
  logo: string;
  description: string;
  telephone: string;
  email: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  sameAs: string[];
}

export interface LocalBusinessData extends OrganizationData {
  geo: {
    latitude: number;
    longitude: number;
  };
  priceRange: string;
  openingHours: string;
  foundingDate: string;
  numberOfEmployees: string;
  areaServed: string;
}

export interface ServiceData {
  serviceType: string;
  provider: string;
  areaServed: string;
  description: string;
  url?: string;
}

export interface CourseData {
  name: string;
  description: string;
  image: string;
  price: string;
  priceCurrency: string;
  availability: string;
  url: string;
  ratingValue?: string;
  reviewCount?: string;
}

export interface ArticleData {
  headline: string;
  description: string;
  image: string;
  author: string;
  datePublished: string;
  dateModified: string;
  url: string;
}

export interface FAQData {
  question: string;
  answer: string;
}

export interface PlanData {
  name: string;
  description: string;
  price: string;
  priceCurrency: string;
  billingIncrement: string;
  url: string;
  features: string[];
  category: string;
  availability: string;
}

// Dados base da empresa
export const companyData: OrganizationData = {
  name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
  url: "https://ultratechsistemas.com.br",
  logo: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
  description:
    "Empresa de engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético.",
  telephone: "+55-54-99214-3922",
  email: "ultratechsistemas@gmail.com",
  address: {
    streetAddress: "Rua Henrique Leonardi, 645",
    addressLocality: "Caxias do Sul",
    addressRegion: "RS",
    postalCode: "95084-020",
    addressCountry: "BR",
  },
  sameAs: [
    "https://www.facebook.com/ultratechsistemas",
    "https://www.instagram.com/ultratechsistemas",
    "https://www.linkedin.com/company/ultratechsistemas",
  ],
};

// Dados de negócio local
export const localBusinessData: LocalBusinessData = {
  ...companyData,
  geo: {
    latitude: -29.167,
    longitude: -51.179,
  },
  priceRange: "$$",
  openingHours: "Mo-Fr 09:00-18:00",
  foundingDate: "2019",
  numberOfEmployees: "5-10",
  areaServed: "Rio Grande do Sul e Santa Catarina",
};

// Serviços oferecidos
export const servicesData: ServiceData[] = [
  {
    serviceType: "Laudo e Inspeção de SPDA",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description:
      "Serviço especializado de inspeção e elaboração de Laudo de SPDA conforme NBR 5419, com emissão de ART.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
  {
    serviceType: "Projetos de Energia Solar Fotovoltaica",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description:
      "Projetos completos de sistemas fotovoltaicos com ART, homologação junto às concessionárias e consultoria técnica especializada.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
  {
    serviceType: "Engenharia Elétrica Industrial",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description:
      "Projetos elétricos industriais e prediais com foco em eficiência energética e conformidade normativa.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
  {
    serviceType: "Termografia Elétrica",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description:
      "Inspeção termográfica de equipamentos elétricos para identificação de pontos de aquecimento e falhas.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
  {
    serviceType: "Consultoria Técnica",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description:
      "Consultoria especializada em energia solar e elétrica para integradores e empresas do setor energético.",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
];

// Cursos oferecidos
export const coursesData: CourseData[] = [
  {
    name: "Curso de Energia Solar Fotovoltaica",
    description:
      "Curso completo de energia solar com prática em campo, certificado e suporte pós-curso. Aprenda desde o dimensionamento até a homologação de sistemas fotovoltaicos.",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    price: "1497.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/#cursos",
    ratingValue: "4.9",
    reviewCount: "112",
  },
  {
    name: "Curso de Engenharia Elétrica Industrial",
    description:
      "Capacitação em projetos elétricos industriais com foco em eficiência energética e conformidade normativa.",
    image: "https://ultratechsistemas.com.br/images/industrial.webp",
    price: "1297.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/#cursos",
    ratingValue: "4.8",
    reviewCount: "89",
  },
  {
    name: "Curso de SPDA e Aterramento",
    description:
      "Treinamento especializado em sistemas de proteção contra descargas atmosféricas e aterramento elétrico.",
    image: "https://ultratechsistemas.com.br/images/aterramento.webp",
    price: "997.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/#cursos",
    ratingValue: "4.7",
    reviewCount: "67",
  },
];

// FAQs comuns
export const faqData: FAQData[] = [
  {
    question: "Quanto tempo demora a homologação de um sistema solar?",
    answer:
      "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia. Com nossa consultoria especializada, conseguimos acelerar este processo.",
  },
  {
    question: "O laudo SPDA precisa de ART?",
    answer:
      "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado no CREA.",
  },
  {
    question: "Vocês atendem outras regiões além do RS e SC?",
    answer:
      "Sim, atendemos todo o Brasil através de consultoria remota e deslocamento quando necessário.",
  },
  {
    question: "Qual a garantia dos projetos elaborados?",
    answer:
      "Oferecemos garantia de 12 meses para todos os projetos, com suporte técnico especializado durante todo o período.",
  },
  {
    question: "Os cursos emitem certificado válido?",
    answer:
      "Sim, todos os nossos cursos emitem certificado válido e reconhecido pelo mercado, com carga horária adequada para cada modalidade.",
  },
  {
    question: "Como funciona o suporte pós-curso?",
    answer:
      "Oferecemos 6 meses de suporte gratuito via WhatsApp e email, além de acesso ao grupo exclusivo de alunos no Telegram.",
  },
  {
    question: "Qual a diferença entre os planos Ultra, Power e UltraPower?",
    answer:
      "O plano Ultra é ideal para iniciantes com 2 projetos/mês. O Power é o mais vendido com 5 projetos/mês e SLA de 72h. O UltraPower oferece 12 projetos/mês com engenheiro dedicado e SLA de 24-48h.",
  },
  {
    question: "Posso cancelar meu plano a qualquer momento?",
    answer:
      "Sim, não há fidelidade. O cancelamento pode ser feito com aviso prévio de 30 dias, sem multas ou taxas adicionais.",
  },
  {
    question: "Como funciona o rollover de projetos?",
    answer:
      "Até 50% da franquia mensal pode ser acumulada por 30 dias, permitindo maior flexibilidade no uso dos projetos incluídos no plano.",
  },
  {
    question: "Qual o custo de projetos excedentes?",
    answer:
      "Projetos excedentes custam R$ 449 (Ultra), R$ 399 (Power) ou R$ 349 (UltraPower) cada, com desconto progressivo conforme o plano escolhido.",
  },
];

// Planos de assinatura
export const plansData: PlanData[] = [
  {
    name: "Plano Ultra",
    description:
      "Ideal para iniciantes e baixo volume de projetos. Inclui 2 projetos por mês com SLA de até 5 dias úteis.",
    price: "690.00",
    priceCurrency: "BRL",
    billingIncrement: "P1M",
    url: "https://ultratechsistemas.com.br/#planos",
    features: [
      "2 projetos/mês incluídos (≤ 7,5 kW)",
      "Excedente: R$ 449 cada",
      "SLA: até 5 dias úteis",
      "1 revisão por projeto",
      "Suporte: horário comercial",
    ],
    category: "Projetos de Energia Solar",
    availability: "https://schema.org/InStock",
  },
  {
    name: "Plano Power",
    description:
      "Mais vendido! Para parceiros com fluxo constante. Inclui 5 projetos por mês com SLA de 72h e suporte prioritário.",
    price: "1990.00",
    priceCurrency: "BRL",
    billingIncrement: "P1M",
    url: "https://ultratechsistemas.com.br/#planos",
    features: [
      "5 projetos/mês incluídos (≤ 7,5 kW)",
      "Excedente: R$ 399 cada",
      "SLA: até 72h úteis",
      "2 revisões por projeto",
      "Suporte prioritário + painel",
    ],
    category: "Projetos de Energia Solar",
    availability: "https://schema.org/InStock",
  },
  {
    name: "Plano UltraPower",
    description:
      "Para alto volume e urgência. Inclui 12 projetos por mês com engenheiro dedicado e SLA de 24-48h.",
    price: "4990.00",
    priceCurrency: "BRL",
    billingIncrement: "P1M",
    url: "https://ultratechsistemas.com.br/#planos",
    features: [
      "12 projetos/mês incluídos (≤ 7,5 kW)",
      "Excedente: R$ 349 cada",
      "SLA: 24-48h úteis",
      "Revisões ilimitadas",
      "Engenheiro dedicado",
    ],
    category: "Projetos de Energia Solar",
    availability: "https://schema.org/InStock",
  },
];

/**
 * Gera schema JSON-LD para Organização
 */
export function generateOrganizationSchema(data: OrganizationData = companyData) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: data.name,
    url: data.url,
    logo: data.logo,
    description: data.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressRegion: data.address.addressRegion,
      postalCode: data.address.postalCode,
      addressCountry: data.address.addressCountry,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: data.telephone,
      email: data.email,
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: ["Portuguese", "English"],
    },
    sameAs: data.sameAs,
  };
}

/**
 * Gera schema JSON-LD para LocalBusiness
 */
export function generateLocalBusinessSchema(data: LocalBusinessData = localBusinessData) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: data.name,
    image: data.logo,
    "@id": data.url,
    url: data.url,
    telephone: data.telephone,
    email: data.email,
    priceRange: data.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressRegion: data.address.addressRegion,
      postalCode: data.address.postalCode,
      addressCountry: data.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: data.geo.latitude,
      longitude: data.geo.longitude,
    },
    openingHours: data.openingHours,
    foundingDate: data.foundingDate,
    numberOfEmployees: data.numberOfEmployees,
    areaServed: data.areaServed,
    sameAs: data.sameAs,
  };
}

/**
 * Gera schema JSON-LD para Serviço
 */
export function generateServiceSchema(service: ServiceData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.serviceType,
    provider: {
      "@type": "Organization",
      name: service.provider,
    },
    areaServed: {
      "@type": "Place",
      name: service.areaServed,
    },
    description: service.description,
    url: service.url,
  };
}

/**
 * Gera schema JSON-LD para Curso/Produto
 */
export function generateCourseSchema(course: CourseData) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: course.name,
    image: course.image,
    description: course.description,
    brand: {
      "@type": "Brand",
      name: "Ultratech Sistemas",
    },
    offers: {
      "@type": "Offer",
      url: course.url,
      priceCurrency: course.priceCurrency,
      price: course.price,
      availability: course.availability,
    },
  };

  if (course.ratingValue && course.reviewCount) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: course.ratingValue,
      reviewCount: course.reviewCount,
    };
  }

  return schema;
}

/**
 * Gera schema JSON-LD para Artigo/Blog
 */
export function generateArticleSchema(article: ArticleData) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    image: article.image,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
      logo: {
        "@type": "ImageObject",
        url: companyData.logo,
      },
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    url: article.url,
  };
}

/**
 * Gera schema JSON-LD para FAQ
 */
export function generateFAQSchema(faqs: FAQData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Gera schema JSON-LD para WebSite
 */
export function generateWebSiteSchema() {
  return {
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
  };
}

/**
 * Gera schema JSON-LD para BreadcrumbList
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Gera schema JSON-LD para Plano/Produto de Assinatura
 */
export function generatePlanSchema(plan: PlanData) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: plan.name,
    description: plan.description,
    category: plan.category,
    brand: {
      "@type": "Brand",
      name: "Ultratech Sistemas",
    },
    offers: {
      "@type": "Offer",
      url: plan.url,
      priceCurrency: plan.priceCurrency,
      price: plan.price,
      priceSpecification: {
        "@type": "RecurringPaymentsPriceSpecification",
        price: plan.price,
        priceCurrency: plan.priceCurrency,
        billingIncrement: plan.billingIncrement,
      },
      availability: plan.availability,
      seller: {
        "@type": "Organization",
        name: "Ultratech Sistemas",
      },
    },
    additionalProperty: plan.features.map((feature, index) => ({
      "@type": "PropertyValue",
      name: `Recurso ${index + 1}`,
      value: feature,
    })),
  };
}

/**
 * Gera schema JSON-LD para SoftwareApplication (Planos como Software)
 */
export function generateSoftwareApplicationSchema(plan: PlanData) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: plan.name,
    description: plan.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      url: plan.url,
      priceCurrency: plan.priceCurrency,
      price: plan.price,
      priceSpecification: {
        "@type": "RecurringPaymentsPriceSpecification",
        price: plan.price,
        priceCurrency: plan.priceCurrency,
        billingIncrement: plan.billingIncrement,
      },
      availability: plan.availability,
    },
    provider: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
      url: "https://ultratechsistemas.com.br",
    },
    featureList: plan.features,
  };
}
