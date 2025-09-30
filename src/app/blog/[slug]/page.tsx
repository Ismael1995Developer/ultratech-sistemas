import { Metadata } from "next";
import Image from "next/image";
import ArticleStructuredData from "../../../components/ArticleStructuredData";
import { ArticleData } from "../../../lib/structured-data";
import { blogPostsMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Gerar parâmetros estáticos para exportação
export async function generateStaticParams() {
  return [
    { slug: "como-homologar-sistema-fotovoltaico" },
    { slug: "guia-completo-spda-aterramento" },
    { slug: "energia-solar-residencial" },
    { slug: "projetos-eletricos-industriais" },
    { slug: "termografia-eletrica-aplicacoes" },
  ];
}

// Exemplo de dados de artigo - em produção, estes viriam de um CMS
const sampleArticle: ArticleData = {
  headline: "Como Homologar um Sistema Fotovoltaico Passo a Passo",
  description:
    "Aprenda como funciona o processo de homologação de energia solar junto à concessionária. Guia completo com dicas práticas e requisitos técnicos.",
  image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
  author: "Eng. Harrison da Silveira Vianna",
  datePublished: "2025-01-15",
  dateModified: "2025-01-15",
  url: "https://ultratechsistemas.com.br/blog/como-homologar-sistema-fotovoltaico",
};

// Usar metadados otimizados para artigo de blog
export const metadata: Metadata = generatePageMetadata(blogPostsMetadata.homologacaoSistema);

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{sampleArticle.headline}</h1>
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <span>Por {sampleArticle.author}</span>
              <span className="mx-2">•</span>
              <time dateTime={sampleArticle.datePublished}>
                {new Date(sampleArticle.datePublished).toLocaleDateString("pt-BR")}
              </time>
            </div>
            <Image
              src={sampleArticle.image}
              alt={sampleArticle.headline}
              width={800}
              height={400}
              className="w-full h-64 object-cover rounded-lg"
            />
          </header>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 mb-6">{sampleArticle.description}</p>

            <h2>Introdução</h2>
            <p>
              A homologação de sistemas fotovoltaicos é um processo essencial para garantir que sua
              instalação esteja em conformidade com as normas técnicas e regulamentações das
              concessionárias de energia. Neste guia completo, você aprenderá todos os passos
              necessários para homologar seu sistema solar com sucesso.
            </p>

            <h2>Requisitos Técnicos</h2>
            <p>
              Antes de iniciar o processo de homologação, é fundamental que seu sistema atenda a
              todos os requisitos técnicos estabelecidos pela ANEEL e pela concessionária local.
              Isso inclui:
            </p>

            <ul>
              <li>Projeto elétrico aprovado por engenheiro habilitado</li>
              <li>ART (Anotação de Responsabilidade Técnica) válida</li>
              <li>Equipamentos certificados pelo INMETRO</li>
              <li>Instalação conforme NBR 16690</li>
            </ul>

            <h2>Documentação Necessária</h2>
            <p>
              Prepare toda a documentação necessária antes de submeter sua solicitação. A falta de
              qualquer documento pode resultar na rejeição da homologação.
            </p>

            <h2>Processo de Homologação</h2>
            <p>
              O processo de homologação geralmente leva entre 30 a 45 dias úteis, dependendo da
              concessionária. Siga estes passos para garantir uma aprovação rápida e sem problemas.
            </p>

            <h2>Conclusão</h2>
            <p>
              Com este guia, você está preparado para homologar seu sistema fotovoltaico com
              sucesso. Lembre-se de que a Ultratech Sistemas oferece consultoria especializada para
              todo o processo de homologação.
            </p>
          </div>
        </article>
      </div>

      {/* Dados Estruturados para o Artigo */}
      <ArticleStructuredData article={sampleArticle} />
    </div>
  );
}
