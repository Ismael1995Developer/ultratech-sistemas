import { Metadata } from "next";
import Image from "next/image";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import ContactForm from "../../../components/ContactForm";

export const metadata: Metadata = {
  title: "Laudos de Engenharia Elétrica - Documentação Técnica Especializada",
  description:
    "Laudos técnicos de engenharia elétrica para comprovação de segurança e conformidade. Relatórios especializados para licitações, seguradoras e órgãos fiscalizadores.",
  keywords: [
    "laudos de engenharia elétrica",
    "documentação técnica elétrica",
    "relatórios de engenharia",
    "ART engenharia elétrica",
    "laudos para licitações",
    "documentação para seguradoras",
    "relatórios técnicos",
    "engenharia elétrica",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Laudos de Engenharia Elétrica - Documentação Técnica",
    description:
      "Laudos técnicos de engenharia elétrica para comprovação de segurança e conformidade.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/laudos.webp",
        width: 800,
        height: 600,
        alt: "Laudos de Engenharia Elétrica",
      },
    ],
  },
};

export default function LaudosEngenhariaEletricaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Laudos de Engenharia Elétrica
          </h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            Documentação técnica especializada para comprovação de segurança e conformidade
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
              Documentação Técnica Especializada
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Nossos laudos de engenharia elétrica são elaborados por profissionais habilitados e
              atendem às exigências de licitações, seguradoras e órgãos fiscalizadores.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">ART assinada por engenheiro habilitado</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Conformidade com normas técnicas</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Documentação para licitações</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Relatórios para seguradoras</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/laudos.webp"
              alt="Laudos de Engenharia Elétrica"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* Serviços Detalhados */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Tipos de Laudos</h3>
            <p className="text-gray-600 mb-4">
              Elaboramos diversos tipos de laudos técnicos de engenharia elétrica para atender
              diferentes necessidades e exigências regulamentárias.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Laudos de instalações elétricas</li>
              <li>• Laudos de SPDA e aterramento</li>
              <li>• Laudos de termografia elétrica</li>
              <li>• Laudos de eficiência energética</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Aplicações</h3>
            <p className="text-gray-600 mb-4">
              Nossos laudos atendem às exigências de diferentes segmentos e órgãos reguladores,
              garantindo a conformidade e segurança das instalações.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Licitações públicas e privadas</li>
              <li>• Seguradoras e apólices</li>
              <li>• Órgãos fiscalizadores</li>
              <li>• Certificações e auditorias</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite seu Laudo</h3>
          <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para elaborar laudos técnicos de
            engenharia elétrica com agilidade e qualidade.
          </p>
          <CTAButtons
            whatsappMessage="Olá! Preciso solicitar um orçamento para laudo de engenharia elétrica."
            serviceName="Laudos de Engenharia Elétrica"
            className="justify-center"
          />
        </div>

        {/* Formulário de Contato */}
        <div id="formulario-contato">
          <ContactForm serviceName="Laudos de Engenharia Elétrica" className="max-w-4xl mx-auto" />
        </div>
      </div>
    </div>
  );
}
