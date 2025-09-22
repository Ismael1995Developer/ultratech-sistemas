import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  Scale,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso - Ultratech Sistemas",
  description:
    "Termos de uso dos serviços da Ultratech Sistemas para engenharia elétrica e energia solar.",
  robots: "index, follow",
};

export default function TermosUso() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao site
            </Link>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          {/* Título */}
          <div className="text-center mb-8">
            <Scale className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Termos de Uso</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Última atualização: {new Date().toLocaleDateString("pt-BR")}
            </p>
          </div>

          {/* Introdução */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" />
              1. Aceitação dos Termos
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Bem-vindo aos serviços da{" "}
                <strong className="text-gray-900 dark:text-white">Ultratech Sistemas</strong>. Estes
                Termos de Uso (&ldquo;Termos&rdquo;) regem o uso de nossos serviços de engenharia
                elétrica e energia solar.
              </p>
              <p className="text-gray-900 dark:text-white">
                Ao acessar ou utilizar nossos serviços, você concorda em cumprir e estar vinculado a
                estes Termos. Se você não concordar com qualquer parte destes termos, não deve
                utilizar nossos serviços.
              </p>
            </div>
          </section>

          {/* Definições */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              2. Definições
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">Para os fins destes Termos:</p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    &ldquo;Empresa&rdquo; ou &ldquo;Ultratech&rdquo;
                  </strong>{" "}
                  refere-se à Ultratech Sistemas
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    &ldquo;Cliente&rdquo; ou &ldquo;Usuário&rdquo;
                  </strong>{" "}
                  refere-se à pessoa física ou jurídica que utiliza nossos serviços
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">&ldquo;Serviços&rdquo;</strong>{" "}
                  incluem projetos de engenharia, ART, homologação e consultoria técnica
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">&ldquo;Site&rdquo;</strong>{" "}
                  refere-se ao website ultratechsistemas.com.br
                </li>
              </ul>
            </div>
          </section>

          {/* Serviços Oferecidos */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-blue-600" />
              3. Serviços Oferecidos
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">3.1 Serviços de Engenharia</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Projetos Fotovoltaicos:</strong>{" "}
                  Dimensionamento, projeto executivo e análise de viabilidade
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Engenharia Elétrica:</strong>{" "}
                  Projetos industriais, prediais e laudos técnicos
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    ART (Anotação de Responsabilidade Técnica):
                  </strong>{" "}
                  Emissão em até 24 horas
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Homologação:</strong> Processo
                  junto às concessionárias de energia
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">3.2 Consultoria Técnica</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Suporte Especializado:</strong>{" "}
                  Para instaladores e integradores
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Eficiência Energética:</strong>{" "}
                  Auditorias e otimização de sistemas
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Treinamentos:</strong>{" "}
                  Capacitação técnica para profissionais
                </li>
              </ul>
            </div>
          </section>

          {/* Obrigações do Cliente */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              4. Obrigações do Cliente
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">O Cliente compromete-se a:</p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Fornecer Informações Verdadeiras:
                  </strong>{" "}
                  Dados precisos e atualizados
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Documentação Completa:</strong>{" "}
                  Fornecer todos os documentos técnicos necessários
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Pagamento Pontual:</strong>{" "}
                  Quitar valores acordados nos prazos estabelecidos
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Colaboração:</strong> Participar
                  ativamente do desenvolvimento do projeto
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Uso Adequado:</strong> Utilizar
                  os projetos conforme especificações técnicas
                </li>
              </ul>
            </div>
          </section>

          {/* Responsabilidades da Empresa */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              5. Responsabilidades da Ultratech Sistemas
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">Comprometemo-nos a:</p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Qualidade Técnica:</strong>{" "}
                  Projetos em conformidade com normas ABNT e ANEEL
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Prazos Acordados:</strong>{" "}
                  Entregas dentro dos cronogramas estabelecidos
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Suporte Técnico:</strong>{" "}
                  Acompanhamento durante execução dos projetos
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Confidencialidade:</strong>{" "}
                  Proteção das informações dos clientes
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Atualizações:</strong> Manter
                  projetos atualizados conforme mudanças regulatórias
                </li>
              </ul>
            </div>
          </section>

          {/* Limitações de Responsabilidade */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
              6. Limitações de Responsabilidade
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">6.1 Responsabilidade Técnica</h3>
              <p className="text-gray-900 dark:text-white">
                Nossa responsabilidade limita-se aos serviços contratados e está sujeita às
                seguintes condições:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Execução Conforme Projeto:
                  </strong>{" "}
                  Responsabilidade apenas se execução seguir especificações
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Prazo de Vigência:</strong> 5
                  anos para projetos elétricos conforme CREA
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Limitações Regulatórias:
                  </strong>{" "}
                  Sujeito a mudanças em normas técnicas
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">6.2 Exclusões de Responsabilidade</h3>
              <p className="text-gray-900 dark:text-white">Não nos responsabilizamos por:</p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Execução Inadequada:</strong>{" "}
                  Por terceiros não supervisionados por nós
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Modificações:</strong>{" "}
                  Alterações não autorizadas nos projetos
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Força Maior:</strong> Eventos
                  fora de nosso controle
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Danos Indiretos:</strong> Lucros
                  cessantes ou danos consequenciais
                </li>
              </ul>
            </div>
          </section>

          {/* Pagamentos e Condições Comerciais */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Pagamentos e Condições Comerciais
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">7.1 Formas de Pagamento</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Transferência Bancária:</strong>{" "}
                  PIX, TED, DOC
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Cartão de Crédito:</strong>{" "}
                  Parcelamento conforme disponibilidade
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Boleto Bancário:</strong> Para
                  valores superiores
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">7.2 Condições de Pagamento</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Entrada:</strong> 50% na
                  contratação do serviço
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Entrega:</strong> 50% na entrega
                  do projeto final
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Prazo:</strong> Pagamento em até
                  30 dias após emissão da nota fiscal
                </li>
              </ul>
            </div>
          </section>

          {/* Propriedade Intelectual */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Propriedade Intelectual
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">8.1 Direitos sobre Projetos</h3>
              <p className="text-gray-900 dark:text-white">
                Os projetos desenvolvidos são de propriedade da Ultratech Sistemas até o pagamento
                integral dos serviços. Após quitação, o Cliente adquire o direito de uso do projeto
                para a finalidade contratada.
              </p>

              <h3 className="text-gray-900 dark:text-white">8.2 Uso de Projetos</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Uso Exclusivo:</strong> Projeto
                  desenvolvido para uso específico do Cliente
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Não Transferível:</strong> Não
                  pode ser utilizado por terceiros sem autorização
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Modificações:</strong>{" "}
                  Alterações devem ser comunicadas e aprovadas
                </li>
              </ul>
            </div>
          </section>

          {/* Confidencialidade */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Confidencialidade
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Ambas as partes comprometem-se a manter confidencialidade sobre informações
                técnicas, comerciais e estratégicas compartilhadas durante a prestação dos serviços.
              </p>
              <p className="text-gray-900 dark:text-white">
                Esta obrigação permanece válida mesmo após o término do contrato, por prazo mínimo
                de 5 anos.
              </p>
            </div>
          </section>

          {/* Rescisão */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Rescisão de Contrato
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">10.1 Rescisão por Inadimplemento</h3>
              <p className="text-gray-900 dark:text-white">
                O contrato pode ser rescindido por qualquer das partes em caso de descumprimento das
                obrigações, mediante notificação prévia de 15 dias.
              </p>

              <h3 className="text-gray-900 dark:text-white">10.2 Rescisão Amigável</h3>
              <p className="text-gray-900 dark:text-white">
                Rescisão consensual deve ser formalizada por escrito, com quitação de valores
                devidos e entrega de materiais desenvolvidos até a data da rescisão.
              </p>
            </div>
          </section>

          {/* Disposições Gerais */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              11. Disposições Gerais
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">11.1 Foro Competente</h3>
              <p className="text-gray-900 dark:text-white">
                Fica eleito o foro da comarca de Caxias do Sul/RS para dirimir questões oriundas
                destes Termos.
              </p>

              <h3 className="text-gray-900 dark:text-white">11.2 Legislação Aplicável</h3>
              <p className="text-gray-900 dark:text-white">
                Estes Termos são regidos pela legislação brasileira, especialmente o Código Civil,
                Código de Defesa do Consumidor e normas do CREA.
              </p>

              <h3 className="text-gray-900 dark:text-white">11.3 Alterações dos Termos</h3>
              <p className="text-gray-900 dark:text-white">
                Reservamo-nos o direito de alterar estes Termos a qualquer momento. Alterações serão
                comunicadas através do site ou por e-mail.
              </p>
            </div>
          </section>

          {/* Contato */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              12. Contato
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Para questões relacionadas a estes Termos de Uso, entre em contato:
              </p>

              <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="text-gray-900 dark:text-white">Ultratech Sistemas</h3>
                <p className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">E-mail:</strong>{" "}
                  contato@ultratechsistemas.com.br
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Telefone:</strong> (54)
                  99961-4879
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Endereço:</strong> Rua Henrique
                  Leonardi, 645 - Caxias do Sul/RS - CEP: 95095-180
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Horário de Atendimento:</strong>{" "}
                  Segunda a Sexta, 09:00 às 18:00
                </p>
              </div>
            </div>
          </section>

          {/* Rodapé */}
          <footer className="border-t pt-8 mt-8">
            <div className="text-center text-gray-600 dark:text-gray-400">
              <p className="text-gray-900 dark:text-white">
                Estes Termos de Uso estão em conformidade com a legislação brasileira e normas do
                CREA.
              </p>
              <p className="mt-2 text-gray-900 dark:text-white">
                © {new Date().getFullYear()} Ultratech Sistemas. Todos os direitos reservados.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
