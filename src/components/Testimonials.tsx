import Image from "next/image";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section bg-gray-50 text-center">
      <Reveal className="section-head px-6">
        <h2 className="section-title">O que Nossos Clientes Dizem</h2>
        <p className="section-lead">
          Depoimentos de integradores e empresas que confiam na nossa expertise técnica.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5 xl:gap-6 max-w-6xl mx-auto px-6">
        <Reveal>
          <TiltCard className="h-full">
            <div className="h-full flex flex-col items-center bg-white p-6 rounded-xl shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg">
              <Image
                src="/images/logo-acon.jpeg"
                alt="acon energia solar"
                width={400}
                height={192}
                className="h-20 w-auto max-w-[180px] object-contain rounded-lg mb-4"
              />
              <div
                className="text-base tracking-widest mb-3"
                role="img"
                aria-label="5 de 5 estrelas"
              >
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-gray-700 italic leading-relaxed mb-4 flex-1">
                Ultratech nos ajudou a homologar 15 projetos em apenas 2 meses. A agilidade e
                qualidade técnica são impressionantes.
              </p>
              <div className="text-sm">
                <div className="font-semibold text-blue-600">Jonatam</div>
                <div className="text-gray-500">Acon energia solar</div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
        <Reveal delay={100}>
          <TiltCard className="h-full">
            <div className="h-full flex flex-col items-center bg-white p-6 rounded-xl shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg">
              <Image
                src="/images/logovwm.png"
                alt="VWM energia solar"
                width={400}
                height={192}
                className="h-20 w-auto max-w-[180px] object-contain rounded-lg mb-4"
              />
              <div
                className="text-base tracking-widest mb-3"
                role="img"
                aria-label="5 de 5 estrelas"
              >
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-gray-700 italic leading-relaxed mb-4 flex-1">
                Excelente suporte técnico! Nosso projeto de 25kWp foi aprovado em tempo recorde.
                Recomendo para qualquer integrador
              </p>
              <div className="text-sm">
                <div className="font-semibold text-blue-600">Bruno</div>
                <div className="text-gray-500">VWM Energia Solar</div>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={200}>
          <TiltCard className="h-full">
            <div className="h-full flex flex-col items-center bg-white p-6 rounded-xl shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg">
              <Image
                src="/images/logofronteira.png"
                alt="Freia Sul energia solar"
                width={400}
                height={192}
                className="h-20 w-auto max-w-[180px] object-contain rounded-lg mb-4"
              />
              <div
                className="text-base tracking-widest mb-3"
                role="img"
                aria-label="5 de 5 estrelas"
              >
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-gray-700 italic leading-relaxed mb-4 flex-1">
                Profissionais qualificados e processos bem estruturados. Nossa empresa economizou
                muito tempo e dinheiro.
              </p>
              <div className="text-sm">
                <div className="font-semibold text-blue-600">Lucio</div>
                <div className="text-gray-500">Fronteira Sul Energia</div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
