import { Metadata } from "next";

/**
 * Metadados SEO otimizados para CTR e posicionamento
 * Alinhados com dados estruturados e melhores práticas
 */

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  ogImage?: string;
  ogType?: string;
  articleAuthor?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
}

// Base URL para URLs canônicas
const BASE_URL = "https://ultratechsistemas.com.br";

// Metadados base da empresa
const baseMetadata = {
  siteName: "Ultratech Sistemas",
  locale: "pt_BR",
  countryName: "Brasil",
  creator: "Ultratech Sistemas",
  publisher: "Ultratech Sistemas",
  verification: {
    google: "googlefd5591f9b1ad46e7",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

/**
 * Gera metadados completos para uma página
 */
export function generatePageMetadata(seoData: SEOData): Metadata {
  const fullUrl = `${BASE_URL}${seoData.canonical}`;

  return {
    ...baseMetadata,
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    alternates: {
      canonical: fullUrl,
      languages: {
        "pt-BR": fullUrl,
      },
    },
    openGraph: {
      type:
        (seoData.ogType as
          | "website"
          | "article"
          | "book"
          | "profile"
          | "music.song"
          | "music.album"
          | "music.playlist"
          | "music.radio_station"
          | "video.movie"
          | "video.episode"
          | "video.tv_show"
          | "video.other") || "website",
      title: seoData.title,
      description: seoData.description,
      url: fullUrl,
      siteName: baseMetadata.siteName,
      locale: baseMetadata.locale,
      countryName: baseMetadata.countryName,
      images: [
        {
          url: seoData.ogImage || `${BASE_URL}/images/Logo_ULTRATECH_HorizontalRGB.png`,
          width: 1200,
          height: 630,
          alt: seoData.title,
          type: "image/png",
        },
      ],
      ...(seoData.articleAuthor && {
        authors: [seoData.articleAuthor],
      }),
      ...(seoData.articlePublishedTime && {
        publishedTime: seoData.articlePublishedTime,
      }),
      ...(seoData.articleModifiedTime && {
        modifiedTime: seoData.articleModifiedTime,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.title,
      description: seoData.description,
      images: [
        {
          url: seoData.ogImage || `${BASE_URL}/images/Logo_ULTRATECH_HorizontalRGB.png`,
          alt: seoData.title,
          width: 1200,
          height: 630,
        },
      ],
      creator: "@ultratechsistemas",
      site: "@ultratechsistemas",
    },
    authors: [{ name: baseMetadata.creator }],
    creator: baseMetadata.creator,
    publisher: baseMetadata.publisher,
    verification: baseMetadata.verification,
    icons: baseMetadata.icons,
    manifest: baseMetadata.manifest,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

// ============================================================================
// METADADOS ESPECÍFICOS POR PÁGINA
// ============================================================================

/**
 * HOMEPAGE - Página principal
 */
export const homePageMetadata: SEOData = {
  title: "Ultratech Sistemas | Projetos Fotovoltaicos, Laudos e Engenharia Elétrica",
  description:
    "Consultoria e projetos em energia solar, SPDA, laudos e serviços de engenharia elétrica. Atendimento especializado com engenheiros credenciados. Solicite um orçamento.",
  keywords: [
    "energia solar",
    "projetos fotovoltaicos",
    "laudos elétricos",
    "engenharia elétrica",
    "SPDA",
    "homologação ANEEL",
    "ART engenharia",
    "consultoria técnica",
    "Caxias do Sul",
    "Rio Grande do Sul",
    "Ultratech Sistemas",
  ],
  canonical: "/",
  ogImage: "/images/Logo_ULTRATECH_HorizontalRGB.png",
};

// ============================================================================
// SERVIÇOS
// ============================================================================

/**
 * PROJETOS FOTOVOLTAICOS
 */
export const projetosFotovoltaicosMetadata: SEOData = {
  title: "Projetos Fotovoltaicos com Homologação e ART | Ultratech Sistemas",
  description:
    "Projeto de energia solar completo com dimensionamento, homologação junto à concessionária e emissão de ART. Reduza sua conta de energia com especialistas.",
  keywords: [
    "projetos fotovoltaicos",
    "energia solar",
    "homologação ANEEL",
    "ART engenharia",
    "dimensionamento solar",
    "sistemas fotovoltaicos",
    "concessionária energia",
    "engenharia solar",
    "projeto elétrico solar",
  ],
  canonical: "/servicos/projetos-fotovoltaicos",
  ogImage: "/images/solEnergia.webp",
};

/**
 * LAUDOS ELÉTRICOS
 */
export const laudosEletricosMetadata: SEOData = {
  title: "Laudos Elétricos e Inspeções Técnicas com ART | Ultratech Sistemas",
  description:
    "Emissão de laudos técnicos e inspeções elétricas conforme normas da ABNT, com responsabilidade técnica garantida. Consulte nossos engenheiros.",
  keywords: [
    "laudos elétricos",
    "inspeções técnicas",
    "ART engenharia",
    "normas ABNT",
    "responsabilidade técnica",
    "engenharia elétrica",
    "laudos técnicos",
    "inspeção elétrica",
    "conformidade técnica",
  ],
  canonical: "/servicos/laudos-eletricos",
  ogImage: "/images/laudos.webp",
};

/**
 * SPDA - Sistema de Proteção contra Descargas Atmosféricas
 */
export const spdaMetadata: SEOData = {
  title: "Laudos e Inspeções de SPDA | Ultratech Sistemas",
  description:
    "Inspeção e emissão de laudo SPDA conforme NBR 5419, com ART assinada por engenheiro eletricista. Segurança e conformidade para sua empresa.",
  keywords: [
    "laudo SPDA",
    "inspeção SPDA",
    "NBR 5419",
    "sistema proteção descargas atmosféricas",
    "ART SPDA",
    "engenharia elétrica",
    "segurança elétrica",
    "conformidade técnica",
    "proteção raios",
  ],
  canonical: "/servicos/laudo-spda",
  ogImage: "/images/aterramento.webp",
};

/**
 * TERMOGRAFIA ELÉTRICA
 */
export const termografiaMetadata: SEOData = {
  title: "Laudos de Termografia Elétrica | Ultratech Sistemas",
  description:
    "Análise termográfica para prevenção de falhas em sistemas elétricos. Relatório técnico com ART e orientações de manutenção preventiva.",
  keywords: [
    "termografia elétrica",
    "análise termográfica",
    "prevenção falhas",
    "manutenção preventiva",
    "inspeção térmica",
    "laudo termografia",
    "ART engenharia",
    "sistemas elétricos",
    "diagnóstico elétrico",
  ],
  canonical: "/servicos/termografia-eletrica",
  ogImage: "/images/termografia.webp",
};

// ============================================================================
// CURSOS
// ============================================================================

/**
 * CURSO DE ENERGIA SOLAR
 */
export const cursoEnergiaSolarMetadata: SEOData = {
  title: "Curso de Energia Solar Fotovoltaica com Certificado | Ultratech Sistemas",
  description:
    "Aprenda energia solar com aulas práticas, material atualizado e certificado reconhecido. Curso completo para eletricistas e engenheiros.",
  keywords: [
    "curso energia solar",
    "treinamento fotovoltaico",
    "certificado energia solar",
    "aulas práticas",
    "engenharia solar",
    "capacitação técnica",
    "curso técnico",
    "energia fotovoltaica",
    "formação profissional",
  ],
  canonical: "/cursos/energia-solar-fotovoltaica",
  ogImage: "/images/solEnergia.webp",
};

/**
 * CURSO DE SPDA
 */
export const cursoSpdaMetadata: SEOData = {
  title: "Curso de SPDA e Aterramento com Prática em Campo | Ultratech Sistemas",
  description:
    "Treinamento em SPDA e aterramento conforme normas técnicas, com conteúdo teórico e prático. Instrutores especialistas e certificado incluso.",
  keywords: [
    "curso SPDA",
    "treinamento aterramento",
    "NBR 5419",
    "prática em campo",
    "instrutores especialistas",
    "certificado SPDA",
    "sistema proteção raios",
    "engenharia elétrica",
    "capacitação técnica",
  ],
  canonical: "/cursos/spda-aterramento",
  ogImage: "/images/aterramento.webp",
};

// ============================================================================
// BLOG/ARTIGOS
// ============================================================================

/**
 * Template para artigos do blog
 */
export function generateBlogPostMetadata(
  title: string,
  description: string,
  slug: string,
  author: string = "Eng. Harrison da Silveira Vianna",
  publishedTime: string = new Date().toISOString().split("T")[0],
  modifiedTime?: string,
  keywords: string[] = []
): SEOData {
  return {
    title: `${title} | Ultratech Sistemas`,
    description,
    keywords: [
      "energia solar",
      "engenharia elétrica",
      "projetos fotovoltaicos",
      "homologação ANEEL",
      "SPDA",
      "laudos técnicos",
      "consultoria técnica",
      ...keywords,
    ],
    canonical: `/blog/${slug}`,
    ogType: "article",
    ogImage: `/images/blog/${slug}.webp`,
    articleAuthor: author,
    articlePublishedTime: publishedTime,
    articleModifiedTime: modifiedTime || publishedTime,
  };
}

// Exemplos de artigos do blog
export const blogPostsMetadata = {
  homologacaoSistema: generateBlogPostMetadata(
    "Como Homologar um Sistema Fotovoltaico em 5 Passos",
    "Aprenda como homologar seu sistema de energia solar junto à concessionária. Guia prático passo a passo com orientações de especialistas.",
    "como-homologar-sistema-fotovoltaico",
    "Eng. Harrison da Silveira Vianna",
    "2025-01-15",
    "2025-01-15",
    ["homologação", "sistema fotovoltaico", "concessionária", "ANEEL", "guia prático"]
  ),

  spdaImportancia: generateBlogPostMetadata(
    "Por que o SPDA é Obrigatório para sua Empresa",
    "Entenda a importância do Sistema de Proteção contra Descargas Atmosféricas e como garantir a segurança da sua instalação elétrica.",
    "spda-obrigatorio-empresa",
    "Eng. Harrison da Silveira Vianna",
    "2025-01-10",
    "2025-01-10",
    ["SPDA", "proteção raios", "segurança elétrica", "NBR 5419", "obrigatório"]
  ),

  manutencaoSistema: generateBlogPostMetadata(
    "Manutenção Preventiva em Sistemas Fotovoltaicos",
    "Dicas essenciais para manter seu sistema de energia solar funcionando com máxima eficiência. Cronograma de manutenção e cuidados.",
    "manutencao-preventiva-sistemas-fotovoltaicos",
    "Eng. Harrison da Silveira Vianna",
    "2025-01-05",
    "2025-01-05",
    ["manutenção", "sistemas fotovoltaicos", "energia solar", "prevenção", "eficiência"]
  ),
};

// ============================================================================
// PÁGINAS INSTITUCIONAIS
// ============================================================================

/**
 * SOBRE A EMPRESA
 */
export const sobreMetadata: SEOData = {
  title: "Sobre a Ultratech Sistemas | Engenharia Especializada em Energia Solar",
  description:
    "Conheça a Ultratech Sistemas, empresa de engenharia especializada em projetos de energia solar e elétrica com mais de 5 anos de experiência no setor.",
  keywords: [
    "sobre ultratech",
    "empresa engenharia",
    "história empresa",
    "missão visão",
    "engenheiros especialistas",
    "experiência setor",
    "Caxias do Sul",
    "Rio Grande do Sul",
  ],
  canonical: "/sobre",
  ogImage: "/images/Logo_ULTRATECH_HorizontalRGB.png",
};

/**
 * CONTATO
 */
export const contatoMetadata: SEOData = {
  title: "Contato Ultratech | Solicite sua Consultoria Técnica",
  description:
    "Entre em contato com a Ultratech Sistemas para solicitar consultoria técnica, projetos de energia solar ou engenharia elétrica. Resposta em até 30 minutos.",
  keywords: [
    "contato ultratech",
    "consultoria técnica",
    "orçamento energia solar",
    "projetos elétricos",
    "solicitar orçamento",
    "telefone ultratech",
    "email contato",
    "Caxias do Sul",
  ],
  canonical: "/contato",
  ogImage: "/images/Logo_ULTRATECH_HorizontalRGB.png",
};

// ============================================================================
// UTILITÁRIOS
// ============================================================================

/**
 * Gera metadados para páginas dinâmicas
 */
export function generateDynamicPageMetadata(
  pageType: "service" | "course" | "blog",
  data: {
    title: string;
    description: string;
    slug: string;
    keywords?: string[];
    author?: string;
    publishedTime?: string;
    modifiedTime?: string;
  }
): Metadata {
  let seoData: SEOData;

  switch (pageType) {
    case "service":
      seoData = {
        title: `${data.title} | Ultratech Sistemas`,
        description: data.description,
        keywords: data.keywords || [],
        canonical: `/servicos/${data.slug}`,
        ogImage: `/images/servicos/${data.slug}.webp`,
      };
      break;

    case "course":
      seoData = {
        title: `${data.title} | Ultratech Sistemas`,
        description: data.description,
        keywords: data.keywords || [],
        canonical: `/cursos/${data.slug}`,
        ogImage: `/images/cursos/${data.slug}.webp`,
      };
      break;

    case "blog":
      seoData = generateBlogPostMetadata(
        data.title,
        data.description,
        data.slug,
        data.author,
        data.publishedTime,
        data.modifiedTime,
        data.keywords
      );
      break;

    default:
      throw new Error(`Tipo de página não suportado: ${pageType}`);
  }

  return generatePageMetadata(seoData);
}

/**
 * Lista todos os metadados disponíveis para referência
 */
export const allMetadata = {
  home: homePageMetadata,
  services: {
    projetosFotovoltaicos: projetosFotovoltaicosMetadata,
    laudosEletricos: laudosEletricosMetadata,
    spda: spdaMetadata,
    termografia: termografiaMetadata,
  },
  courses: {
    energiaSolar: cursoEnergiaSolarMetadata,
    spda: cursoSpdaMetadata,
  },
  blog: blogPostsMetadata,
  institutional: {
    sobre: sobreMetadata,
    contato: contatoMetadata,
  },
};
