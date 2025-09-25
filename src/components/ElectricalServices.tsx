import Image from "next/image";

export default function ElectricalServices() {
  return (
    <section id="servicos-eletricos" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título e Subtítulo */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Segurança e Confiabilidade em Instalações Elétricas
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Nosso engenheiro especializado elabora projetos e laudos técnicos que garantem
            conformidade com as normas vigentes (ABNT, NBR, NR-10 e NBR-5419), assegurando
            eficiência, proteção patrimonial e segurança de pessoas.
          </p>
        </div>

        {/* Bloco de Introdução */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              Soluções Completas em Engenharia Elétrica
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              A Ultratech Sistemas oferece soluções completas em engenharia elétrica, desde o
              projeto até a inspeção, com foco na prevenção de riscos e conformidade normativa.
              Nossos serviços atendem empresas, indústrias e condomínios, garantindo segurança e
              eficiência energética.
            </p>
          </div>
        </div>

        {/* Grid de Serviços */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* SPDA */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-yellow-500">
            <Image
              src="/images/spda.webp"
              alt="SPDA"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">
              SPDA – Sistema de Proteção contra Descargas Atmosféricas
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Inspeção, laudos e projetos completos conforme NBR 5419, assegurando máxima proteção
              contra raios e descargas atmosféricas.
            </p>
            <div className="mt-4 flex items-center text-xs text-yellow-600 font-medium">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
              NBR 5419 | Proteção Total
            </div>
          </div>

          {/* Projetos de Instalações Elétricas */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-blue-500">
            <Image
              src="/images/projetos.webp"
              alt="Projetos"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">
              Projetos de Instalações Elétricas
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Dimensionamento e adequação de redes elétricas em baixa e média tensão, garantindo
              eficiência energética e segurança operacional.
            </p>
            <div className="mt-4 flex items-center text-xs text-blue-600 font-medium">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Baixa e Média Tensão
            </div>
          </div>

          {/* Aterramento e DPS */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-green-500">
            <Image
              src="/images/aterramento.webp"
              alt="Aterramento"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Aterramento e DPS</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Estudo e execução de sistemas de aterramento e dispositivos de proteção contra surtos
              elétricos para máxima segurança.
            </p>
            <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Proteção contra Surtos
            </div>
          </div>

          {/* Laudos Técnicos e Inspeções */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-purple-500">
            <Image
              src="/images/laudosinspecao.webp"
              alt="Laudos"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">
              Laudos Técnicos e Inspeções Elétricas
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Emissão de relatórios conforme exigências legais e normativas para comprovar a
              regularidade das instalações elétricas.
            </p>
            <div className="mt-4 flex items-center text-xs text-purple-600 font-medium">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              Conformidade Legal
            </div>
          </div>

          {/* Termografia Elétrica */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-red-500">
            <Image
              src="/images/termografia.webp"
              alt="Termografia"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Termografia Elétrica</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Diagnóstico preventivo com câmeras infravermelhas para identificar pontos de
              aquecimento e evitar falhas elétricas.
            </p>
            <div className="mt-4 flex items-center text-xs text-red-600 font-medium">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              Diagnóstico Preventivo
            </div>
          </div>

          {/* Laudos de Engenharia Elétrica */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-indigo-500">
            <Image
              src="/images/laudos.webp"
              alt="Laudos"
              width={400}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold text-gray-800 mb-3">
              Laudos de Engenharia Elétrica em Geral
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Documentação técnica para comprovação de segurança, exigida em licitações, seguradoras
              e órgãos fiscalizadores.
            </p>
            <div className="mt-4 flex items-center text-xs text-indigo-600 font-medium">
              <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
              Documentação Técnica
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Nossa Experiência em Números
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-sm text-gray-600">Laudos Elétricos Emitidos</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-sm text-gray-600">Conformidade Normativa</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-orange-600 mb-2">48h</div>
              <div className="text-sm text-gray-600">Prazo de Entrega</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
              <div className="text-sm text-gray-600">Anos de Experiência</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Precisa de Laudos ou Projetos Elétricos?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Nossa equipe de engenheiros especializados está pronta para atender suas necessidades
              com agilidade, qualidade e conformidade total com as normas vigentes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5554999961487?text=Olá! Preciso solicitar um orçamento para laudos e serviços de engenharia elétrica."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                📱 Solicitar Orçamento
              </a>
              <a
                href="https://wa.me/5554999961487?text=Olá! Preciso agendar uma inspeção elétrica."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                🔍 Agendar Inspeção
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
