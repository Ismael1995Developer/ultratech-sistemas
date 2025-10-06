import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import ElectricalServices from "../components/ElectricalServices";
import Projects from "../components/Projects";
import Values from "../components/Values";
import About from "../components/About";
import Courses from "../components/Courses";
import Testimonials from "../components/Testimonials";
import ClientPageWrapper from "../components/ClientPageWrapper";
import GoogleSearchConsoleOptimizer from "../components/GoogleSearchConsoleOptimizer";
import StructuredDataScripts from "../components/StructuredDataScripts";

// Configuração ISR - revalida a cada 24 horas
export const revalidate = 86400; // 24 horas em segundos

export default function Home() {
  // Verificação de ambiente para carregar Analytics e SpeedInsights apenas em produção
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <div className="font-sans">
      <ClientPageWrapper showHero={true} showPlans={true} showContact={true}>
        <Benefits />
        <Services />
        <ElectricalServices />
        <Projects />
        <Values />
        <About />
        <Courses />
        <Testimonials />
      </ClientPageWrapper>

      {/* Analytics e Speed Insights apenas em produção */}
      {isProduction && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}

      {/* Dados Estruturados para SEO */}
      <StructuredDataScripts
        includeServices={true}
        includeCourses={true}
        includeFAQ={true}
        includePlans={true}
      />

      {/* Otimizador para Google Search Console */}
      <GoogleSearchConsoleOptimizer
        sections={[
          {
            id: "servicos",
            title: "Nossos Serviços",
            description:
              "Soluções técnicas especializadas para diferentes perfis de clientes no setor energético",
            type: "Service",
          },
          {
            id: "cursos",
            title: "Cursos Especializados",
            description: "Capacitação técnica em energia solar e engenharia elétrica",
            type: "Course",
          },
          {
            id: "planos",
            title: "Planos de Projetos",
            description:
              "Planos de assinatura para projetos de energia solar e engenharia elétrica",
            type: "Product",
          },
          {
            id: "sobre",
            title: "Sobre Nós",
            description:
              "Conheça a Ultratech Sistemas e nossa equipe de engenheiros especializados",
            type: "AboutPage",
          },
          {
            id: "contato",
            title: "Contato",
            description: "Entre em contato conosco para solicitar orçamentos e informações",
            type: "ContactPage",
          },
        ]}
        cards={[
          {
            title: "Plano Ultra",
            description: "Para iniciantes / baixo volume",
            price: "690.00",
            category: "Plano de Assinatura",
          },
          {
            title: "Plano Power",
            description: "Para parceiros com fluxo constante",
            price: "1990.00",
            category: "Plano de Assinatura",
          },
          {
            title: "Plano UltraPower",
            description: "Para alto volume / urgência",
            price: "4990.00",
            category: "Plano de Assinatura",
          },
          {
            title: "Descomplicando Energia Solar",
            description: "Curso completo de energia solar fotovoltaica",
            price: "297.00",
            category: "Curso",
          },
          {
            title: "Como Lucrar com Laudo de Engenharia Elétrica",
            description: "Capacitação em laudos técnicos de engenharia",
            price: "49.90",
            category: "Curso",
          },
          {
            title: "Treinamento de Vendas de Energia Solar na Prática",
            description: "O mais completo curso para vendedores de energia solar",
            price: "497.00",
            category: "Curso",
          },
        ]}
      />
    </div>
  );
}
