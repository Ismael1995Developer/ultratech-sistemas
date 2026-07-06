import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield, Users, Database, Cookie, Eye, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade - Ultratech Sistemas",
  description:
    "Política de privacidade da Ultratech Sistemas em conformidade com LGPD, GDPR e Google AdSense.",
  robots: "index, follow",
};

export default function PoliticaPrivacidade() {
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
            <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Política de Privacidade
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Última atualização: {new Date().toLocaleDateString("pt-BR")}
            </p>
          </div>

          {/* Introdução */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" />
              1. Introdução
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                A <strong>Ultratech Sistemas</strong> (&ldquo;nós&rdquo;, &ldquo;nosso&rdquo; ou
                &ldquo;empresa&rdquo;) está comprometida com a proteção da privacidade e dos dados
                pessoais de nossos usuários. Esta Política de Privacidade descreve como coletamos,
                usamos, armazenamos e protegemos suas informações pessoais em conformidade com:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Lei Geral de Proteção de Dados (LGPD)
                  </strong>{" "}
                  - Lei nº 13.709/2018 (Brasil)
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    General Data Protection Regulation (GDPR)
                  </strong>{" "}
                  - Regulamento Europeu
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Políticas do Google AdSense
                  </strong>
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Marco Civil da Internet</strong>{" "}
                  - Lei nº 12.965/2014 (Brasil)
                </li>
              </ul>
            </div>
          </section>

          {/* Dados Coletados */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-blue-600" />
              2. Dados Pessoais Coletados
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <h3 className="text-gray-900 dark:text-white">
                2.1 Dados Fornecidos Voluntariamente
              </h3>
              <p className="text-gray-900 dark:text-white">
                Coletamos informações que você nos fornece diretamente:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Contato:</strong> Nome,
                  e-mail, telefone, empresa
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados Profissionais:</strong>{" "}
                  Cargo, função, área de atuação
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Localização:</strong>{" "}
                  Cidade, estado, endereço
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Identificação:</strong>{" "}
                  CPF, CNPJ (quando aplicável)
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Informações do Projeto:</strong>{" "}
                  Descrições técnicas, necessidades específicas
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Comunicações:</strong>{" "}
                  Mensagens, solicitações, feedback
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">2.2 Dados Coletados Automaticamente</h3>
              <p className="text-gray-900 dark:text-white">
                Informações coletadas automaticamente durante sua visita:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Navegação:</strong>{" "}
                  Endereço IP, tipo de navegador, sistema operacional
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Uso:</strong> Páginas
                  visitadas, tempo de permanência, cliques
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Localização:</strong>{" "}
                  Localização aproximada baseada no IP
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Cookies e Tecnologias Similares:
                  </strong>{" "}
                  Conforme descrito na seção de Cookies
                </li>
              </ul>
            </div>
          </section>

          {/* Finalidade do Tratamento */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              3. Finalidade e Base Legal do Tratamento
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Utilizamos seus dados pessoais para as seguintes finalidades:
              </p>

              <h3 className="text-gray-900 dark:text-white">
                3.1 Prestação de Serviços (Base Legal: Execução de Contrato)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Elaboração de projetos de engenharia elétrica e solar</li>
                <li>Emissão de ART (Anotação de Responsabilidade Técnica)</li>
                <li>Processo de homologação junto às concessionárias</li>
                <li>Consultoria técnica especializada</li>
                <li>Suporte técnico e acompanhamento de projetos</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">
                3.2 Comunicação Comercial (Base Legal: Consentimento)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Envio de propostas comerciais</li>
                <li>Informações sobre novos serviços</li>
                <li>Convites para eventos e treinamentos</li>
                <li>Newsletter e materiais educativos</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">
                3.3 Melhoria dos Serviços (Base Legal: Interesse Legítimo)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Análise de uso do site para melhorias</li>
                <li>Desenvolvimento de novos produtos e serviços</li>
                <li>Pesquisas de satisfação</li>
                <li>Análises estatísticas e relatórios</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">
                3.4 Cumprimento de Obrigações Legais (Base Legal: Obrigação Legal)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Manutenção de registros para órgãos reguladores</li>
                <li>Compliance com normas do CREA</li>
                <li>Relatórios para autoridades competentes</li>
              </ul>
            </div>
          </section>

          {/* Compartilhamento de Dados */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Compartilhamento de Dados
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Seus dados podem ser compartilhados com:
              </p>

              <h3 className="text-gray-900 dark:text-white">
                4.1 Parceiros e Prestadores de Serviços
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Google LLC:</strong> Para
                  análise de tráfego e publicidade (Google Analytics, AdSense)
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Vercel Inc.:</strong> Para
                  hospedagem e análise de performance
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Provedores de E-mail:</strong>{" "}
                  Para envio de comunicações
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Concessionárias de Energia:
                  </strong>{" "}
                  Para processo de homologação
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">4.2 Autoridades Competentes</h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Órgãos reguladores quando exigido por lei</li>
                <li>Autoridades judiciais mediante ordem legal</li>
                <li>Órgãos de proteção ao consumidor</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">4.3 Transferências Internacionais</h3>
              <p className="text-gray-900 dark:text-white">
                Alguns de nossos prestadores de serviços estão localizados fora do Brasil.
                Garantimos que tais transferências atendem aos requisitos de adequação de proteção
                de dados, incluindo cláusulas contratuais padrão aprovadas pela Comissão Europeia.
              </p>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Cookie className="w-6 h-6 text-blue-600" />
              5. Cookies e Tecnologias Similares
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Utilizamos cookies e tecnologias similares para:
              </p>

              <h3 className="text-gray-900 dark:text-white">5.1 Cookies Essenciais</h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Funcionamento básico do site</li>
                <li>Preferências de tema (claro/escuro)</li>
                <li>Segurança e autenticação</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">
                5.2 Cookies de Análise (Google Analytics)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Medição de tráfego e comportamento dos usuários</li>
                <li>Análise de performance do site</li>
                <li>Geração de relatórios estatísticos</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">
                5.3 Cookies de Publicidade (Google AdSense)
              </h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Exibição de anúncios personalizados</li>
                <li>Medição de eficácia dos anúncios</li>
                <li>Prevenção de fraudes em anúncios</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">5.4 Gerenciamento de Cookies</h3>
              <p className="text-gray-900 dark:text-white">
                Você pode gerenciar suas preferências de cookies através das configurações do seu
                navegador ou utilizando nosso banner de consentimento. A desativação de cookies pode
                afetar a funcionalidade do site.
              </p>
            </div>
          </section>

          {/* Direitos dos Titulares */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Eye className="w-6 h-6 text-blue-600" />
              6. Seus Direitos (LGPD e GDPR)
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Como titular dos dados, você possui os seguintes direitos:
              </p>

              <h3 className="text-gray-900 dark:text-white">6.1 Direitos Fundamentais</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Confirmação e Acesso:</strong>{" "}
                  Saber se tratamos seus dados e acessá-los
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Correção:</strong> Corrigir
                  dados incompletos, inexatos ou desatualizados
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Anonimização ou Eliminação:
                  </strong>{" "}
                  Solicitar a exclusão de dados desnecessários
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Portabilidade:</strong> Receber
                  seus dados em formato estruturado
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Informações sobre Compartilhamento:
                  </strong>{" "}
                  Saber com quem compartilhamos seus dados
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">6.2 Direitos Adicionais (GDPR)</h3>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Limitação do Tratamento:
                  </strong>{" "}
                  Restringir o uso de seus dados
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Oposição:</strong> Opor-se ao
                  tratamento baseado em interesse legítimo
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Revogação de Consentimento:
                  </strong>{" "}
                  Retirar consentimento a qualquer momento
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Direito ao Esquecimento:
                  </strong>{" "}
                  Solicitar exclusão completa dos dados
                </li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">6.3 Como Exercer Seus Direitos</h3>
              <p className="text-gray-900 dark:text-white">
                Para exercer qualquer um desses direitos, entre em contato conosco através de:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">E-mail:</strong>{" "}
                  privacidade@ultratechsistemas.com.br
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Telefone:</strong> (54)
                  99996-1487
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Endereço:</strong> Rua Henrique
                  Leonardi, 645 - Caxias do Sul/RS
                </li>
              </ul>
              <p className="text-gray-900 dark:text-white">
                Responderemos sua solicitação em até <strong>15 dias</strong> (LGPD) ou
                <strong>30 dias</strong> (GDPR).
              </p>
            </div>
          </section>

          {/* Segurança */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Segurança dos Dados
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Implementamos medidas técnicas e organizacionais para proteger seus dados:
              </p>

              <h3 className="text-gray-900 dark:text-white">7.1 Medidas Técnicas</h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Criptografia de dados em trânsito e em repouso</li>
                <li>Controle de acesso baseado em função</li>
                <li>Monitoramento de segurança 24/7</li>
                <li>Backup regular e seguro</li>
                <li>Atualizações de segurança regulares</li>
              </ul>

              <h3 className="text-gray-900 dark:text-white">7.2 Medidas Organizacionais</h3>
              <ul className="text-gray-900 dark:text-white">
                <li>Treinamento de funcionários em proteção de dados</li>
                <li>Políticas internas de segurança</li>
                <li>Contratos de confidencialidade</li>
                <li>Auditorias regulares de segurança</li>
              </ul>
            </div>
          </section>

          {/* Retenção de Dados */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Retenção de Dados
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Mantemos seus dados pessoais pelo tempo necessário para:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">
                    Dados de Clientes Ativos:
                  </strong>{" "}
                  Durante o relacionamento comercial
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Projetos:</strong> 5
                  anos após conclusão (exigência CREA)
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Marketing:</strong> Até
                  revogação do consentimento
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados de Navegação:</strong> 26
                  meses (Google Analytics)
                </li>
                <li className="text-gray-900 dark:text-white">
                  <strong className="text-gray-900 dark:text-white">Dados Legais:</strong> Conforme
                  exigências regulatórias
                </li>
              </ul>
              <p className="text-gray-900 dark:text-white">
                Após o período de retenção, os dados são excluídos de forma segura ou anonimizados
                para fins estatísticos.
              </p>
            </div>
          </section>

          {/* Menores de Idade */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Menores de Idade
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Nossos serviços são direcionados a profissionais e empresas do setor de engenharia.
                Não coletamos intencionalmente dados de menores de 16 anos (GDPR) ou 18 anos (LGPD).
                Se identificarmos tal coleta, excluiremos imediatamente os dados.
              </p>
            </div>
          </section>

          {/* Alterações na Política */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Alterações nesta Política
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos sobre
                alterações significativas através de:
              </p>
              <ul className="text-gray-900 dark:text-white">
                <li>Aviso no site</li>
                <li>E-mail para usuários cadastrados</li>
                <li>Banner de notificação</li>
              </ul>
              <p className="text-gray-900 dark:text-white">
                Recomendamos revisar esta política regularmente para estar ciente de como protegemos
                seus dados.
              </p>
            </div>
          </section>

          {/* Contato */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              11. Contato e DPO
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-900 dark:text-white">
              <p className="text-gray-900 dark:text-white">
                Para questões relacionadas à proteção de dados pessoais, entre em contato com nosso
                Encarregado de Dados (DPO):
              </p>

              <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="text-gray-900 dark:text-white">Ultratech Sistemas</h3>
                <p className="text-gray-900 dark:text-white">
                  <strong>Encarregado de Proteção de Dados (DPO)</strong>
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong>E-mail:</strong> privacidade@ultratechsistemas.com.br
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong>Telefone:</strong> (54) 99996-1487
                </p>
                <p className="text-gray-900 dark:text-white">
                  <strong>Endereço:</strong> Rua Henrique Leonardi, 645 - Caxias do Sul/RS - CEP:
                  95095-180
                </p>
              </div>

              <p className="mt-4">
                <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>
                <br />
                Para reclamações sobre tratamento de dados pessoais:
                <br />
                E-mail: dados.cidadao@gov.br | Telefone: (61) 2027-6400
              </p>
            </div>
          </section>

          {/* Rodapé */}
          <footer className="border-t pt-8 mt-8">
            <div className="text-center text-gray-600 dark:text-gray-400">
              <p className="text-gray-900 dark:text-white">
                Esta Política de Privacidade está em conformidade com a LGPD (Lei nº 13.709/2018),
                GDPR (Regulamento UE 2016/679) e políticas do Google AdSense.
              </p>
              <p className="mt-2">
                © {new Date().getFullYear()} Ultratech Sistemas. Todos os direitos reservados.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
