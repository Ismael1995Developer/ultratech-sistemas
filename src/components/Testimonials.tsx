import Image from "next/image";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Testimonials() {
  return (
    <section className="py-20 bg-white text-center">
      <Reveal>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">O que Nossos Clientes Dizem</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Depoimentos de integradores e empresas que confiam na nossa expertise técnica.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <Reveal>
          <TiltCard className="h-full">
            <div className="h-full bg-gray-50 p-6 rounded-lg shadow transition-shadow hover:shadow-lg">
              <Image
                src="/images/logo-acon.jpeg"
                alt="acon energia solar"
                width={400}
                height={192}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 italic mb-4">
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
            <div className="h-full bg-gray-50 p-6 rounded-lg shadow transition-shadow hover:shadow-lg">
              <Image
                src="/images/logovwm.png"
                alt="VWM energia solar"
                width={400}
                height={192}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 italic mb-4">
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
            <div className="h-full bg-gray-50 p-6 rounded-lg shadow transition-shadow hover:shadow-lg">
              <Image
                src="/images/logofronteira.png"
                alt="Freia Sul energia solar"
                width={400}
                height={192}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 italic mb-4">
                &quotProfissionais qualificados e processos bem estruturados. Nossa empresa
                economizou muito tempo e dinheiro.&quot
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
