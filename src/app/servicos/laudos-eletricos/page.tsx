import { Metadata } from "next";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { ServiceData } from "../../../lib/structured-data";
import { laudosEletricosMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Dados do serviço de laudos elétricos
const laudosEletricosService: ServiceData = {
  serviceType: "Laudos Elétricos e Inspeções Técnicas com ART",
  provider: "Ultratech Sistemas",
  areaServed: "Rio Grande do Sul e Santa Catarina",
  description:
    "Emissão de laudos técnicos e inspeções elétricas conforme normas da ABNT, com responsabilidade técnica garantida. Consulte nossos engenheiros.",
  url: "https://ultratechsistemas.com.br/servicos/laudos-eletricos",
};

// Metadados otimizados para laudos elétricos
export const metadata: Metadata = generatePageMetadata(laudosEletricosMetadata);

export default function LaudosEletricosPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Laudos Elétricos e Inspeções Técnicas com ART
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              Emissão de laudos técnicos e inspeções elétricas conforme normas da ABNT, com
              responsabilidade técnica garantida. Consulte nossos engenheiros.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>O que são Laudos Elétricos?</h2>
            <p>
              Os laudos elétricos são documentos técnicos que atestam a conformidade de instalações
              elétricas com as normas técnicas vigentes. Eles são essenciais para garantir a
              segurança, eficiência e legalidade das instalações elétricas.
            </p>

            <h2>Nossa Especialização</h2>
            <p>
              A Ultratech Sistemas possui engenheiros eletricistas habilitados no CREA com vasta
              experiência em inspeções e elaboração de laudos técnicos. Garantimos conformidade
              total com as normas da ABNT e aprovação junto aos órgãos competentes.
            </p>

            <h2>Tipos de Laudos Oferecidos</h2>
            <ul>
              <li>
                <strong>Laudo de Instalação Elétrica:</strong> Verificação completa da instalação
              </li>
              <li>
                <strong>Laudo de Aterramento:</strong> Análise do sistema de aterramento
              </li>
              <li>
                <strong>Laudo de SPDA:</strong> Sistema de proteção contra descargas atmosféricas
              </li>
              <li>
                <strong>Laudo de Termografia:</strong> Análise térmica de equipamentos
              </li>
              <li>
                <strong>Laudo de Conformidade:</strong> Verificação de normas técnicas
              </li>
              <li>
                <strong>Laudo de Eficiência Energética:</strong> Análise de consumo e otimização
              </li>
            </ul>

            <h2>Processo de Inspeção</h2>
            <p>Nossa inspeção segue um processo rigoroso e sistemático:</p>
            <ol>
              <li>
                <strong>Análise Documental:</strong> Revisão de projetos e documentação
              </li>
              <li>
                <strong>Inspeção Visual:</strong> Verificação visual da instalação
              </li>
              <li>
                <strong>Medições Elétricas:</strong> Testes e medições técnicas
              </li>
              <li>
                <strong>Análise Térmica:</strong> Verificação de pontos de aquecimento
              </li>
              <li>
                <strong>Elaboração do Laudo:</strong> Documento técnico detalhado
              </li>
              <li>
                <strong>Emissão da ART:</strong> Anotação de Responsabilidade Técnica
              </li>
            </ol>

            <h2>Normas Aplicáveis</h2>
            <p>Nossos laudos seguem rigorosamente as seguintes normas técnicas:</p>
            <ul>
              <li>NBR 5410 - Instalações elétricas de baixa tensão</li>
              <li>NBR 16690 - Instalações elétricas de baixa tensão</li>
              <li>NBR 5419 - Proteção contra descargas atmosféricas</li>
              <li>NBR 14039 - Instalações elétricas de média tensão</li>
              <li>NBR 16612 - Sistemas fotovoltaicos conectados à rede</li>
            </ul>

            <h2>Equipamentos Utilizados</h2>
            <p>
              Utilizamos equipamentos de última geração para garantir precisão nas medições e
              análises:
            </p>
            <ul>
              <li>Multímetros digitais de alta precisão</li>
              <li>Megômetros para medição de isolamento</li>
              <li>Analisadores de qualidade de energia</li>
              <li>Câmeras termográficas profissionais</li>
              <li>Medidores de resistência de aterramento</li>
              <li>Osciloscópios para análise de sinais</li>
            </ul>

            <h2>Benefícios dos Nossos Laudos</h2>
            <ul>
              <li>✅ Conformidade total com normas técnicas</li>
              <li>✅ ART assinada por engenheiro habilitado</li>
              <li>✅ Relatório técnico detalhado</li>
              <li>✅ Recomendações de melhorias</li>
              <li>✅ Suporte técnico especializado</li>
              <li>✅ Prazo de entrega cumprido</li>
            </ul>

            <h2>Área de Atendimento</h2>
            <p>
              Atendemos em todo o Rio Grande do Sul e Santa Catarina, com deslocamento para
              inspeções presenciais quando necessário. Também oferecemos consultoria remota para
              casos específicos.
            </p>

            <h2>Entre em Contato</h2>
            <p>
              Para solicitar um orçamento ou esclarecer dúvidas sobre nossos laudos elétricos, entre
              em contato conosco através do formulário abaixo ou pelo telefone (54) 99214-3922.
            </p>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Serviço */}
      <StructuredDataScripts includeServices={true} customServices={[laudosEletricosService]} />
    </div>
  );
}
