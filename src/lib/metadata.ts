import { Metadata } from "next";
import { homePageMetadata, generatePageMetadata as generateSEOMetadata } from "./seo-metadata";

// Usar os metadados otimizados da homepage
export const defaultMetadata: Metadata = generateSEOMetadata(homePageMetadata);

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
