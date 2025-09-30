import { Metadata } from "next";
import StructuredDataScripts from "../../../components/StructuredDataScripts";
import { ServiceData } from "../../../lib/structured-data";
import { termografiaMetadata, generatePageMetadata } from "../../../lib/seo-metadata";

// Dados do serviço de termografia elétrica
const termografiaService: ServiceData = {
  serviceType: "Laudos de Termografia Elétrica",
  provider: "Ultratech Sistemas",
  areaServed: "Rio Grande do Sul e Santa Catarina",
  description:
    "Análise termográfica para prevenção de falhas em sistemas elétricos. Relatório técnico com ART e orientações de manutenção preventiva.",
  url: "https://ultratechsistemas.com.br/servicos/termografia-eletrica",
};

// Metadados otimizados para termografia elétrica
export const metadata: Metadata = generatePageMetadata(termografiaMetadata);

export default function TermografiaEletricaPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Laudos de Termografia Elétrica
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              Análise termográfica para prevenção de falhas em sistemas elétricos. Relatório técnico
              com ART e orientações de manutenção preventiva.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>O que é Termografia Elétrica?</h2>
            <p>
              A termografia elétrica é uma técnica de inspeção não destrutiva que utiliza câmeras
              infravermelhas para detectar pontos de aquecimento anômalos em sistemas elétricos.
              Esta tecnologia permite identificar problemas antes que se tornem falhas críticas,
              evitando paradas de produção e acidentes.
            </p>

            <h2>Nossa Especialização</h2>
            <p>
              A Ultratech Sistemas possui engenheiros especializados em termografia elétrica com
              equipamentos de última geração. Realizamos inspeções detalhadas e elaboramos
              relatórios técnicos completos com responsabilidade técnica garantida.
            </p>

            <h2>Equipamentos Analisados</h2>
            <ul>
              <li>
                <strong>Quadros Elétricos:</strong> Disjuntores, contatores, relés
              </li>
              <li>
                <strong>Transformadores:</strong> Análise de conexões e isolamento
              </li>
              <li>
                <strong>Motores Elétricos:</strong> Verificação de rolamentos e conexões
              </li>
              <li>
                <strong>Painéis de Comando:</strong> Contatores, fusíveis, bornes
              </li>
              <li>
                <strong>Subestações:</strong> Chaves seccionadoras, disjuntores
              </li>
              <li>
                <strong>Linhas de Transmissão:</strong> Conexões e isoladores
              </li>
              <li>
                <strong>Sistemas Fotovoltaicos:</strong> Inversores, string boxes
              </li>
            </ul>

            <h2>Processo de Inspeção</h2>
            <p>Nossa inspeção termográfica segue um processo sistemático e rigoroso:</p>
            <ol>
              <li>
                <strong>Planejamento:</strong> Definição de áreas e equipamentos a inspecionar
              </li>
              <li>
                <strong>Preparação:</strong> Configuração dos equipamentos e condições ambientais
              </li>
              <li>
                <strong>Inspeção:</strong> Captura de imagens termográficas detalhadas
              </li>
              <li>
                <strong>Análise:</strong> Interpretação das imagens e identificação de anomalias
              </li>
              <li>
                <strong>Classificação:</strong> Categorização dos problemas encontrados
              </li>
              <li>
                <strong>Relatório:</strong> Documento técnico com recomendações
              </li>
              <li>
                <strong>ART:</strong> Emissão da Anotação de Responsabilidade Técnica
              </li>
            </ol>

            <h2>Classificação de Problemas</h2>
            <p>Utilizamos a classificação padrão para problemas termográficos:</p>
            <ul>
              <li>
                <strong>Crítico:</strong> Requer ação imediata (risco de incêndio)
              </li>
              <li>
                <strong>Importante:</strong> Requer ação em curto prazo (1-3 meses)
              </li>
              <li>
                <strong>Moderado:</strong> Requer ação em médio prazo (3-6 meses)
              </li>
              <li>
                <strong>Baixo:</strong> Requer monitoramento (6-12 meses)
              </li>
            </ul>

            <h2>Equipamentos Utilizados</h2>
            <p>
              Utilizamos equipamentos de última geração para garantir precisão nas medições
              termográficas:
            </p>
            <ul>
              <li>Câmera termográfica FLIR de alta resolução</li>
              <li>Software de análise termográfica profissional</li>
              <li>Termômetro de contato para calibração</li>
              <li>Medidor de umidade relativa do ar</li>
              <li>Termômetro de temperatura ambiente</li>
              <li>Equipamentos de segurança para trabalho em altura</li>
            </ul>

            <h2>Benefícios da Termografia</h2>
            <ul>
              <li>✅ Detecção precoce de problemas</li>
              <li>✅ Prevenção de falhas críticas</li>
              <li>✅ Redução de custos de manutenção</li>
              <li>✅ Aumento da confiabilidade do sistema</li>
              <li>✅ Prevenção de acidentes e incêndios</li>
              <li>✅ Otimização do cronograma de manutenção</li>
            </ul>

            <h2>Frequência Recomendada</h2>
            <p>
              A frequência das inspeções termográficas varia conforme o tipo de instalação e
              criticidade:
            </p>
            <ul>
              <li>
                <strong>Instalações Críticas:</strong> A cada 3 meses
              </li>
              <li>
                <strong>Instalações Industriais:</strong> A cada 6 meses
              </li>
              <li>
                <strong>Instalações Comerciais:</strong> A cada 12 meses
              </li>
              <li>
                <strong>Instalações Residenciais:</strong> A cada 24 meses
              </li>
            </ul>

            <h2>Relatório Técnico</h2>
            <p>Nossos relatórios incluem:</p>
            <ul>
              <li>Imagens termográficas com análise detalhada</li>
              <li>Classificação dos problemas encontrados</li>
              <li>Recomendações de correção</li>
              <li>Cronograma de manutenção sugerido</li>
              <li>ART assinada por engenheiro habilitado</li>
              <li>Certificado de calibração dos equipamentos</li>
            </ul>

            <h2>Área de Atendimento</h2>
            <p>
              Atendemos em todo o Rio Grande do Sul e Santa Catarina, com deslocamento para
              inspeções presenciais. Também oferecemos consultoria remota para análise de imagens
              termográficas.
            </p>

            <h2>Entre em Contato</h2>
            <p>
              Para solicitar um orçamento ou esclarecer dúvidas sobre nossos serviços de termografia
              elétrica, entre em contato conosco através do formulário abaixo ou pelo telefone (54)
              99214-3922.
            </p>
          </div>
        </div>
      </div>

      {/* Dados Estruturados para o Serviço */}
      <StructuredDataScripts includeServices={true} customServices={[termografiaService]} />
    </div>
  );
}
