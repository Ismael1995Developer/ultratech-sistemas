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
  // Preços promocionais e parcelamento
  originalPrice?: string;
  discountPrice?: string;
  installmentCount?: number;
  installmentValue?: string;
  priceValidUntil?: string;
  enrollmentUrl?: string;
  courseType?: string;
  duration?: string;
  level?: string;
  language?: string;
  certificate?: boolean;
  instructor?: string;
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
  logo: "https://ultratechsistemas.com.br/icon.png",
  description:
    "Empresa de engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético.",
  telephone: "+55-54-99996-1487",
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
    "https://www.instagram.com/ultratech_projetos",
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
    name: "Treinamento de Vendas de Energia Solar na Prática",
    description:
      "Aprenda as técnicas mais eficazes para vender energia solar com sucesso. Curso prático com estratégias comprovadas para aumentar suas vendas.",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    price: "497.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/vendas-energia-solar",
    ratingValue: "4.9",
    reviewCount: "112",
    installmentCount: 12,
    installmentValue: "51.40",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://chk.eduzz.com/2443793?a=22372178",
    courseType: "Online",
    duration: "40 horas",
    level: "Intermediário",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
  },
  {
    name: "Descomplicando Energia Solar",
    description:
      "Curso completo para entender e implementar projetos de energia solar. Do básico ao avançado, com foco prático e aplicação real.",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    price: "297.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/descomplicando-energia-solar",
    ratingValue: "4.8",
    reviewCount: "89",
    installmentCount: 12,
    installmentValue: "30.72",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://go.hotmart.com/B102025019G",
    courseType: "Online",
    duration: "30 horas",
    level: "Iniciante",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
  },
  {
    name: "Como Lucrar com Laudo de Engenharia Elétrica",
    description:
      "Aprenda a elaborar laudos técnicos de engenharia elétrica e transforme esse conhecimento em uma fonte de renda lucrativa.",
    image: "https://ultratechsistemas.com.br/images/aterramento.webp",
    price: "49.90",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/laudo-engenharia-eletrica",
    ratingValue: "4.7",
    reviewCount: "67",
    installmentCount: 7,
    installmentValue: "8.16",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://go.hotmart.com/A102025721G",
    courseType: "Online",
    duration: "20 horas",
    level: "Avançado",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
  },
  {
    name: "Contrato Energia Solar Visual Law",
    description:
      "Revitalize seu negócio solar com nossa plataforma de gestão integrada - muito mais que um simples CRM. Nós cobrimos tudo: desde o gerenciamento financeiro refinado, controle total de obras, cálculo de comissões, elaboração de projetos,",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    price: "120.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/energia-solar-fotovoltaica",
    ratingValue: "4.9",
    reviewCount: "156",
    installmentCount: 12,
    installmentValue: "12.41",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://pay.kiwify.com.br/A6yYNFy?afid=mjnkeIh8",
    courseType: "Online",
    duration: "1 hora",
    level: "Avançado",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
  },
  {
    name: "Pack 3 em 1 Instalador Solar, Eletricista Predial/Residencial e Gestor de Obras",
    description:
      "Aprenda a instalar sistemas fotovoltaicos, realizar projetos elétricos prediais/residenciais e gerenciar obras com nosso pack completo e personalizado.",
    image: "https://ultratechsistemas.com.br/images/industrial.webp",
    price: "47.99",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/engenharia-eletrica-industrial",
    ratingValue: "4.8",
    reviewCount: "89",
    installmentCount: 5,
    installmentValue: "10.65",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://pay.kiwify.com.br/RhML5Du?afid=WftV9AsX",
    courseType: "Online",
    duration: "12 horas",
    level: "Avançado",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
  },
  {
    name: "SPDA Instalação e Inspeção",
    description:
      "O curso SPDA Instalação e Inspeção foi desenvolvido para engenheiros, técnicos, projetistas, instaladores, inspetores e outros profissionais que desejam se especializar em sistemas de proteção contra descargas atmosféricas (SPDA).",
    image: "https://ultratechsistemas.com.br/images/aterramento.webp",
    price: "297.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/spda-aterramento",
    ratingValue: "4.7",
    reviewCount: "67",
    installmentCount: 12,
    installmentValue: "32.55",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://go.hotmart.com/X102262248N",
    courseType: "Online",
    duration: "10 horas",
    level: "Intermediário",
    language: "Português",
    certificate: true,
    instructor: "HS Cursos",
  },
  {
    name: "Energia Solar",
    description:
      "Este programa abrangente oferece uma formação completa em sistemas fotovoltaicos, desde os princípios básicos da energia solar até o dimensionamento, instalação e manutenção de painéis solares.",
    image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
    price: "127.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/energia-solar",
    ratingValue: "4.9",
    reviewCount: "156",
    installmentCount: 6,
    installmentValue: "23.83",
    priceValidUntil: "2025-12-31",
    enrollmentUrl: "https://go.hotmart.com/F102025380M?dp=1",
    courseType: "Online",
    duration: "1 hora",
    level: "Avançado",
    language: "Português",
    certificate: true,
    instructor: "Ultratech Sistemas",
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
    "@type": "Course",
    name: course.name,
    description: course.description,
    image: course.image,
    provider: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
      sameAs: "https://ultratechsistemas.com.br",
    },
    offers: {
      "@type": "Offer",
      price: course.price,
      priceCurrency: course.priceCurrency,
      priceValidUntil: course.priceValidUntil || "2025-12-31",
      availability: course.availability,
      url: course.enrollmentUrl || course.url,
      itemOffered: {
        "@type": "Service",
        name: `Acesso ao curso – ${course.name}`,
      },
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
    },
  };

  // Adicionar informações adicionais do curso
  if (course.courseType) {
    schema.courseMode = course.courseType;
  }

  if (course.duration) {
    schema.timeRequired = course.duration;
  }

  if (course.level) {
    schema.educationalLevel = course.level;
  }

  if (course.language) {
    schema.inLanguage = course.language;
  }

  if (course.certificate) {
    schema.hasCourseInstance = {
      "@type": "CourseInstance",
      courseMode: course.courseType || "Online",
      instructor: {
        "@type": "Person",
        name: course.instructor || "Ultratech Sistemas",
      },
    };
  }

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
 * Mapeamento de rotas para breadcrumbs
 */
export const breadcrumbMap: Record<string, Array<{ name: string; url: string }>> = {
  // Página principal
  "/": [{ name: "Home", url: "https://ultratechsistemas.com.br/" }],

  // Serviços
  "/servicos": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
  ],

  // Serviços específicos
  "/servicos/aterramento": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    { name: "Aterramento", url: "https://ultratechsistemas.com.br/servicos/aterramento" },
  ],

  "/servicos/laudos-engenharia-eletrica": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    {
      name: "Laudos de Engenharia Elétrica",
      url: "https://ultratechsistemas.com.br/servicos/laudos-engenharia-eletrica",
    },
  ],

  "/servicos/projetos-eletricos-industriais": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    {
      name: "Projetos Elétricos Industriais",
      url: "https://ultratechsistemas.com.br/servicos/projetos-eletricos-industriais",
    },
  ],

  "/servicos/projetos-fotovoltaicos": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    {
      name: "Projetos Fotovoltaicos",
      url: "https://ultratechsistemas.com.br/servicos/projetos-fotovoltaicos",
    },
  ],

  "/servicos/spda-aterramento": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    {
      name: "SPDA e Aterramento",
      url: "https://ultratechsistemas.com.br/servicos/spda-aterramento",
    },
  ],

  "/servicos/termografia-eletrica": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Serviços", url: "https://ultratechsistemas.com.br/servicos" },
    {
      name: "Termografia Elétrica",
      url: "https://ultratechsistemas.com.br/servicos/termografia-eletrica",
    },
  ],

  // Cursos
  "/cursos": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
  ],

  // Cursos específicos
  "/cursos/vendas-energia-solar": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Treinamento de Vendas de Energia Solar",
      url: "https://ultratechsistemas.com.br/cursos/vendas-energia-solar",
    },
  ],

  "/cursos/descomplicando-energia-solar": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Descomplicando Energia Solar",
      url: "https://ultratechsistemas.com.br/cursos/descomplicando-energia-solar",
    },
  ],

  "/cursos/laudo-engenharia-eletrica": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Como Lucrar com Laudo de Engenharia Elétrica",
      url: "https://ultratechsistemas.com.br/cursos/laudo-engenharia-eletrica",
    },
  ],

  "/cursos/energia-solar-fotovoltaica": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Curso de Energia Solar Fotovoltaica",
      url: "https://ultratechsistemas.com.br/cursos/energia-solar-fotovoltaica",
    },
  ],

  "/cursos/engenharia-eletrica-industrial": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Curso de Engenharia Elétrica Industrial",
      url: "https://ultratechsistemas.com.br/cursos/engenharia-eletrica-industrial",
    },
  ],

  "/cursos/spda-aterramento": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Cursos", url: "https://ultratechsistemas.com.br/cursos" },
    {
      name: "Curso de SPDA e Aterramento",
      url: "https://ultratechsistemas.com.br/cursos/spda-aterramento",
    },
  ],

  // Planos
  "/planos": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Planos", url: "https://ultratechsistemas.com.br/planos" },
  ],

  // Contato
  "/contato": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Contato", url: "https://ultratechsistemas.com.br/contato" },
  ],

  // Sobre
  "/sobre": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Sobre", url: "https://ultratechsistemas.com.br/sobre" },
  ],

  // Políticas
  "/politica-privacidade": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    {
      name: "Política de Privacidade",
      url: "https://ultratechsistemas.com.br/politica-privacidade",
    },
  ],

  "/termos-uso": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    { name: "Termos de Uso", url: "https://ultratechsistemas.com.br/termos-uso" },
  ],

  "/configuracoes-cookies": [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
    {
      name: "Configurações de Cookies",
      url: "https://ultratechsistemas.com.br/configuracoes-cookies",
    },
  ],
};

/**
 * Gera breadcrumb dinâmico baseado na rota
 */
export function generateDynamicBreadcrumbSchema(pathname: string) {
  const breadcrumbItems = breadcrumbMap[pathname] || [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
  ];

  return generateBreadcrumbSchema(breadcrumbItems);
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
    image: "https://ultratechsistemas.com.br/images/logoUltratechAzul.jpeg",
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
