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
import FAQ from "../components/FAQ";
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
      <ClientPageWrapper showHero={true} showPlans={true} showContact={true} afterPlans={<FAQ />}>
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
            title: "Treinamento de Vendas de Energia Solar na Prática",
            description:
              "Aprenda as técnicas mais eficazes para vender energia solar com sucesso. Curso prático com estratégias comprovadas para aumentar suas vendas.",
            price: "497.00",
            installment: "12x de R$ 51,40",
            image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
            saleUrl: "https://chk.eduzz.com/2443793?a=22372178",
            category: "Curso",
          },
          {
            title: "Descomplicando Energia Solar",
            description:
              "Curso completo para entender e implementar projetos de energia solar. Do básico ao avançado, com foco prático e aplicação real.",
            price: "297.00",
            installment: "12x de R$ 30,72",
            image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
            saleUrl: "https://go.hotmart.com/B102025019G",
            category: "Curso",
          },
          {
            title: "Como Lucrar com Laudo de Engenharia Elétrica",
            description:
              "Aprenda a elaborar laudos técnicos de engenharia elétrica e transforme esse conhecimento em uma fonte de renda lucrativa.",
            price: "49.90",
            installment: "7x de R$ 8,16",
            image: "https://ultratechsistemas.com.br/images/aterramento.webp",
            saleUrl: "https://go.hotmart.com/A102025721G",
            category: "Curso",
          },
          {
            title: "Contrato Energia Solar Visual Law",
            description:
              "Revitalize seu negócio solar com nossa plataforma de gestão integrada - muito mais que um simples CRM.",
            price: "120.00",
            installment: "12x de R$ 12,41",
            image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
            saleUrl: "https://pay.kiwify.com.br/A6yYNFy?afid=mjnkeIh8",
            category: "Curso",
          },
          {
            title:
              "Pack 3 em 1 Instalador Solar, Eletricista Predial/Residencial e Gestor de Obras",
            description:
              "Aprenda a instalar sistemas fotovoltaicos, realizar projetos elétricos prediais/residenciais e gerenciar obras com nosso pack completo e personalizado.",
            price: "47.99",
            installment: "5x de R$ 10,65",
            image: "https://ultratechsistemas.com.br/images/industrial.webp",
            saleUrl: "https://pay.kiwify.com.br/RhML5Du?afid=WftV9AsX",
            category: "Curso",
          },
          {
            title: "SPDA Instalação e Inspeção",
            description:
              "O curso SPDA Instalação e Inspeção foi desenvolvido para engenheiros, técnicos, projetistas, instaladores, inspetores e outros profissionais que desejam se especializar em sistemas de proteção contra descargas atmosféricas (SPDA).",
            price: "297.00",
            installment: "12x de R$ 32,55",
            image: "https://ultratechsistemas.com.br/images/aterramento.webp",
            saleUrl: "https://go.hotmart.com/X102262248N",
            category: "Curso",
          },
          {
            title: "Energia Solar",
            description:
              "Este programa abrangente oferece uma formação completa em sistemas fotovoltaicos, desde os princípios básicos da energia solar até o dimensionamento, instalação e manutenção de painéis solares.",
            price: "127.00",
            installment: "6x de R$ 23,83",
            image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
            saleUrl: "https://go.hotmart.com/F102025380M?dp=1",
            category: "Curso",
          },
        ]}
      />
    </div>
  );
}
