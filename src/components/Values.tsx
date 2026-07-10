import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Values() {
  return (
    <section id="valores" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título Principal */}
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nossos Valores, Missão e Visão
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A Ultratech Sistemas está comprometida com a excelência, sustentabilidade e inovação em
            cada projeto de energia solar e engenharia elétrica.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Valores */}
          <Reveal>
            <TiltCard className="h-full">
              <div className="h-full bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">🎯</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Nossos Valores</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-semibold text-gray-800">Sustentabilidade</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="font-semibold text-gray-800">Economia</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="font-semibold text-gray-800">Qualidade</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="font-semibold text-gray-800">Eficiência</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                    <span className="font-semibold text-gray-800">Inovação</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    Estes valores guiam cada decisão e projeto da nossa empresa, garantindo
                    excelência em todos os serviços oferecidos.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Missão */}
          <Reveal delay={100}>
            <TiltCard className="h-full">
              <div className="h-full bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">🚀</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Nossa Missão</h3>
                </div>

                <div className="bg-gradient-to-br from-green-100 to-blue-100 p-6 rounded-lg mb-6">
                  <p className="text-gray-700 leading-relaxed text-center font-medium">
                    &ldquo;Fornecer aos nossos clientes soluções de energia solar eficientes e
                    econômicas, que contribuam para a preservação do meio ambiente.&rdquo;
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Soluções eficientes e econômicas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Preservação do meio ambiente</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Foco no cliente e sustentabilidade
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Visão */}
          <Reveal delay={200}>
            <TiltCard className="h-full">
              <div className="h-full bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">👁️</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Nossa Visão</h3>
                </div>

                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-6 rounded-lg mb-6">
                  <p className="text-gray-700 leading-relaxed text-center font-medium">
                    &ldquo;Ser a líder no mercado de energia solar no Brasil, fornecendo soluções
                    inovadoras e sustentáveis para nossos clientes.&rdquo;
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Liderança no mercado brasileiro</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Soluções inovadoras e sustentáveis
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Excelência em atendimento</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Seção de Compromisso */}
        <Reveal className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Nosso Compromisso com Você</h3>
          <p className="text-green-100 mb-6 max-w-3xl mx-auto">
            A cada projeto, aplicamos nossos valores fundamentais para garantir que você receba
            soluções de energia solar que não apenas atendem suas necessidades, mas também
            contribuem para um futuro mais sustentável e econômico.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl mb-2">🌱</div>
              <h4 className="font-semibold mb-2">Sustentabilidade</h4>
              <p className="text-sm text-green-100">
                Cada projeto contribui para um futuro mais verde
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl mb-2">💰</div>
              <h4 className="font-semibold mb-2">Economia</h4>
              <p className="text-sm text-green-100">Redução significativa nos custos energéticos</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl mb-2">⭐</div>
              <h4 className="font-semibold mb-2">Qualidade</h4>
              <p className="text-sm text-green-100">
                Excelência técnica em cada detalhe do projeto
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
