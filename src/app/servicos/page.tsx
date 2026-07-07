import { Metadata } from "next";
import BreadcrumbWithSchema from "../../components/BreadcrumbWithSchema";
import ElectricalServices from "../../components/ElectricalServices";
import ClientPageWrapper from "../../components/ClientPageWrapper";

// Configuração ISR - revalida a cada 6 horas
export const revalidate = 21600; // 6 horas em segundos

export const metadata: Metadata = {
  title: "Serviços de Engenharia Elétrica e Energia Solar",
  description:
    "Serviços especializados em engenharia elétrica e energia solar. SPDA, aterramento, termografia, projetos fotovoltaicos e laudos técnicos com ART.",
  keywords: [
    "serviços engenharia elétrica",
    "SPDA aterramento",
    "termografia elétrica",
    "projetos fotovoltaicos",
    "laudos técnicos",
    "energia solar",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Serviços de Engenharia Elétrica e Energia Solar",
    description: "Serviços especializados em engenharia elétrica e energia solar.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/spda.webp",
        width: 800,
        height: 600,
        alt: "Serviços de Engenharia Elétrica",
      },
    ],
  },
};

export default function ServicosPage() {
  return (
    <ClientPageWrapper>
      <div className="min-h-screen bg-gray-50">
        {/* Conteúdo Principal */}
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <BreadcrumbWithSchema />
        </div>

        {/* Seção de Serviços Elétricos */}
        <ElectricalServices />

        {/* CTA Final */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 py-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Precisa de um Orçamento?</h2>
            <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
              Nossa equipe de engenheiros está pronta para atender suas necessidades com soluções
              personalizadas e eficientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5554991492210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-yellow-600 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Solicitar Orçamento
              </a>
              <a
                href="tel:+5554991492210"
                className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-yellow-600 transition-colors duration-200"
              >
                Ligar Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </ClientPageWrapper>
  );
}
