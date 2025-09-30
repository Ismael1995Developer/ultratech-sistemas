import { Metadata } from "next";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { ServiceData } from "../../../lib/structured-data";
import { projetosFotovoltaicosMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Dados do serviço de projetos fotovoltaicos
const projetosFotovoltaicosService: ServiceData = {
  serviceType: "Projetos Fotovoltaicos com Homologação e ART",
  provider: "Ultratech Sistemas",
  areaServed: "Rio Grande do Sul e Santa Catarina",
  description:
    "Projeto de energia solar completo com dimensionamento, homologação junto à concessionária e emissão de ART. Reduza sua conta de energia com especialistas.",
  url: "https://ultratechsistemas.com.br/servicos/projetos-fotovoltaicos",
};

// Metadados otimizados para projetos fotovoltaicos
export const metadata: Metadata = generatePageMetadata(projetosFotovoltaicosMetadata);

export default function ProjetosFotovoltaicosPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Projetos Fotovoltaicos com Homologação e ART
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              Projeto de energia solar completo com dimensionamento, homologação junto à
              concessionária e emissão de ART. Reduza sua conta de energia com especialistas.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>O que são Projetos Fotovoltaicos?</h2>
            <p>
              Os projetos fotovoltaicos são documentos técnicos que especificam como será instalado
              um sistema de energia solar em sua propriedade. Eles incluem dimensionamento,
              localização dos equipamentos, cálculos elétricos e toda a documentação necessária para
              homologação.
            </p>

            <h2>Nossa Especialização</h2>
            <p>
              A Ultratech Sistemas possui engenheiros especializados em projetos fotovoltaicos com
              vasta experiência em homologação junto às concessionárias. Garantimos aprovação rápida
              e conformidade total com as normas técnicas.
            </p>

            <h2>Serviços Incluídos</h2>
            <ul>
              <li>Dimensionamento completo do sistema</li>
              <li>Projeto elétrico conforme NBR 16690</li>
              <li>Memorial de cálculo detalhado</li>
              <li>Planta baixa com localização dos equipamentos</li>
              <li>Especificação técnica dos componentes</li>
              <li>Emissão de ART (Anotação de Responsabilidade Técnica)</li>
              <li>Homologação junto à concessionária</li>
              <li>Suporte durante todo o processo</li>
            </ul>

            <h2>Normas Aplicáveis</h2>
            <p>Nossos projetos seguem rigorosamente as seguintes normas técnicas:</p>
            <ul>
              <li>NBR 16690 - Instalações elétricas de baixa tensão</li>
              <li>NBR 5410 - Instalações elétricas de baixa tensão</li>
              <li>NBR 16612 - Sistemas fotovoltaicos conectados à rede</li>
              <li>Resolução ANEEL 482/2012 - Geração distribuída</li>
            </ul>

            <h2>Processo de Homologação</h2>
            <p>
              O processo de homologação geralmente leva entre 30 a 45 dias úteis, dependendo da
              concessionária. Nossa equipe acompanha todo o processo e garante que todos os
              requisitos sejam atendidos.
            </p>

            <h2>Benefícios dos Nossos Projetos</h2>
            <ul>
              <li>✅ Aprovação garantida junto à concessionária</li>
              <li>✅ Conformidade total com normas técnicas</li>
              <li>✅ Dimensionamento otimizado para máxima eficiência</li>
              <li>✅ Suporte técnico especializado</li>
              <li>✅ Prazo de entrega cumprido</li>
            </ul>

            <h2>Área de Atendimento</h2>
            <p>
              Atendemos em todo o Rio Grande do Sul e Santa Catarina, com projetos para residências,
              comércios, indústrias e usinas fotovoltaicas de grande porte.
            </p>

            <h2>Entre em Contato</h2>
            <p>
              Para solicitar um orçamento ou esclarecer dúvidas sobre nossos projetos fotovoltaicos,
              entre em contato conosco através do formulário abaixo ou pelo telefone (54)
              99214-3922.
            </p>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Serviço */}
      <StructuredDataScripts
        includeServices={true}
        customServices={[projetosFotovoltaicosService]}
      />
    </div>
  );
}
