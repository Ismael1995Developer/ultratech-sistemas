import SmoothScrollLink from "./SmoothScrollLink";
import CourseCard1 from "./CourseCard1";
import CourseCard2 from "./CourseCard2";
import CourseCard3 from "./CourseCard3";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Courses() {
  return (
    <section id="cursos" className="section bg-white dark:bg-gray-800 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="section-head">
          <h2 className="section-title dark:text-white">Cursos Ultratech Sistemas</h2>
          <p className="section-lead dark:text-gray-300">
            Capacitação técnica especializada para profissionais do setor de energia solar e
            engenharia elétrica.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
          {/* Curso 1 - Descomplicando Energia Solar */}
          <Reveal>
            <TiltCard className="h-full">
              <CourseCard1 />
            </TiltCard>
          </Reveal>

          {/* Curso 2 - Como Lucrar com Laudo de Engenharia Elétrica */}
          <Reveal delay={100}>
            <TiltCard className="h-full">
              <CourseCard2 />
            </TiltCard>
          </Reveal>

          {/* Curso 3 - Treinamento de Vendas de Energia Solar */}
          <Reveal delay={200}>
            <TiltCard className="h-full">
              <CourseCard3 />
            </TiltCard>
          </Reveal>
        </div>

        {/* CTA para cursos */}
        <Reveal className="mt-8 xl:mt-10 bg-gradient-to-r from-blue-600 to-orange-600 p-6 xl:p-8 rounded-xl text-white">
          <div>
            <h3 className="text-xl xl:text-2xl font-bold mb-3">
              Transforme sua Carreira Profissional
            </h3>
            <p className="text-blue-50 mb-5 max-w-2xl mx-auto">
              Invista em conhecimento técnico especializado e se destaque no mercado de energia
              solar. Nossos cursos são ministrados por engenheiros experientes e incluem
              certificados válidos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <SmoothScrollLink
                to="#formulario"
                className="btn-depth bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 cursor-pointer"
              >
                Solicitar Informações
              </SmoothScrollLink>
              <a
                href="https://wa.me/5554991492210?text=Olá! Gostaria de saber mais sobre os cursos da Ultratech Sistemas."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-depth bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                📱 WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
