import Scene3DCanvas from "./three/Scene3DCanvas";

export default function Benefits() {
  return (
    <section id="beneficios" className="relative overflow-hidden py-20 bg-white text-center">
      {/* Orbe 3D de fundo — puramente decorativo, atrás do grid de cards. */}
      <div className="absolute right-0 top-1/2 z-0 hidden -translate-y-1/2 md:block">
        <Scene3DCanvas color="#2563EB" shape="sphere" className="h-72 w-72 opacity-30" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Por que Escolher a Ultratech?</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Somos especialistas em engenharia para o setor de energia solar e elétrica, oferecendo
          soluções técnicas que aceleram seus projetos e garantem conformidade.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="font-semibold text-blue-600 text-lg mb-2">Homologação Ágil</h3>
            <p className="text-gray-600 text-sm">
              Processo rápido junto às concessionárias, sem burocracias desnecessárias.
            </p>
          </div>

          <div className="bg-orange-50 p-6 rounded-lg shadow hover:shadow-md">
            <div className="text-4xl mb-4">📑</div>
            <h3 className="font-semibold text-orange-800 text-lg mb-2">Conformidade Total</h3>
            <p className="text-gray-600 text-sm">
              Projetos em conformidade com normas ANEEL e ABNT, garantindo aprovação.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="font-semibold text-green-800 text-lg mb-2">Suporte Especializado</h3>
            <p className="text-gray-600 text-sm">
              Apoio técnico completo para instaladores e empresas parceiras.
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="font-semibold text-purple-600 text-lg mb-2">Eficiência Energética</h3>
            <p className="text-gray-600 text-sm">
              Redução de custos e aumento da eficiência energética dos projetos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
