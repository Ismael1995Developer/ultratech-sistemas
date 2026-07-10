import { Metadata } from "next";
import Script from "next/script";
import { coursesData, generateCourseSchema } from "../../../lib/structured-data";
import BreadcrumbWithSchema from "../../../components/BreadcrumbWithSchema";
import CoursePricing from "../../../components/CoursePricing";
import ClientPageWrapper from "../../../components/ClientPageWrapper";
import Reveal from "../../../components/Reveal";

// Configuração ISR - revalida a cada 6 horas
export const revalidate = 21600; // 6 horas em segundos

export const metadata: Metadata = {
  title: "Treinamento de Vendas de Energia Solar na Prática",
  description:
    "Aprenda as técnicas mais eficazes para vender energia solar com sucesso. Curso prático com estratégias comprovadas para aumentar suas vendas.",
  keywords: [
    "vendas energia solar",
    "curso vendas solar",
    "treinamento vendas",
    "técnicas vendas",
    "energia solar",
    "fotovoltaico",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Treinamento de Vendas de Energia Solar na Prática",
    description: "Aprenda as técnicas mais eficazes para vender energia solar com sucesso.",
    images: [
      {
        url: "https://ultratechsistemas.com.br/images/solEnergia.webp",
        width: 800,
        height: 600,
        alt: "Treinamento de Vendas de Energia Solar",
      },
    ],
  },
};

export default function VendasEnergiaSolarPage() {
  const course = coursesData[0]; // Treinamento de Vendas de Energia Solar

  return (
    <ClientPageWrapper>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 py-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{course.name}</h1>
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto">{course.description}</p>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <BreadcrumbWithSchema />

          <Reveal className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Informações do curso */}
            <div>
              <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Sobre o Curso</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Modalidade:</strong> {course.courseType}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Duração:</strong> {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Nível:</strong> {course.level}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Certificado:</strong> Incluído
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Instrutor:</strong> {course.instructor}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-4">O que você vai aprender:</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Técnicas de prospecção e qualificação de clientes</li>
                  <li>• Estratégias de apresentação de propostas</li>
                  <li>• Como superar objeções comuns</li>
                  <li>• Fechamento de vendas eficaz</li>
                  <li>• Pós-venda e fidelização de clientes</li>
                  <li>• Uso de ferramentas digitais para vendas</li>
                </ul>
              </div>

              {/* Rating */}
              {course.ratingValue && course.reviewCount && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Avaliações dos Alunos</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(parseFloat(course.ratingValue!))
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-3 text-2xl font-bold text-gray-900">
                      {course.ratingValue}
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Baseado em {course.reviewCount} avaliações de alunos
                  </p>
                </div>
              )}
            </div>

            {/* Card de matrícula */}
            <div className="sticky top-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Matricule-se Agora</h3>

                {/* Preços */}
                <CoursePricing
                  price={course.price}
                  installmentCount={course.installmentCount}
                  installmentValue={course.installmentValue}
                  originalPrice={course.originalPrice}
                  discountPrice={course.discountPrice}
                  priceValidUntil={course.priceValidUntil}
                  className="mb-6"
                />

                {/* Botão de matrícula */}
                <a
                  href={course.enrollmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200 text-center block text-lg mb-4"
                >
                  Matricular-se Agora
                </a>

                <p className="text-sm text-gray-600 text-center">
                  Acesso imediato após a confirmação do pagamento
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* JSON-LD Schema */}
        <Script
          id="json-ld-course"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateCourseSchema(course)),
          }}
        />
      </div>
    </ClientPageWrapper>
  );
}
