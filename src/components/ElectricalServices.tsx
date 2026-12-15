import Image from "next/image";
import Link from "next/link";
import CTAButtons from "./CTAButtons";
import Reveal from "./Reveal";

export default function ElectricalServices() {
  return (
    <section
      id="servicos-eletricos"
      className="section bg-gradient-to-br from-blue-50 to-indigo-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Título e Subtítulo */}
        <Reveal className="section-head">
          <h2 className="section-title">Segurança e Confiabilidade em Instalações Elétricas</h2>
          <p className="section-lead">
            Nosso engenheiro especializado elabora projetos e laudos técnicos que garantem
            conformidade com as normas vigentes (ABNT, NBR, NR-10 e NBR-5419), assegurando
            eficiência, proteção patrimonial e segurança de pessoas.
          </p>
        </Reveal>

        {/* Bloco de Introdução */}
        <Reveal className="bg-white/80 rounded-xl px-6 py-5 shadow-sm ring-1 ring-blue-100 mb-8 xl:mb-10 max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-lg xl:text-xl font-semibold text-blue-800 mb-2">
              <span aria-hidden="true">⚡ </span>
              Soluções Completas em Engenharia Elétrica
            </h3>
            <p className="text-sm xl:text-base text-gray-600 leading-relaxed">
              A Ultratech Sistemas oferece soluções completas em engenharia elétrica, desde o
              projeto até a inspeção, com foco na prevenção de riscos e conformidade normativa.
              Nossos serviços atendem empresas, indústrias e condomínios, garantindo segurança e
              eficiência energética.
            </p>
          </div>
        </Reveal>

        {/* Grid de Serviços */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6 mb-8 xl:mb-10">
          {/* SPDA */}
          <Reveal>
            <Link
              href="/servicos/spda-aterramento"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-yellow-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/spda.webp"
                alt="SPDA - Sistema de Proteção contra Descargas Atmosféricas"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-yellow-600 transition-colors"
                itemProp="name"
              >
                SPDA – Sistema de Proteção contra Descargas Atmosféricas
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Inspeção, laudos e projetos completos conforme NBR 5419, assegurando máxima proteção
                contra raios e descargas atmosféricas.
              </p>
              <div className="mt-4 flex items-center text-xs text-yellow-600 font-medium">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                NBR 5419 | Proteção Total
              </div>
              <div className="mt-4 text-yellow-600 text-sm font-medium group-hover:text-yellow-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>

          {/* Projetos de Instalações Elétricas */}
          <Reveal delay={80}>
            <Link
              href="/servicos/projetos-eletricos-industriais"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-blue-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/projetos.webp"
                alt="Projetos de Instalações Elétricas"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-blue-600 transition-colors"
                itemProp="name"
              >
                Projetos de Instalações Elétricas
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Dimensionamento e adequação de redes elétricas em baixa e média tensão, garantindo
                eficiência energética e segurança operacional.
              </p>
              <div className="mt-4 flex items-center text-xs text-blue-600 font-medium">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Baixa e Média Tensão
              </div>
              <div className="mt-4 text-blue-600 text-sm font-medium group-hover:text-blue-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>

          {/* Aterramento e DPS */}
          <Reveal delay={160}>
            <Link
              href="/servicos/aterramento"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-green-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/aterramento.webp"
                alt="Aterramento e DPS"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-green-600 transition-colors"
                itemProp="name"
              >
                Aterramento e DPS
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Estudo e execução de sistemas de aterramento e dispositivos de proteção contra
                surtos elétricos para máxima segurança.
              </p>
              <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Proteção contra Surtos
              </div>
              <div className="mt-4 text-green-600 text-sm font-medium group-hover:text-green-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>

          {/* Laudos Técnicos e Inspeções */}
          <Reveal>
            <Link
              href="/servicos/projetos-fotovoltaicos"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-purple-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/index-874x534.webp"
                alt="Projetos Fotovoltaicos"
                width={874}
                height={534}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-purple-600 transition-colors"
                itemProp="name"
              >
                Projetos Fotovoltaicos
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Projetos completos de sistemas fotovoltaicos para geração de energia solar.
              </p>
              <div className="mt-4 flex items-center text-xs text-purple-600 font-medium">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Energia Solar Fotovoltaica
              </div>
              <div className="mt-4 text-purple-600 text-sm font-medium group-hover:text-purple-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>

          {/* Termografia Elétrica */}
          <Reveal delay={80}>
            <Link
              href="/servicos/termografia-eletrica"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-red-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/termografia.webp"
                alt="Termografia Elétrica"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-red-600 transition-colors"
                itemProp="name"
              >
                Termografia Elétrica
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Diagnóstico preventivo com câmeras infravermelhas para identificar pontos de
                aquecimento e evitar falhas elétricas.
              </p>
              <div className="mt-4 flex items-center text-xs text-red-600 font-medium">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Diagnóstico Preventivo
              </div>
              <div className="mt-4 text-red-600 text-sm font-medium group-hover:text-red-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>

          {/* Laudos de Engenharia Elétrica */}
          <Reveal delay={160}>
            <Link
              href="/servicos/laudos-engenharia-eletrica"
              className="block h-full bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-indigo-500 group"
              itemScope
              itemType="https://schema.org/Service"
            >
              <Image
                src="/images/laudos.webp"
                alt="Laudos de Engenharia Elétrica em Geral"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
                itemProp="image"
              />
              <h4
                className="text-lg font-semibold leading-snug text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors"
                itemProp="name"
              >
                Laudos de Engenharia Elétrica em Geral
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed" itemProp="description">
                Documentação técnica para comprovação de segurança, exigida em licitações,
                seguradoras e órgãos fiscalizadores.
              </p>
              <div className="mt-4 flex items-center text-xs text-indigo-600 font-medium">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                Documentação Técnica
              </div>
              <div className="mt-4 text-indigo-600 text-sm font-medium group-hover:text-indigo-700">
                Saiba mais →
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Estatísticas */}
        <Reveal className="bg-white rounded-xl p-6 xl:p-8 shadow-lg mb-8 xl:mb-10">
          <h3 className="text-xl font-bold text-center text-gray-800 mb-4">
            Nossa Experiência em Números
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-sm text-gray-600">Laudos Elétricos Emitidos</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-sm text-gray-600">Conformidade Normativa</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-bold text-orange-600 mb-2">48h</div>
              <div className="text-sm text-gray-600">Prazo de Entrega</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
              <div className="text-sm text-gray-600">Anos de Experiência</div>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 xl:p-8 text-white">
            <h3 className="text-xl xl:text-2xl font-bold mb-3">
              Precisa de Laudos ou Projetos Elétricos?
            </h3>
            <p className="text-blue-100 mb-5 max-w-2xl mx-auto">
              Nossa equipe de engenheiros especializados está pronta para atender suas necessidades
              com agilidade, qualidade e conformidade total com as normas vigentes.
            </p>
            <CTAButtons servicoId="parecer_tecnico" serviceName="Consultoria Técnica" />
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
            name: "Serviços de Engenharia Elétrica",
            description:
              "Soluções completas em engenharia elétrica, desde o projeto até a inspeção, com foco na prevenção de riscos e conformidade normativa.",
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
              "SPDA - Sistema de Proteção contra Descargas Atmosféricas",
              "Projetos de Instalações Elétricas",
              "Aterramento e DPS",
              "Laudos Técnicos e Inspeções Elétricas",
              "Termografia Elétrica",
              "Laudos de Engenharia Elétrica",
            ],
            offers: {
              "@type": "Offer",
              description:
                "Serviços especializados em engenharia elétrica para empresas, indústrias e condomínios",
              areaServed: "Rio Grande do Sul e Santa Catarina",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Serviços de Engenharia Elétrica",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "SPDA e Aterramento",
                    description:
                      "Sistema de Proteção contra Descargas Atmosféricas conforme NBR 5419",
                    url: "https://ultratechsistemas.com.br/servicos/spda-aterramento",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Projetos Elétricos Industriais",
                    description: "Projetos de instalações elétricas em baixa e média tensão",
                    url: "https://ultratechsistemas.com.br/servicos/projetos-eletricos-industriais",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Laudos Técnicos Elétricos",
                    description: "Inspeções e documentação técnica para comprovação de segurança",
                    url: "https://ultratechsistemas.com.br/servicos/laudos-tecnicos-eletricos",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Termografia Elétrica",
                    description: "Diagnóstico preventivo com câmeras infravermelhas",
                    url: "https://ultratechsistemas.com.br/servicos/termografia-eletrica",
                  },
                },
              ],
            },
          }),
        }}
      />
    </section>
  );
}
