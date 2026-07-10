import { Metadata } from "next";
import Image from "next/image";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import Reveal from "../../../components/Reveal";
import TiltCard from "../../../components/TiltCard";

export const metadata: Metadata = {
  title: "Aterramento e DPS - Sistemas de Proteção contra Surtos Elétricos",
  description:
    "Serviços especializados em aterramento elétrico e DPS (Dispositivos de Proteção contra Surtos). Projetos, instalação e manutenção de sistemas de proteção para máxima segurança elétrica.",
  keywords: [
    "aterramento elétrico",
    "DPS",
    "dispositivos de proteção contra surtos",
    "proteção contra surtos elétricos",
    "sistema de aterramento",
    "proteção elétrica",
    "segurança elétrica",
    "projeto de aterramento",
    "instalação DPS",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Aterramento e DPS - Proteção contra Surtos Elétricos",
    description:
      "Serviços especializados em aterramento elétrico e DPS para proteção contra surtos elétricos.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/aterramento.webp",
        width: 800,
        height: 600,
        alt: "Aterramento e DPS",
      },
    ],
  },
};

export default function AterramentoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Aterramento e DPS</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Sistemas de proteção contra surtos elétricos para máxima segurança das suas instalações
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
              Proteção Completa contra Surtos
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              O aterramento elétrico e os DPS (Dispositivos de Proteção contra Surtos) são
              fundamentais para proteger equipamentos e pessoas contra descargas atmosféricas e
              surtos de tensão.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Projetos de aterramento conforme NBR 5410</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Instalação e manutenção de DPS</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Medição de resistência de aterramento</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Laudos técnicos e ART</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/aterramento.webp"
              alt="Aterramento e DPS"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </Reveal>

        {/* Serviços Detalhados */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Reveal>
            <TiltCard className="h-full">
              <div className="h-full bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Sistemas de Aterramento</h3>
                <p className="text-gray-600 mb-4">
                  Desenvolvemos projetos de aterramento personalizados para diferentes tipos de
                  instalações, garantindo a segurança e conformidade com as normas técnicas.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Aterramento de subestações e transformadores</li>
                  <li>• Aterramento de quadros elétricos</li>
                  <li>• Aterramento de sistemas fotovoltaicos</li>
                  <li>• Aterramento de equipamentos sensíveis</li>
                </ul>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={100}>
            <TiltCard className="h-full">
              <div className="h-full bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Dispositivos DPS</h3>
                <p className="text-gray-600 mb-4">
                  Instalamos e mantemos DPS de diferentes classes para proteção contra surtos de
                  tensão em todos os níveis da instalação elétrica.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• DPS Classe I (entrada de energia)</li>
                  <li>• DPS Classe II (distribuição)</li>
                  <li>• DPS Classe III (pontos de utilização)</li>
                  <li>• Coordenação de proteções</li>
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite seu Projeto</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para desenvolver projetos de
            aterramento e DPS personalizados para suas necessidades.
          </p>
          <CTAButtons
            servicoId="projeto_aterramento"
            serviceName="Aterramento e DPS"
            className="justify-center"
          />
        </Reveal>
      </div>
    </div>
  );
}
