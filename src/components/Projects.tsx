import Image from "next/image";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Projects() {
  return (
    <section id="projetos" className="section bg-white text-center">
      <Reveal className="section-head px-6">
        <h2 className="section-title">Casos de Sucesso</h2>
        <p className="section-lead">
          Projetos realizados com excelência técnica e agilidade na homologação.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5 xl:gap-6 max-w-6xl mx-auto px-6">
        <Reveal>
          <TiltCard className="h-full">
            <div className="h-full bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl shadow-sm ring-1 ring-black/5 hover:shadow-lg transition-shadow">
              <Image
                src="/images/industrial.webp"
                alt="Usina Industrial"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-blue-600 text-lg mb-2">Usina Industrial</h3>
              <p className="text-sm text-gray-600 mb-3">
                <strong>74kWp homologado em 30 dias</strong>
                <br />
                Caxias do Sul/RS
              </p>
              <div className="text-xs text-gray-500">
                ✓ Projeto executivo completo
                <br />
                ✓ Homologação RGE Sul
                <br />✓ ART emitida em 48h
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={100}>
          <TiltCard className="h-full">
            <div className="h-full bg-gradient-to-br from-orange-50 to-orange-100 p-5 rounded-xl shadow-sm ring-1 ring-black/5 hover:shadow-lg transition-shadow">
              <Image
                src="/images/comercial.webp"
                alt="Comercial"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-orange-600 text-lg mb-2">Comercial</h3>
              <p className="text-sm text-gray-600 mb-3">
                <strong>23,59kWp homologado em 20 dias</strong>
                <br />
                Caxias do Sul/RS
              </p>
              <div className="text-xs text-gray-500">
                ✓ Eficiência energética otimizada
                <br />
                ✓ Homologação RGE-SUL
                <br />✓ Suporte técnico contínuo
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={200}>
          <TiltCard className="h-full">
            <div className="h-full bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-xl shadow-sm ring-1 ring-black/5 hover:shadow-lg transition-shadow">
              <Image
                src="/images/residencial.webp"
                alt="Residencial"
                width={400}
                height={192}
                className="w-full h-40 xl:h-44 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-green-600 text-lg mb-2">Residencial</h3>
              <p className="text-sm text-gray-600 mb-3">
                <strong>25kWp homologado em 8 dias</strong>
                <br />
                Quarai/RS
              </p>
              <div className="text-xs text-gray-500">
                ✓ Projeto personalizado
                <br />
                ✓ Homologação RGE Sul
                <br />✓ Instalação supervisionada
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>

      <Reveal className="mt-8 xl:mt-10 bg-gray-50 p-6 rounded-xl max-w-4xl mx-4 md:mx-auto">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Nossos Números</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600">1500+</div>
            <div className="text-sm text-gray-600">Projetos Homologados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">98%</div>
            <div className="text-sm text-gray-600">Taxa de Aprovação</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">15</div>
            <div className="text-sm text-gray-600">Dias Média Homologação</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-500">24h</div>
            <div className="text-sm text-gray-600">Emissão de ART</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
