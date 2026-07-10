import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const BENEFITS = [
  {
    emoji: "⚡",
    title: "Homologação Ágil",
    text: "Processo rápido junto às concessionárias, sem burocracias desnecessárias.",
    cardCls: "bg-blue-50",
    titleCls: "text-blue-600",
    chipCls: "from-blue-100 to-blue-200",
  },
  {
    emoji: "📑",
    title: "Conformidade Total",
    text: "Projetos em conformidade com normas ANEEL e ABNT, garantindo aprovação.",
    cardCls: "bg-orange-50",
    titleCls: "text-orange-800",
    chipCls: "from-orange-100 to-orange-200",
  },
  {
    emoji: "🤝",
    title: "Suporte Especializado",
    text: "Apoio técnico completo para instaladores e empresas parceiras.",
    cardCls: "bg-green-50",
    titleCls: "text-green-800",
    chipCls: "from-green-100 to-green-200",
  },
  {
    emoji: "💰",
    title: "Eficiência Energética",
    text: "Redução de custos e aumento da eficiência energética dos projetos.",
    cardCls: "bg-purple-50",
    titleCls: "text-purple-600",
    chipCls: "from-purple-100 to-purple-200",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Por que Escolher a <span className="text-gradient-brand">Ultratech</span>?
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Somos especialistas em engenharia para o setor de energia solar e elétrica, oferecendo
            soluções técnicas que aceleram seus projetos e garantem conformidade.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 100}>
              <TiltCard className="h-full">
                <div
                  className={`h-full ${benefit.cardCls} p-6 rounded-lg shadow hover:shadow-md transition-shadow`}
                >
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.chipCls} text-3xl shadow-sm`}
                  >
                    {benefit.emoji}
                  </div>
                  <h3 className={`font-semibold ${benefit.titleCls} text-lg mb-2`}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{benefit.text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
