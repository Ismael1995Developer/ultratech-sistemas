import { Metadata } from "next";
import { coursesData } from "../../lib/structured-data";
import BreadcrumbWithSchema from "../../components/BreadcrumbWithSchema";
import CourseCard from "../../components/CourseCard";
import ClientPageWrapper from "../../components/ClientPageWrapper";
import Reveal from "../../components/Reveal";
import TiltCard from "../../components/TiltCard";

// Configuração ISR - revalida a cada 12 horas
export const revalidate = 43200; // 12 horas em segundos

export const metadata: Metadata = {
  title: "Cursos de Energia Solar e Engenharia Elétrica",
  description:
    "Cursos especializados em energia solar e engenharia elétrica. Aprenda com os melhores profissionais do setor e transforme sua carreira.",
  keywords: [
    "cursos energia solar",
    "cursos engenharia elétrica",
    "treinamento energia solar",
    "capacitação profissional",
    "certificação energia solar",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Cursos de Energia Solar e Engenharia Elétrica",
    description: "Cursos especializados em energia solar e engenharia elétrica.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/solEnergia.webp",
        width: 800,
        height: 600,
        alt: "Cursos de Energia Solar",
      },
    ],
  },
};

export default function CursosPage() {
  return (
    <ClientPageWrapper>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 py-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Nossos Cursos</h1>
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
              Cursos especializados em energia solar e engenharia elétrica para profissionais que
              querem se destacar no mercado
            </p>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <BreadcrumbWithSchema />

          {/* Estatísticas */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-2">{coursesData.length}+</div>
              <div className="text-gray-600">Cursos Disponíveis</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-2">500+</div>
              <div className="text-gray-600">Alunos Formados</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-2">4.8</div>
              <div className="text-gray-600">Avaliação Média</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-2">100%</div>
              <div className="text-gray-600">Certificação</div>
            </div>
          </div>

          {/* Lista de Cursos */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursesData.map((course, index) => (
              <Reveal key={index} delay={index * 100}>
                <TiltCard className="h-full">
                  <CourseCard course={course} />
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* CTA */}
          <Reveal className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-8 text-white text-center mt-16">
            <h3 className="text-2xl font-bold mb-4">Não encontrou o que procura?</h3>
            <p className="text-yellow-100 mb-6 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos criar um curso personalizado para
              suas necessidades.
            </p>
            <a
              href="https://wa.me/5554991492210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-yellow-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Falar com Especialista
            </a>
          </Reveal>
        </div>
      </div>
    </ClientPageWrapper>
  );
}
