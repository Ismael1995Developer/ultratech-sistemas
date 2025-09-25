import { Metadata } from "next";

export const defaultMetadata: Metadata = {
  title: {
    default: "Ultratech Sistemas — Energia Solar e Engenharia Elétrica",
    template: "%s | Ultratech Sistemas",
  },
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
  alternates: {
    canonical: "https://ultratechsistemas.com.br",
    languages: {
      "pt-BR": "https://ultratechsistemas.com.br",
    },
  },
  category: "technology",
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
        width: 1200,
        height: 630,
        alt: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
        type: "image/png",
      },
      {
        url: "https://ultratechsistemas.com.br/images/solEnergia.jpg",
        width: 1200,
        height: 630,
        alt: "Projetos de Energia Solar - Ultratech Sistemas",
        type: "image/jpeg",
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
        alt: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
        width: 1200,
        height: 630,
      },
      {
        url: "https://ultratechsistemas.com.br/images/solEnergia.jpg",
        alt: "Projetos de Energia Solar - Ultratech Sistemas",
        width: 1200,
        height: 630,
      },
    ],
    creator: "@ultratechsistemas",
    site: "@ultratechsistemas",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#ff6b00" },
      { rel: "icon", url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = []
): Metadata {
  const fullUrl = `https://ultratechsistemas.com.br${path}`;

  return {
    title,
    description,
    keywords: [
      ...(Array.isArray(defaultMetadata.keywords) ? defaultMetadata.keywords : []),
      ...keywords,
    ],
    openGraph: {
      ...defaultMetadata.openGraph,
      title,
      description,
      url: fullUrl,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title,
      description,
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

// Metadados específicos para páginas
export const pageMetadata = {
  home: generatePageMetadata(
    "Ultratech Sistemas — Energia Solar e Engenharia Elétrica",
    "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor. Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida.",
    "/",
    ["página inicial", "home", "início"]
  ),

  about: generatePageMetadata(
    "Sobre a Ultratech Sistemas — Engenharia Especializada",
    "Conheça a Ultratech Sistemas, empresa de engenharia especializada em projetos de energia solar e elétrica com mais de 5 anos de experiência no setor.",
    "/#sobre",
    ["sobre", "empresa", "história", "missão", "visão"]
  ),

  services: generatePageMetadata(
    "Serviços de Engenharia — Projetos de Energia Solar e Elétrica",
    "Serviços especializados em projetos de energia solar, engenharia elétrica, consultoria técnica, ART e homologação junto às concessionárias.",
    "/#servicos",
    ["serviços", "projetos", "consultoria", "ART", "homologação"]
  ),

  benefits: generatePageMetadata(
    "Benefícios Ultratech — Por que Escolher Nossa Engenharia",
    "Descubra os benefícios de trabalhar com a Ultratech Sistemas: homologação ágil, conformidade total, suporte especializado e eficiência energética.",
    "/#beneficios",
    ["benefícios", "vantagens", "diferenciais", "qualidade"]
  ),

  projects: generatePageMetadata(
    "Casos de Sucesso — Projetos Realizados pela Ultratech",
    "Conheça nossos casos de sucesso em projetos de energia solar e elétrica. Mais de 1500 projetos homologados com 98% de taxa de aprovação.",
    "/#projetos",
    ["projetos", "casos de sucesso", "portfólio", "resultados"]
  ),

  courses: generatePageMetadata(
    "Cursos Ultratech — Capacitação em Energia Solar e Engenharia",
    "Cursos especializados em energia solar e engenharia elétrica ministrados por engenheiros experientes. Certificados válidos e conhecimento técnico atualizado.",
    "/#cursos",
    ["cursos", "treinamento", "capacitação", "educação", "certificação"]
  ),

  plans: generatePageMetadata(
    "Planos de Projetos — Soluções para Instaladores e Empresas",
    "Planos de projetos Ultratech para instaladores e empresas. Escolha entre Ultra, Power e UltraPower com diferentes volumes e benefícios.",
    "/#planos",
    ["planos", "preços", "pacotes", "contratos", "assinatura"]
  ),

  contact: generatePageMetadata(
    "Contato Ultratech — Solicite sua Consultoria Técnica",
    "Entre em contato com a Ultratech Sistemas para solicitar consultoria técnica, projetos de energia solar ou engenharia elétrica. Resposta em até 30 minutos.",
    "/#formulario",
    ["contato", "formulário", "consultoria", "orçamento", "solicitação"]
  ),

  privacy: generatePageMetadata(
    "Política de Privacidade — Ultratech Sistemas",
    "Política de privacidade da Ultratech Sistemas. Conheça como coletamos, usamos e protegemos seus dados pessoais em conformidade com a LGPD.",
    "/politica-privacidade",
    ["política de privacidade", "LGPD", "dados pessoais", "privacidade"]
  ),

  terms: generatePageMetadata(
    "Termos de Uso — Ultratech Sistemas",
    "Termos de uso dos serviços da Ultratech Sistemas. Conheça as condições e regras para utilização de nossos serviços de engenharia.",
    "/termos-uso",
    ["termos de uso", "condições", "regras", "contrato"]
  ),
};
