import { Metadata } from "next";
import Image from "next/image";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { CourseData } from "../../../lib/structured-data";
import { cursoEnergiaSolarMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Gerar parâmetros estáticos para exportação
export async function generateStaticParams() {
  return [
    { slug: "energia-solar-fotovoltaica" },
    { slug: "engenharia-eletrica-industrial" },
    { slug: "spda-aterramento" },
    { slug: "termografia-eletrica" },
    { slug: "projetos-fotovoltaicos" },
  ];
}

// Exemplo de dados de curso específico
const solarCourse: CourseData = {
  name: "Curso de Energia Solar Fotovoltaica",
  description:
    "Curso completo de energia solar com prática em campo, certificado e suporte pós-curso. Aprenda desde o dimensionamento até a homologação de sistemas fotovoltaicos com engenheiros especialistas.",
  image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
  price: "1497.00",
  priceCurrency: "BRL",
  availability: "https://schema.org/InStock",
  url: "https://ultratechsistemas.com.br/cursos/energia-solar-fotovoltaica",
  ratingValue: "4.9",
  reviewCount: "112",
};

// Usar metadados otimizados para curso de energia solar
export const metadata: Metadata = generatePageMetadata(cursoEnergiaSolarMetadata);

export default function CoursePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">
                {solarCourse.ratingValue} ({solarCourse.reviewCount} avaliações)
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{solarCourse.name}</h1>
            <p className="text-xl text-gray-700 mb-6">{solarCourse.description}</p>
            <div className="flex items-center justify-between bg-gray-50 p-6 rounded-lg">
              <div>
                <span className="text-3xl font-bold text-orange-600">R$ {solarCourse.price}</span>
                <span className="text-gray-600 ml-2">à vista</span>
              </div>
              <div className="text-right">
                <div className="text-green-600 font-semibold">Em estoque</div>
                <div className="text-sm text-gray-600">Próxima turma: 15/02/2025</div>
              </div>
            </div>
          </header>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <Image
                src={solarCourse.image}
                alt={solarCourse.name}
                width={600}
                height={400}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">O que você vai aprender</h2>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Dimensionamento de sistemas fotovoltaicos
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Projetos elétricos para energia solar
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Homologação junto às concessionárias
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Instalação e manutenção
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Normas técnicas e regulamentações
                </li>
              </ul>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>Conteúdo Programático</h2>
            <p>
              O curso é dividido em módulos teóricos e práticos, com carga horária total de 40
              horas. Inclui prática em campo com instalação real de sistema fotovoltaico.
            </p>

            <h3>Módulo 1: Fundamentos da Energia Solar</h3>
            <ul>
              <li>Radiação solar e irradiância</li>
              <li>Componentes do sistema fotovoltaico</li>
              <li>Tipos de módulos e inversores</li>
              <li>Estruturas de fixação</li>
            </ul>

            <h3>Módulo 2: Dimensionamento e Projetos</h3>
            <ul>
              <li>Cálculo de consumo energético</li>
              <li>Dimensionamento de strings</li>
              <li>Projeto elétrico conforme NBR 16690</li>
              <li>Softwares de dimensionamento</li>
            </ul>

            <h3>Módulo 3: Instalação e Homologação</h3>
            <ul>
              <li>Processo de homologação ANEEL</li>
              <li>Documentação necessária</li>
              <li>Instalação prática em campo</li>
              <li>Testes e comissionamento</li>
            </ul>

            <h2>Certificação</h2>
            <p>
              Ao concluir o curso, você receberá um certificado válido e reconhecido pelo mercado,
              com carga horária de 40 horas. O certificado é emitido pela Ultratech Sistemas e
              aceito por concessionárias e órgãos reguladores.
            </p>

            <h2>Suporte Pós-Curso</h2>
            <p>
              Oferecemos 6 meses de suporte gratuito via WhatsApp e email, além de acesso ao grupo
              exclusivo de alunos no Telegram para troca de experiências e esclarecimento de
              dúvidas.
            </p>

            <h2>Instrutores</h2>
            <p>
              O curso é ministrado por engenheiros eletricistas com mais de 10 anos de experiência
              em energia solar e centenas de projetos homologados.
            </p>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Curso */}
      <StructuredDataScripts includeCourses={true} customCourses={[solarCourse]} />
    </div>
  );
}
