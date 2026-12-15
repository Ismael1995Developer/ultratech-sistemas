import Reveal from "./Reveal";

export default function Services() {
  return (
    <section
      id="servicos"
      className="section bg-gray-50"
      itemScope
      itemType="https://schema.org/Service"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Reveal className="section-head">
          <h2 className="section-title" itemProp="name">
            Nossos Serviços
          </h2>
          <p className="section-lead" itemProp="description">
            Soluções técnicas especializadas para diferentes perfis de clientes no setor energético.
          </p>
        </Reveal>

        {/* Para Empresas */}
        <Reveal className="mb-8 xl:mb-10">
          <div className="bg-blue-700 text-white px-6 py-5 rounded-t-xl">
            <h3 className="text-xl xl:text-2xl font-bold mb-1">🏢 Para Empresas</h3>
            <p className="text-white">Soluções completas para empresas do setor energético</p>
          </div>
          <div className="bg-white p-6 xl:p-8 rounded-b-xl shadow-lg transition-shadow hover:shadow-xl">
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="py-2 pl-5 pr-2 border-l-4 border-blue-600">
                <h4 className="font-semibold text-blue-800 text-lg mb-3">
                  Projetos de Usinas Fotovoltaicas
                </h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Dimensionamento técnico</li>
                  <li>• Análise de viabilidade</li>
                  <li>• Projeto executivo completo</li>
                  <li>• Homologação ANEEL</li>
                </ul>
              </div>
              <div className="py-2 pl-5 pr-2 border-l-4 border-orange-500">
                <h4 className="font-semibold text-orange-700 text-lg mb-3">
                  Eficiência Energética
                </h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Auditoria energética</li>
                  <li>• Redução de custos</li>
                  <li>• Otimização de sistemas</li>
                  <li>• Monitoramento de performance</li>
                  <li>• Termografia</li>
                </ul>
              </div>
              <div className="py-2 pl-5 pr-2 border-l-4 border-green-500">
                <h4 className="font-semibold text-green-700 text-lg mb-3">Engenharia Elétrica</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Projetos industriais</li>
                  <li>• Instalações prediais</li>
                  <li>• Laudos técnicos</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Para Instaladores */}
        <Reveal delay={100}>
          <div className="px-6 py-5 rounded-t-xl bg-orange-600 text-white">
            <h3 className="text-xl xl:text-2xl font-bold mb-1">🔧 Para Instaladores</h3>
            <p className="text-orange-100">Suporte técnico especializado para profissionais</p>
          </div>
          <div className="bg-white p-6 xl:p-8 rounded-b-xl shadow-lg transition-shadow hover:shadow-xl">
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="py-2 pl-5 pr-2 border-l-4 border-orange-500">
                <h4 className="font-semibold text-[hsl(var(--brand-700))] text-lg mb-3">
                  Projetos e ART
                </h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Projetos sob demanda</li>
                  <li>• Emissão de ART</li>
                  <li>• Documentação técnica</li>
                  <li>• Aprovação CREA</li>
                </ul>
              </div>
              <div className="py-2 pl-5 pr-2 border-l-4 border-blue-600">
                <h4 className="font-semibold text-blue-600 text-lg mb-3">Homologação</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Processo junto à concessionária</li>
                  <li>• Documentação completa</li>
                  <li>• Acompanhamento de status</li>
                  <li>• Resolução de pendências</li>
                </ul>
              </div>
              <div className="py-2 pl-5 pr-2 border-l-4 border-green-500">
                <h4 className="font-semibold text-green-700 text-lg mb-3">Suporte Técnico</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Consultoria especializada</li>
                  <li>• Resolução de problemas</li>
                  <li>• Treinamento técnico</li>
                  <li>• Acompanhamento pós-instalação</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Dados estruturados para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Serviços de Engenharia Elétrica e Energia Solar",
            description:
              "Soluções técnicas especializadas para diferentes perfis de clientes no setor energético",
            provider: {
              "@type": "Organization",
              name: "Ultratech Sistemas",
              url: "https://ultratechsistemas.com.br",
            },
            areaServed: {
              "@type": "Place",
              name: "Rio Grande do Sul e Santa Catarina",
            },
            serviceType: [
              "Projetos de Energia Solar Fotovoltaica",
              "Laudo e Inspeção de SPDA",
              "Engenharia Elétrica Industrial",
              "Termografia Elétrica",
              "Consultoria Técnica",
            ],
            offers: {
              "@type": "Offer",
              description: "Serviços especializados em energia solar e engenharia elétrica",
              areaServed: "Rio Grande do Sul e Santa Catarina",
            },
          }),
        }}
      />
    </section>
  );
}
