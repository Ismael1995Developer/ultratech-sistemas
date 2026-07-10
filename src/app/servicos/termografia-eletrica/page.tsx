import { Metadata } from "next";
import Image from "next/image";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import Reveal from "../../../components/Reveal";

export const metadata: Metadata = {
  title: "Termografia Elétrica - Diagnóstico Preventivo com Câmeras Infravermelhas",
  description:
    "Serviços especializados em termografia elétrica para diagnóstico preventivo. Análise com câmeras infravermelhas para identificar pontos de aquecimento e evitar falhas elétricas.",
  keywords: [
    "termografia elétrica",
    "diagnóstico preventivo",
    "câmeras infravermelhas",
    "análise termográfica",
    "inspeção elétrica",
    "prevenção de falhas",
    "manutenção preventiva",
    "relatório termográfico",
    "ART termografia",
    "engenharia elétrica",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Termografia Elétrica - Diagnóstico Preventivo",
    description:
      "Serviços especializados em termografia elétrica para diagnóstico preventivo com câmeras infravermelhas.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/termografia.webp",
        width: 800,
        height: 600,
        alt: "Termografia Elétrica",
      },
    ],
  },
};

export default function TermografiaEletricaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Termografia Elétrica</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Diagnóstico preventivo com câmeras infravermelhas para identificar pontos de aquecimento
            e evitar falhas elétricas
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
              Diagnóstico Preventivo Avançado
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              A termografia elétrica é uma técnica de inspeção não destrutiva que utiliza câmeras
              infravermelhas para detectar pontos de aquecimento anômalos em sistemas elétricos,
              permitindo identificar problemas antes que se tornem falhas críticas.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Câmeras infravermelhas de alta resolução</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Relatórios técnicos com ART</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Classificação de problemas por criticidade</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Recomendações de manutenção preventiva</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/termografia.webp"
              alt="Termografia Elétrica"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </Reveal>

        {/* Serviços Detalhados */}
        <Reveal className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Equipamentos Analisados</h3>
            <p className="text-gray-600 mb-4">
              Realizamos inspeções termográficas em diversos tipos de equipamentos elétricos para
              garantir máxima cobertura e segurança.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Quadros elétricos e painéis de comando</li>
              <li>• Transformadores e motores elétricos</li>
              <li>• Subestações e linhas de transmissão</li>
              <li>• Sistemas fotovoltaicos e inversores</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Processo de Inspeção</h3>
            <p className="text-gray-600 mb-4">
              Seguimos um processo sistemático e rigoroso para garantir a qualidade e precisão das
              análises termográficas.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Planejamento e preparação da inspeção</li>
              <li>• Captura de imagens termográficas detalhadas</li>
              <li>• Análise e classificação dos problemas</li>
              <li>• Relatório técnico com recomendações</li>
            </ul>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="bg-gradient-to-r from-red-500 to-orange-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite sua Inspeção</h3>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para realizar inspeções
            termográficas com equipamentos de última geração.
          </p>
          <CTAButtons
            servicoId="termografia"
            serviceName="Termografia Elétrica"
            className="justify-center"
          />
        </Reveal>
      </div>
    </div>
  );
}
