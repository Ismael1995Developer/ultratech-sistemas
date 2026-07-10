import { Metadata } from "next";
import Image from "next/image";
import CTAButtons from "../../../components/CTAButtons";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import Reveal from "../../../components/Reveal";

export const metadata: Metadata = {
  title: "Projetos Elétricos Industriais - Engenharia Elétrica Especializada",
  description:
    "Projetos elétricos industriais especializados em baixa e média tensão. Dimensionamento de redes elétricas, eficiência energética e segurança operacional para indústrias.",
  keywords: [
    "projetos elétricos industriais",
    "engenharia elétrica industrial",
    "baixa tensão",
    "média tensão",
    "dimensionamento elétrico",
    "eficiência energética",
    "projetos industriais",
    "instalações elétricas",
    "NBR 5410",
    "NBR 14039",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Projetos Elétricos Industriais - Engenharia Especializada",
    description:
      "Projetos elétricos industriais especializados em baixa e média tensão. Dimensionamento e eficiência energética.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/projetos.webp",
        width: 800,
        height: 600,
        alt: "Projetos Elétricos Industriais",
      },
    ],
  },
};

export default function ProjetosEletricosIndustriaisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Projetos Elétricos Industriais
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dimensionamento e adequação de redes elétricas em baixa e média tensão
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
              Eficiência Energética e projetos elétricos industriais
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Desenvolvemos projetos elétricos industriais completos, garantindo eficiência
              energética e conformidade com as normas técnicas vigentes.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Dimensionamento de redes elétricas em baixa e média tensão
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Análise de eficiência energética e conformidade com as normas técnicas vigentes
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Conformidade com NBR 5410 e NBR 14039 e outras normas técnicas vigentes
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Projetos executivos detalhados</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/projetos.webp"
              alt="Projetos Elétricos Industriais"
              width={800}
              height={600}
              className="rounded-xl shadow-lg"
            />
          </div>
        </Reveal>

        {/* Serviços Detalhados */}
        <Reveal className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Baixa Tensão</h3>
            <p className="text-gray-600 mb-4">
              Projetos de instalações elétricas em baixa tensão para indústrias, incluindo
              dimensionamento de condutores, proteções e quadros elétricos.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Dimensionamento de condutores</li>
              <li>• Cálculo de proteções</li>
              <li>• Quadros elétricos industriais</li>
              <li>• Iluminação industrial</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Média Tensão</h3>
            <p className="text-gray-600 mb-4">
              Projetos de sistemas em média tensão, incluindo subestações, transformadores e
              sistemas de proteção avançados.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Subestações industriais</li>
              <li>• Transformadores de potência</li>
              <li>• Sistemas de proteção</li>
              <li>• Coordenação de proteções</li>
            </ul>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-8 text-white text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Solicite seu Projeto</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Nossa equipe de engenheiros especializados está pronta para desenvolver projetos
            elétricos industriais que atendam suas necessidades específicas.
          </p>
          <CTAButtons
            servicoId="projeto_eletrico_industrial"
            serviceName="Projetos Elétricos Industriais"
            className="justify-center"
          />
        </Reveal>
      </div>
    </div>
  );
}
