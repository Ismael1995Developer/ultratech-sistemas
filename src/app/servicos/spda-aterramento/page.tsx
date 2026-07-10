import { Metadata } from "next";
import Image from "next/image";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import Reveal from "../../../components/Reveal";

export const metadata: Metadata = {
  title: "SPDA e Aterramento - Sistema de Proteção contra Descargas Atmosféricas",
  description:
    "Serviços especializados em SPDA e aterramento elétrico conforme NBR 5419. Laudos técnicos, inspeções e projetos completos para máxima proteção contra raios e descargas atmosféricas.",
  keywords: [
    "SPDA",
    "sistema proteção descargas atmosféricas",
    "aterramento elétrico",
    "NBR 5419",
    "laudo SPDA",
    "inspeção SPDA",
    "projeto SPDA",
    "para-raios",
    "proteção contra raios",
    "engenharia elétrica",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "SPDA e Aterramento - Proteção contra Descargas Atmosféricas",
    description:
      "Serviços especializados em SPDA e aterramento elétrico conforme NBR 5419. Laudos técnicos, inspeções e projetos completos.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/spda.webp",
        width: 800,
        height: 600,
        alt: "SPDA - Sistema de Proteção contra Descargas Atmosféricas",
      },
    ],
  },
};

export default function SPDAAterramentoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            SPDA e Aterramento Elétrico
          </h1>
          <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
            Sistema de Proteção contra Descargas Atmosféricas conforme NBR 5419
          </p>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <BreadcrumbWithSchema />
        <Reveal className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Proteção Total contra Descargas Atmosféricas
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Nossos serviços de SPDA e aterramento garantem máxima proteção contra raios e
              descargas atmosféricas, conforme as normas técnicas vigentes (NBR 5419).
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Laudos técnicos conforme NBR 5419</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Inspeções e medições de resistência</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Projetos executivos completos</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">ART e documentação técnica</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/spda.webp"
              alt="SPDA - Sistema de Proteção contra Descargas Atmosféricas"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </Reveal>

        {/* Serviços Detalhados */}
        <Reveal className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Laudos de SPDA</h3>
            <p className="text-gray-600 mb-4">
              Emissão de laudos técnicos detalhados conforme NBR 5419, incluindo medições de
              resistência de aterramento e análise de conformidade.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Medição de resistência de aterramento</li>
              <li>• Análise de conformidade com NBR 5419</li>
              <li>• Relatório fotográfico detalhado</li>
              <li>• ART assinada por engenheiro eletricista</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Projetos de Aterramento</h3>
            <p className="text-gray-600 mb-4">
              Projetos executivos de sistemas de aterramento para instalações elétricas e SPDA,
              garantindo segurança e conformidade.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Dimensionamento de condutores de aterramento</li>
              <li>• Especificação de materiais</li>
              <li>• Memorial de cálculo</li>
              <li>• Planta de instalação</li>
            </ul>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite seu Orçamento</h3>
          <p className="text-yellow-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para atender suas necessidades em
            SPDA e aterramento com agilidade e qualidade.
          </p>
          <CTAButtons
            servicoId="projeto_spda"
            serviceName="SPDA e Aterramento"
            className="justify-center"
          />
        </Reveal>
      </div>
    </div>
  );
}
