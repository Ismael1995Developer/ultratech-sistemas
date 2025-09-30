import { Metadata } from "next";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { ServiceData } from "../../../lib/structured-data";
import { spdaMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Gerar parâmetros estáticos para exportação
export async function generateStaticParams() {
  return [
    { slug: "laudos-eletricos" },
    { slug: "projetos-fotovoltaicos" },
    { slug: "termografia-eletrica" },
    { slug: "engenharia-eletrica-industrial" },
    { slug: "consultoria-tecnica" },
  ];
}

// Exemplo de dados de serviço específico
const spdaService: ServiceData = {
  serviceType: "Laudo e Inspeção de SPDA",
  provider: "Ultratech Sistemas",
  areaServed: "Rio Grande do Sul e Santa Catarina",
  description:
    "Serviço especializado de inspeção e elaboração de Laudo de SPDA conforme NBR 5419, com emissão de ART. Garantimos conformidade total com as normas técnicas e aprovação junto aos órgãos competentes.",
  url: "https://ultratechsistemas.com.br/servicos/laudo-spda",
};

// Usar metadados otimizados para SPDA
export const metadata: Metadata = generatePageMetadata(spdaMetadata);

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{spdaService.serviceType}</h1>
            <p className="text-xl text-gray-700 mb-6">{spdaService.description}</p>
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>O que é SPDA?</h2>
            <p>
              O Sistema de Proteção contra Descargas Atmosféricas (SPDA) é um conjunto de
              dispositivos e condutores destinados a proteger uma estrutura contra os efeitos das
              descargas atmosféricas. É obrigatório para diversos tipos de edificações conforme a
              NBR 5419.
            </p>

            <h2>Nossa Especialização</h2>
            <p>
              A Ultratech Sistemas possui engenheiros especializados em SPDA com vasta experiência
              em inspeções e elaboração de laudos técnicos. Garantimos conformidade total com as
              normas vigentes.
            </p>

            <h2>Serviços Oferecidos</h2>
            <ul>
              <li>Inspeção visual completa do sistema</li>
              <li>Medição de resistência de aterramento</li>
              <li>Verificação de continuidade dos condutores</li>
              <li>Elaboração de laudo técnico detalhado</li>
              <li>Emissão de ART (Anotação de Responsabilidade Técnica)</li>
              <li>Consultoria para adequação do sistema</li>
            </ul>

            <h2>Normas Aplicáveis</h2>
            <p>Nossos serviços seguem rigorosamente as seguintes normas técnicas:</p>
            <ul>
              <li>NBR 5419 - Proteção contra descargas atmosféricas</li>
              <li>NBR 16690 - Instalações elétricas de baixa tensão</li>
              <li>NBR 5410 - Instalações elétricas de baixa tensão</li>
            </ul>

            <h2>Área de Atendimento</h2>
            <p>
              Atendemos em todo o Rio Grande do Sul e Santa Catarina, com deslocamento para
              inspeções presenciais quando necessário.
            </p>

            <h2>Entre em Contato</h2>
            <p>
              Para solicitar um orçamento ou agendar uma inspeção, entre em contato conosco através
              do formulário abaixo ou pelo telefone (54) 99214-3922.
            </p>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Serviço */}
      <StructuredDataScripts includeServices={true} customServices={[spdaService]} />
    </div>
  );
}
