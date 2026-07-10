import SmoothScrollLink from "./SmoothScrollLink";
import CourseCard1 from "./CourseCard1";
import CourseCard2 from "./CourseCard2";
import CourseCard3 from "./CourseCard3";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Courses() {
  return (
    <section id="cursos" className="py-20 bg-white dark:bg-gray-800 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Cursos Ultratech Sistemas
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Capacitação técnica especializada para profissionais do setor de energia solar e
            engenharia elétrica.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        <Reveal className="mt-12 bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white">
          <div>
            <h3 className="text-2xl font-bold mb-4">Transforme sua Carreira Profissional</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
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
