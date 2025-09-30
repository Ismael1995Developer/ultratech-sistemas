import { Metadata } from "next";
import Image from "next/image";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { CourseData } from "../../../lib/structured-data";
import { cursoSpdaMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Dados do curso de SPDA
const cursoSpda: CourseData = {
  name: "Curso de SPDA e Aterramento com Prática em Campo",
  description:
    "Treinamento em SPDA e aterramento conforme normas técnicas, com conteúdo teórico e prático. Instrutores especialistas e certificado incluso.",
  image: "https://ultratechsistemas.com.br/images/aterramento.webp",
  price: "997.00",
  priceCurrency: "BRL",
  availability: "https://schema.org/InStock",
  url: "https://ultratechsistemas.com.br/cursos/spda-aterramento",
  ratingValue: "4.7",
  reviewCount: "67",
};

// Metadados otimizados para curso de SPDA
export const metadata: Metadata = generatePageMetadata(cursoSpdaMetadata);

export default function CursoSpdaPage() {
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
                {cursoSpda.ratingValue} ({cursoSpda.reviewCount} avaliações)
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{cursoSpda.name}</h1>
            <p className="text-xl text-gray-700 mb-6">{cursoSpda.description}</p>
            <div className="flex items-center justify-between bg-gray-50 p-6 rounded-lg">
              <div>
                <span className="text-3xl font-bold text-orange-600">R$ {cursoSpda.price}</span>
                <span className="text-gray-600 ml-2">à vista</span>
              </div>
              <div className="text-right">
                <div className="text-green-600 font-semibold">Em estoque</div>
                <div className="text-sm text-gray-600">Próxima turma: 22/02/2025</div>
              </div>
            </div>
          </header>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <Image
                src={cursoSpda.image}
                alt={cursoSpda.name}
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
                  Fundamentos de SPDA e aterramento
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
                  Normas técnicas NBR 5419 e NBR 16690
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
                  Projetos de SPDA e aterramento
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
                  Instalação e manutenção prática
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
                  Laudos e inspeções técnicas
                </li>
              </ul>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>Conteúdo Programático</h2>
            <p>
              O curso é dividido em módulos teóricos e práticos, com carga horária total de 32
              horas. Inclui prática em campo com instalação real de sistema de SPDA e aterramento.
            </p>

            <h3>Módulo 1: Fundamentos de SPDA</h3>
            <ul>
              <li>Conceitos básicos de descargas atmosféricas</li>
              <li>Tipos de sistemas de proteção</li>
              <li>Componentes do SPDA</li>
              <li>Norma NBR 5419 - Proteção contra descargas atmosféricas</li>
            </ul>

            <h3>Módulo 2: Aterramento Elétrico</h3>
            <ul>
              <li>Fundamentos do aterramento</li>
              <li>Tipos de aterramento</li>
              <li>Medição de resistência de aterramento</li>
              <li>Norma NBR 16690 - Instalações elétricas</li>
            </ul>

            <h3>Módulo 3: Projetos e Cálculos</h3>
            <ul>
              <li>Dimensionamento de SPDA</li>
              <li>Cálculos de aterramento</li>
              <li>Projetos elétricos</li>
              <li>Softwares de dimensionamento</li>
            </ul>

            <h3>Módulo 4: Instalação e Manutenção</h3>
            <ul>
              <li>Instalação prática de SPDA</li>
              <li>Instalação de sistema de aterramento</li>
              <li>Testes e medições</li>
              <li>Manutenção preventiva</li>
            </ul>

            <h3>Módulo 5: Laudos e Inspeções</h3>
            <ul>
              <li>Elaboração de laudos técnicos</li>
              <li>Inspeções de SPDA</li>
              <li>Inspeções de aterramento</li>
              <li>Emissão de ART</li>
            </ul>

            <h2>Prática em Campo</h2>
            <p>
              O curso inclui 8 horas de prática em campo, onde os alunos participam da instalação
              real de um sistema de SPDA e aterramento, incluindo:
            </p>
            <ul>
              <li>Instalação de captores</li>
              <li>Instalação de condutores de descida</li>
              <li>Instalação de sistema de aterramento</li>
              <li>Medição de resistência de aterramento</li>
              <li>Testes de continuidade</li>
            </ul>

            <h2>Material Incluso</h2>
            <ul>
              <li>Livro digital com conteúdo completo</li>
              <li>Planilhas de cálculo</li>
              <li>Softwares de dimensionamento</li>
              <li>Normas técnicas atualizadas</li>
              <li>Certificado de conclusão</li>
            </ul>

            <h2>Certificação</h2>
            <p>
              Ao concluir o curso, você receberá um certificado válido e reconhecido pelo mercado,
              com carga horária de 32 horas. O certificado é emitido pela Ultratech Sistemas e
              aceito por órgãos reguladores e empresas.
            </p>

            <h2>Instrutores</h2>
            <p>
              O curso é ministrado por engenheiros eletricistas com mais de 15 anos de experiência
              em SPDA e aterramento, com centenas de projetos executados e laudos emitidos.
            </p>

            <h2>Suporte Pós-Curso</h2>
            <p>
              Oferecemos 6 meses de suporte gratuito via WhatsApp e email, além de acesso ao grupo
              exclusivo de alunos no Telegram para troca de experiências e esclarecimento de
              dúvidas.
            </p>

            <h2>Próximas Turmas</h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Datas Disponíveis</h3>
              <ul className="space-y-2">
                <li>• 22/02/2025 - 23/02/2025 (Sábado e Domingo)</li>
                <li>• 15/03/2025 - 16/03/2025 (Sábado e Domingo)</li>
                <li>• 12/04/2025 - 13/04/2025 (Sábado e Domingo)</li>
              </ul>
              <p className="mt-4 text-sm text-gray-600">
                <strong>Local:</strong> Ultratech Sistemas - Caxias do Sul/RS
                <br />
                <strong>Horário:</strong> 8h às 17h (com intervalo para almoço)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Curso */}
      <StructuredDataScripts includeCourses={true} customCourses={[cursoSpda]} />
    </div>
  );
}
