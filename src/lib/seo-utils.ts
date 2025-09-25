// Utilitários para SEO e otimização

export interface SEOImage {
  url: string;
  width: number;
  height: number;
  alt: string;
  type?: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
  position: number;
}

// Gera breadcrumbs estruturados
export function generateBreadcrumbs(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      item: item.url,
    })),
  };
}

// Gera dados estruturados para FAQ
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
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

// Gera dados estruturados para serviços
export function generateServiceSchema(
  services: Array<{
    name: string;
    description: string;
    provider: string;
    areaServed: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Serviços de Engenharia",
    description: "Serviços especializados em energia solar e engenharia elétrica",
    provider: {
      "@type": "Organization",
      name: "Ultratech Sistemas",
      url: "https://ultratechsistemas.com.br",
    },
    areaServed: "Brasil",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de Engenharia",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
  };
}

// Gera dados estruturados para avaliações
export function generateReviewSchema(
  reviews: Array<{
    author: string;
    rating: number;
    reviewBody: string;
    datePublished: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Ultratech Sistemas",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length,
      reviewCount: reviews.length,
    },
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
      },
      reviewBody: review.reviewBody,
      datePublished: review.datePublished,
    })),
  };
}

// Gera dados estruturados para curso/evento
export function generateCourseSchema(course: {
  name: string;
  description: string;
  provider: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  price?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: course.provider,
      url: "https://ultratechsistemas.com.br",
    },
    ...(course.startDate && { startDate: course.startDate }),
    ...(course.endDate && { endDate: course.endDate }),
    ...(course.location && {
      location: {
        "@type": "Place",
        name: course.location,
      },
    }),
    ...(course.price && {
      offers: {
        "@type": "Offer",
        price: course.price,
        priceCurrency: "BRL",
      },
    }),
  };
}

// Otimiza texto para SEO
export function optimizeTextForSEO(text: string, maxLength: number = 160): string {
  if (text.length <= maxLength) return text;

  // Remove HTML tags
  const cleanText = text.replace(/<[^>]*>/g, "");

  // Trunca no último espaço antes do limite
  if (cleanText.length <= maxLength) return cleanText;

  const truncated = cleanText.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");

  return lastSpace > 0 ? truncated.substring(0, lastSpace) + "..." : truncated + "...";
}

// Gera meta tags para redes sociais
export function generateSocialMetaTags(
  title: string,
  description: string,
  image: SEOImage,
  url: string
) {
  return {
    "og:title": title,
    "og:description": description,
    "og:image": image.url,
    "og:image:width": image.width.toString(),
    "og:image:height": image.height.toString(),
    "og:image:alt": image.alt,
    "og:url": url,
    "og:type": "website",
    "og:site_name": "Ultratech Sistemas",
    "og:locale": "pt_BR",

    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image.url,
    "twitter:image:alt": image.alt,
    "twitter:site": "@ultratechsistemas",
    "twitter:creator": "@ultratechsistemas",
  };
}

// Valida se URL é canônica
export function isCanonicalUrl(
  url: string,
  baseUrl: string = "https://ultratechsistemas.com.br"
): boolean {
  try {
    const urlObj = new URL(url);
    const baseUrlObj = new URL(baseUrl);

    return (
      urlObj.hostname === baseUrlObj.hostname &&
      urlObj.protocol === baseUrlObj.protocol &&
      !urlObj.searchParams.has("utm_source") &&
      !urlObj.searchParams.has("utm_medium") &&
      !urlObj.searchParams.has("utm_campaign")
    );
  } catch {
    return false;
  }
}

// Gera sitemap dinâmico
export function generateSitemapUrls(baseUrl: string) {
  const currentDate = new Date();

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/#sobre`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/#servicos`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/#beneficios`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#projetos`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#cursos`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#planos`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#formulario`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/politica-privacidade`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/termos-uso`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
  ];
}
