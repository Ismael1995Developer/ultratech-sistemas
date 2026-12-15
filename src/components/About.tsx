import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function About() {
  return (
    <section id="sobre" className="section bg-gray-50 text-center">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="section-head max-w-4xl">
          <h2 className="section-title">Quem Somos</h2>
          <p className="section-lead max-w-3xl">
            A <span className="font-semibold text-blue-600">Ultratech Sistemas</span> é uma empresa
            de engenharia especializada em energia solar e elétrica, focada em
            <span className="font-semibold"> integradores e empresas do setor energético</span>. Com
            mais de 5 anos de experiência, oferecemos consultoria técnica, ART, homologação junto às
            concessionárias e soluções sob medida para aumentar a eficiência e segurança dos seus
            projetos.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 xl:gap-6 mb-8 xl:mb-10">
          <Reveal>
            <TiltCard className="h-full">
              <div className="h-full bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3" aria-hidden="true">
                  🎓
                </div>
                <h3 className="font-semibold text-blue-600 mb-2">Experiência Técnica</h3>
                <p className="text-sm text-gray-600">
                  Engenheiro eletricista registrado no CREA e CFT com conhecimento em energia solar
                  e elétrica.
                </p>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal delay={100}>
            <TiltCard className="h-full">
              <div className="h-full bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3" aria-hidden="true">
                  ⚡
                </div>
                <h3 className="font-semibold text-orange-600 mb-2">Agilidade</h3>
                <p className="text-sm text-gray-600">
                  Processos otimizados para homologação rápida e emissão de ART em até 24h.
                </p>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal delay={200}>
            <TiltCard className="h-full">
              <div className="h-full bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3" aria-hidden="true">
                  🤝
                </div>
                <h3 className="font-semibold text-green-600 mb-2">Parceria</h3>
                <p className="text-sm text-gray-600">
                  Relacionamento de longo prazo com instaladores e empresas do setor.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className="flex justify-center w-full max-w-2xl xl:max-w-3xl mx-auto">
          <div className="w-full aspect-video rounded-xl shadow-lg overflow-hidden">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster="/images/logoUltratechAzul.jpeg"
              aria-label="Vídeo promocional sobre os serviços da Ultratech Sistemas em energia solar"
            >
              <source src="/video/videoEnergiasolar.mp4" type="video/mp4" />
              <track
                kind="captions"
                src="/video/captions-energia-solar.vtt"
                srcLang="pt-BR"
                label="Legendas em Português"
                default
              />
              Seu navegador não suporta vídeo HTML5.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
