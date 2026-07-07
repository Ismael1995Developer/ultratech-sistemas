import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";

export const metadata: Metadata = {
  title: "Projetos Fotovoltaicos - Energia Solar Fotovoltaica",
  description:
    "Projetos completos de sistemas fotovoltaicos para geração de energia solar. Dimensionamento, instalação e manutenção de sistemas fotovoltaicos residenciais, comerciais e industriais.",
  keywords: [
    "projetos fotovoltaicos",
    "energia solar fotovoltaica",
    "sistemas fotovoltaicos",
    "energia solar residencial",
    "energia solar comercial",
    "energia solar industrial",
    "consultoria fotovoltaico",
    "engenharia fotovoltaico",
    "projeto fotovoltaico",
    "energia solar",
    "energia renovável",
    "sustentabilidade",
    "energia sustentável",
    "energia limpa",
    "dimensionamento fotovoltaico",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Projetos Fotovoltaicos - Energia Solar",
    description: "Projetos completos de sistemas fotovoltaicos para geração de energia solar.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/index-874x534.webp",
        width: 800,
        height: 600,
        alt: "Projetos Fotovoltaicos",
      },
    ],
  },
};

export default function ProjetosFotovoltaicosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Projetos Fotovoltaicos</h1>
          <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
            Projetos completos de sistemas fotovoltaicos para geração de energia solar limpa e
            sustentável
          </p>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <BreadcrumbWithSchema />
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Energia Solar para Todos os Segmentos
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Desenvolvemos projetos fotovoltaicos personalizados para residências, comércios e
              indústrias, garantindo máxima eficiência energética e retorno do investimento.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Projetos residenciais, comerciais e industriais
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Dimensionamento otimizado</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Projeto e homologação junto às concessionárias
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Consultoria técnica</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/index-874x534.webp"
              alt="Projetos Fotovoltaicos"
              width={874}
              height={534}
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* Serviços Detalhados */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Tipos de Projetos</h3>
            <p className="text-gray-600 mb-4">
              Atendemos diferentes segmentos com projetos personalizados para cada necessidade
              específica.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Sistemas residenciais (até 75kW)</li>
              <li>• Sistemas comerciais (75kW a 500kW)</li>
              <li>• Sistemas de bombeamento solar</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Processo de Projeto</h3>
            <p className="text-gray-600 mb-4">
              Seguimos um processo estruturado para garantir a qualidade e eficiência dos projetos
              fotovoltaicos.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Análise de viabilidade técnica</li>
              <li>• Estudo de viabilidade econômica</li>
              <li>• Juntar a documentação necessária</li>
              <li>• Dimensionamento do sistema</li>
              <li>• Projeto executivo detalhado</li>
              <li>• Aprovação junto à concessionária</li>
            </ul>
          </div>
        </div>
        {/* Concessionárias e Cooperativas */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Concessionárias e Cooperativas que Trabalhamos
          </h3>
          <p className="text-gray-600 mb-6">
            Trabalhamos com as principais concessionárias e cooperativas de energia elétrica do
            Brasil:
          </p>

          {/* Concessionárias */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Concessionárias</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Enel</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Eletropaulo</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Light</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cemig</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Eletrosul</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Eletrobras</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Celpe</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">CPFL</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Copel</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">RGE</span>
              </div>
            </div>
          </div>

          {/* Cooperativas do Rio Grande do Sul */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Cooperativas do Rio Grande do Sul
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Certel</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cermissões</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Creluz</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Ceriluz</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coprel</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cerfox</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Creral</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Celetro</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Certaja</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Certhil</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cooperluz</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coopersul</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cervale</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coopernorte</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cosel</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Hidropan</span>
              </div>
            </div>
          </div>

          {/* Cooperativas de Santa Catarina */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Cooperativas de Santa Catarina
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Celesc</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cerbranorte</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cergral</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coopera</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cooperalfa</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coopercocal</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cooperies</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Coopermila</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cersul</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">Cerej</span>
              </div>
            </div>
          </div>
        </div>
        {/* CTA */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite seu Projeto</h3>
          <p className="text-yellow-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para desenvolver projetos
            fotovoltaicos personalizados para suas necessidades.
          </p>
          {/* CTA primário → tabela de preços + solicitação de projeto (microgeração).
              O ?orcamento=1 abre a tabela na home (ClientPageWrapper). */}
          <Link
            href="/?orcamento=1"
            className="inline-flex items-center justify-center gap-2 bg-white text-orange-700 hover:bg-orange-50 font-bold px-8 py-3 rounded-lg shadow-lg transition-colors mb-4"
          >
            Ver preços e solicitar projeto
          </Link>
          <CTAButtons
            whatsappMessage="Olá! Preciso solicitar um orçamento para projeto fotovoltaico."
            serviceName="Projetos Fotovoltaicos"
            className="justify-center"
          />
        </div>
      </div>
    </div>
  );
}
