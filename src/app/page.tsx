"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useState, useEffect } from "react";
import Image from "next/image";
import SmoothScrollLink from "../components/SmoothScrollLink";
import { CheckCircle, Mail, Phone, MapPin, XCircle } from "lucide-react";
import { Instagram, Facebook } from "lucide-react";
import PopupAd from "../components/PopupAd";
import PriceTablePopup from "../components/PriceTablePopup";
import ScrollToTopButton from "../components/ScrollToTopButton";
import CourseCard1 from "../components/CourseCard1";
import CourseCard2 from "../components/CourseCard2";
import CourseCard3 from "../components/CourseCard3";
import PlanToggle from "../components/PlanToggle";
import PaymentMethods from "../components/PaymentMethods";

function Header({ onOpenPricePopup }: { onOpenPricePopup: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white dark:bg-[hsl(var(--bg))] shadow-md" : "bg-transparent"
      }`}
    >
      <nav
        className={`hidden md:flex gap-8 font-medium ${
          scrolled ? "text-gray-800 dark:text-[hsl(var(--fg))]" : "text-white"
        }`}
      ></nav>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <SmoothScrollLink to="#hero" className="flex items-center gap-2">
          <Image
            src="/images/Logo_ULTRATECH_HorizontalRGB.png"
            alt="Ultratech Sistemas"
            width={160}
            height={40}
            priority
            quality={90}
            sizes="160px"
          />
        </SmoothScrollLink>

        {/* Menu Desktop */}
        <nav
          className={`hidden md:flex gap-8 font-medium ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
        >
          <SmoothScrollLink to="#beneficios" className="hover:text-orange-400 transition">
            Benefícios
          </SmoothScrollLink>
          <SmoothScrollLink to="#servicos" className="hover:text-orange-400 transition">
            Serviços
          </SmoothScrollLink>
          <SmoothScrollLink to="#projetos" className="hover:text-orange-400 transition">
            Projetos
          </SmoothScrollLink>
          <SmoothScrollLink to="#sobre" className="hover:text-orange-400 transition">
            Sobre
          </SmoothScrollLink>
          <SmoothScrollLink to="#cursos" className="hover:text-orange-400 transition">
            Cursos
          </SmoothScrollLink>
          <SmoothScrollLink to="#planos" className="hover:text-orange-400 transition">
            Planos
          </SmoothScrollLink>
          <SmoothScrollLink to="#formulario" className="hover:text-orange-400 transition">
            Contato
          </SmoothScrollLink>
        </nav>

        {/* Botão CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenPricePopup}
            className="px-4 py-2 rounded-lg shadow transition cursor-pointer
               bg-[hsl(var(--brand-600))] text-[hsl(var(--brand-fg))]
               hover:bg-[hsl(var(--brand-600))]
               focus-visible:outline-none focus-visible:ring-2
               focus-visible:ring-[hsl(var(--brand))] focus-visible:ring-offset-2"
          >
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const slides = [
    { id: 1, url: "/images/hero1.png", alt: "Painéis solares" },
    { id: 2, url: "/images/hero2.png", alt: "Mulheres energia solar" },
    { id: 3, url: "/images/hero3.png", alt: "Equipe de engenharia" },
  ];
  const [current, setCurrent] = useState(0);
  const [isAnnual, setIsAnnual] = useState(false);
  const [isPricePopupOpen, setIsPricePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handlePlanToggle = (annual: boolean) => {
    setIsAnnual(annual);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        empresa: formData.get("empresa"),
        telefone: formData.get("telefone"),
        responsavel: formData.get("responsavel"),
        cargo: formData.get("cargo"),
        email: formData.get("email"),
        cpfCnpj: formData.get("CPF"),
        cidade: formData.get("cidade"),
        estado: formData.get("estado"),
        tipoCliente: formData.get("tipoCliente"),
        tipoServico: formData.get("tipoServico"),
        potencia: formData.get("potencia"),
        concessionaria: formData.get("concessionaria"),
        descricaoProjeto: formData.get("descricaoProjeto"),
        lgpd: formData.get("lgpd") === "on",
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitMessage({ type: "success", text: result.message });
        // Limpa o formulário
        e.currentTarget.reset();
      } else {
        setSubmitMessage({ type: "error", text: result.error || "Erro ao enviar solicitação" });
      }
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      setSubmitMessage({ type: "error", text: "Erro de conexão. Tente novamente." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculatePrice = (monthlyPrice: number) => {
    if (isAnnual) {
      const annualPrice = monthlyPrice * 12;
      const discount = annualPrice * 0.1; // 10% desconto
      return Math.round(annualPrice - discount);
    }
    return monthlyPrice;
  };

  const getPriceDisplay = (monthlyPrice: number) => {
    if (isAnnual) {
      const annualPrice = calculatePrice(monthlyPrice);
      return {
        price: `R$ ${annualPrice.toLocaleString("pt-BR")}`,
        period: "/ano",
        original: `R$ ${(monthlyPrice * 12).toLocaleString("pt-BR")}`,
        savings: `Economia de R$ ${Math.round(monthlyPrice * 12 * 0.1).toLocaleString("pt-BR")}`,
      };
    }
    return {
      price: `R$ ${monthlyPrice.toLocaleString("pt-BR")}`,
      period: "/mês",
      original: null,
      savings: null,
    };
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Verificação de ambiente para carregar Analytics e SpeedInsights apenas em produção
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <div className="font-sans">
      <Header onOpenPricePopup={() => setIsPricePopupOpen(true)} />
      {/* ===== 1. HERO SECTION ===== */}
      <section className="relative h-screen w-full overflow-hidden" id="hero">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.url}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
              quality={85}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            Engenharia especializada em projetos de energia solar e elétrica para integradores e
            empresas do setor
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida
            para aumentar a eficiência e a segurança dos seus projetos.
          </p>

          {/* CTAs específicos para diferentes públicos */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsPricePopupOpen(true)}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg shadow
             hover:bg-orange-700 font-semibold
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer"
            >
              Para Instaladores
            </button>
            <button
              onClick={() => setIsPricePopupOpen(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg shadow
              hover:bg-green-700 font-semibold
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-green-500 focus-visible:ring-offset-2 transition cursor-pointer"
            >
              Para Empresas
            </button>
          </div>

          {/* Indicadores de confiança */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>CREA Ativo</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>ART Disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Homologação Garantida</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Suporte Técnico</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. BENEFÍCIOS / DIFERENCIAIS ===== */}
      <section id="beneficios" className="py-20 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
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

      {/* ===== 3. SERVIÇOS B2B ===== */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Nossos Serviços</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Soluções técnicas especializadas para diferentes perfis de clientes no setor energético.
          </p>

          {/* Para Empresas */}
          <div className="mb-16">
            <div className="bg-blue-700 text-white p-6 rounded-t-lg">
              <h3 className="text-2xl font-bold mb-2">🏢 Para Empresas</h3>
              <p className="text-white">Soluções completas para empresas do setor energético</p>
            </div>
            <div className="bg-white p-8 rounded-b-lg shadow-lg">
              <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="p-6 border-l-4 border-blue-600">
                  <h4 className="font-semibold text-blue-800 text-lg mb-3">
                    Projetos de Usinas Fotovoltaicas
                  </h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Dimensionamento técnico</li>
                    <li>• Análise de viabilidade</li>
                    <li>• Projeto executivo completo</li>
                    <li>• Homologação ANEEL</li>
                  </ul>
                </div>
                <div className="p-6 border-l-4 border-orange-500">
                  <h4 className="font-semibold text-orange-700 text-lg mb-3">
                    Eficiência Energética
                  </h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Auditoria energética</li>
                    <li>• Redução de custos</li>
                    <li>• Otimização de sistemas</li>
                    <li>• Monitoramento de performance</li>
                    <li>• Termografia</li>
                  </ul>
                </div>
                <div className="p-6 border-l-4 border-green-500">
                  <h4 className="font-semibold text-green-700 text-lg mb-3">Engenharia Elétrica</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Projetos industriais</li>
                    <li>• Instalações prediais</li>
                    <li>• Laudos técnicos</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Para Instaladores */}
          <div>
            <div className="p-6 rounded-t-lg bg-orange-600 text-white">
              <h3 className="text-2xl font-bold mb-2">🔧 Para Instaladores</h3>
              <p className="text-orange-100">Suporte técnico especializado para profissionais</p>
            </div>
            <div className="bg-white p-8 rounded-b-lg shadow-lg">
              <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="p-6 border-l-4 border-orange-500">
                  <h4 className="font-semibold text-[hsl(var(--brand-700))] text-lg mb-3">
                    Projetos e ART
                  </h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Projetos sob demanda</li>
                    <li>• Emissão de ART</li>
                    <li>• Documentação técnica</li>
                    <li>• Aprovação CREA</li>
                  </ul>
                </div>
                <div className="p-6 border-l-4 border-blue-600">
                  <h4 className="font-semibold text-blue-600 text-lg mb-3">Homologação</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Processo junto à concessionária</li>
                    <li>• Documentação completa</li>
                    <li>• Acompanhamento de status</li>
                    <li>• Resolução de pendências</li>
                  </ul>
                </div>
                <div className="p-6 border-l-4 border-green-500">
                  <h4 className="font-semibold text-green-700 text-lg mb-3">Suporte Técnico</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>• Consultoria especializada</li>
                    <li>• Resolução de problemas</li>
                    <li>• Treinamento técnico</li>
                    <li>• Acompanhamento pós-instalação</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. CASOS DE SUCESSO ===== */}
      <section id="projetos" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Casos de Sucesso</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Projetos realizados com excelência técnica e agilidade na homologação.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-4">🏭</div>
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

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-4">🏢</div>
            <h3 className="font-semibold text-orange-600 text-lg mb-2">Comercial</h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>65kWp homologado em 20 dias</strong>
              <br />
              Caxias do Sul/RS
            </p>
            <div className="text-xs text-gray-500">
              ✓ Eficiência energética otimizada
              <br />
              ✓ Homologação CEEE Equatorial
              <br />✓ Suporte técnico contínuo
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-4">🏠</div>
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
        </div>

        <div className="mt-12 bg-gray-50 p-8 rounded-lg max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Nossos Números</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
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
        </div>
      </section>

      {/* ===== 5. QUEM SOMOS ===== */}
      <section id="sobre" className="py-20 bg-gray-50 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quem Somos</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            A <span className="font-semibold text-blue-600">Ultratech Sistemas</span> é uma empresa
            de engenharia especializada em energia solar e elétrica, focada em
            <span className="font-semibold"> integradores e empresas do setor energético</span>. Com
            mais de 5 anos de experiência, oferecemos consultoria técnica, ART, homologação junto às
            concessionárias e soluções sob medida para aumentar a eficiência e segurança dos seus
            projetos.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">🎓</div>
              <h3 className="font-semibold text-blue-600 mb-2">Experiência Técnica</h3>
              <p className="text-sm text-gray-600">
                Engenheiros registrados no CREA com especialização em energia solar e elétrica.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="font-semibold text-orange-600 mb-2">Agilidade</h3>
              <p className="text-sm text-gray-600">
                Processos otimizados para homologação rápida e emissão de ART em até 24h.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">🤝</div>
              <h3 className="font-semibold text-green-600 mb-2">Parceria</h3>
              <p className="text-sm text-gray-600">
                Relacionamento de longo prazo com instaladores e empresas do setor.
              </p>
            </div>
          </div>

          <div className="flex justify-center w-full max-w-3xl mx-auto">
            <div className="w-full aspect-video rounded-lg shadow overflow-hidden">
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

      {/* ===== 6. CURSOS ULTRA TECH ===== */}
      <section id="cursos" className="py-20 bg-white dark:bg-gray-800 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Cursos Ultratech Sistemas
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Capacitação técnica especializada para profissionais do setor de energia solar e
            engenharia elétrica.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Curso 1 - Descomplicando Energia Solar */}
            <CourseCard1 />

            {/* Curso 2 - Como Lucrar com Laudo de Engenharia Elétrica */}
            <CourseCard2 />

            {/* Curso 3 - Treinamento de Vendas de Energia Solar */}
            <CourseCard3 />
          </div>

          {/* CTA para cursos */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white">
            <h3 className="text-2xl font-bold mb-4">Transforme sua Carreira Profissional</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Invista em conhecimento técnico especializado e se destaque no mercado de energia
              solar. Nossos cursos são ministrados por engenheiros experientes e incluem
              certificados válidos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <SmoothScrollLink
                to="#formulario"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Solicitar Informações
              </SmoothScrollLink>
              <a
                href="https://wa.me/5554999961487?text=Olá! Gostaria de saber mais sobre os cursos da Ultratech Sistemas."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                📱 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. PLANOS DE PROJETOS ===== */}
      <section id="planos" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Planos de Projetos Ultratech
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Escolha o plano ideal para sua empresa e maximize sua produtividade com nossos
              serviços de engenharia especializados.
            </p>
          </div>

          <PlanToggle onToggle={handlePlanToggle} />

          <div className="grid md:grid-cols-3 gap-8">
            {/* Plano Ultra */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Ultra</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Para iniciantes / baixo volume
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {getPriceDisplay(690).price}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {getPriceDisplay(690).period}
                </div>
                {getPriceDisplay(690).original && (
                  <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                    {getPriceDisplay(690).original}
                  </div>
                )}
                {getPriceDisplay(690).savings && (
                  <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                    {getPriceDisplay(690).savings}
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    2 projetos/mês incluídos (≤ 7,5 kW)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 449 cada</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">SLA: até 5 dias úteis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">1 revisão por projeto</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    Suporte: horário comercial
                  </span>
                </div>
              </div>

              <a
                href="https://pay.hotmart.com/C102026628E?off=03w33b8a"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
              >
                Escolher Ultra
              </a>
            </div>

            {/* Plano Power - Recomendado */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 relative border-2 border-orange-500 transform scale-105">
              {/* Badge Mais Vendido */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                  🏆 MAIS VENDIDO
                </div>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Power</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Para parceiros com fluxo constante
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                  {getPriceDisplay(1990).price}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {getPriceDisplay(1990).period}
                </div>
                {getPriceDisplay(1990).original && (
                  <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                    {getPriceDisplay(1990).original}
                  </div>
                )}
                {getPriceDisplay(1990).savings && (
                  <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                    {getPriceDisplay(1990).savings}
                  </div>
                )}
                {!isAnnual && (
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Economia de ~20%
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    5 projetos/mês incluídos (≤ 7,5 kW)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 399 cada</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">SLA: até 72h úteis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">2 revisões por projeto</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    Suporte prioritário + painel
                  </span>
                </div>
              </div>

              <a
                href="https://pay.hotmart.com/C102026628E?off=sbg2izyy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
              >
                Escolher Power
              </a>
            </div>

            {/* Plano UltraPower */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  UltraPower
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Para alto volume / urgência
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {getPriceDisplay(4990).price}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {getPriceDisplay(4990).period}
                </div>
                {getPriceDisplay(4990).original && (
                  <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                    {getPriceDisplay(4990).original}
                  </div>
                )}
                {getPriceDisplay(4990).savings && (
                  <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                    {getPriceDisplay(4990).savings}
                  </div>
                )}
                {!isAnnual && (
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Economia de ~17%
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    12 projetos/mês incluídos (≤ 7,5 kW)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 349 cada</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">SLA: 24-48h úteis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Revisões ilimitadas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Engenheiro dedicado</span>
                </div>
              </div>

              <a
                href="https://pay.hotmart.com/C102026628E?off=zw8w6d2o"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
              >
                Escolher UltraPower
              </a>
            </div>
          </div>

          {/* Modalidades de Pagamento */}
          <div className="mt-12">
            <PaymentMethods />
          </div>

          {/* Regras Gerais */}
          <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              Regras Gerais dos Planos
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-300">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Rollover:</strong> até 50% da franquia acumulável por 30 dias
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Sem fidelidade:</strong> cancelamento com aviso de 30 dias
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Excedente de potência:</strong> R$ 80/kWp acima de 7,5 kW
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>ART e homologação:</strong> conforme escopo padrão Ultratech
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Anual:</strong> 2 meses grátis (paga 10)
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Suporte:</strong> WhatsApp, e-mail e painel exclusivo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">Comece Agora com Ultratech</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Escolha seu plano e transforme sua produtividade em projetos de energia solar. Nossa
                equipe de engenheiros especializados está pronta para acelerar seus resultados.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsPricePopupOpen(true)}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Solicitar Proposta
                </button>
                <a
                  href="https://wa.me/5554999961487?text=Olá! Gostaria de conhecer os planos de projetos da Ultratech Sistemas."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  📱 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. DEPOIMENTOS ===== */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">O que Nossos Clientes Dizem</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Depoimentos de integradores e empresas que confiam na nossa expertise técnica.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 italic mb-4">
              &quotA Ultratech nos ajudou a homologar 15 projetos em apenas 2 meses. A agilidade e
              qualidade técnica são impressionantes.&quot
            </p>
            <div className="text-sm">
              <div className="font-semibold text-blue-600">João Silva</div>
              <div className="text-gray-500">Integradora Solar RS</div>
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 italic mb-4">
              &quotExcelente suporte técnico! Nosso projeto de 25kWp foi aprovado em tempo recorde.
              Recomendo para qualquer integrador.&quot
            </p>
            <div className="text-sm">
              <div className="font-semibold text-blue-600">Bruno</div>
              <div className="text-gray-500">VWM Energia Solar</div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 italic mb-4">
              &quotProfissionais qualificados e processos bem estruturados. Nossa empresa economizou
              muito tempo e dinheiro.&quot
            </p>
            <div className="text-sm">
              <div className="font-semibold text-blue-600">Lucio</div>
              <div className="text-gray-500">Fronteira Sul Energia</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. CHAMADA FINAL ===== */}
      <section id="cta" className="py-20 bg-blue-600 text-white text-center relative">
        <h2 className="text-3xl font-bold">
          Pronto para otimizar seus projetos com engenharia especializada?
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg">
          Conte com nossa consultoria técnica, ART, homologação e soluções sob medida para aumentar
          a eficiência e segurança dos seus projetos de energia solar e elétrica.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setIsPricePopupOpen(true)}
            className="bg-orange-600 text-white px-6 py-3 rounded-lg shadow
             hover:bg-orange-700 font-semibold
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Para Integradores
          </button>
          <button
            onClick={() => setIsPricePopupOpen(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg shadow
              hover:bg-green-700 font-semibold
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-green-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Para Empresas
          </button>
        </div>
      </section>

      {/* ===== 8. FORMULÁRIO ===== */}
      <section id="formulario" className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Solicite sua Consultoria</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Preencha o formulário e nossa equipe técnica entrará em contato para entender suas
          necessidades.
        </p>

        <div className="mt-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Formulário B2B / Integradores */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Formulário de Contato - Ultratech Sistemas
            </h3>

            <form onSubmit={handleFormSubmit} className="grid gap-6 text-left">
              {/* Linha 1 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Empresa / Integrador *
                  </label>
                  <input
                    id="empresa"
                    type="text"
                    name="empresa"
                    placeholder="Digite o nome da empresa ou integrador"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="telefone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Telefone *
                  </label>
                  <input
                    id="telefone"
                    type="tel"
                    name="telefone"
                    placeholder="(XX) XXXXX-XXXX"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>

              {/* Linha 2 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="responsavel"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Nome do Responsável Técnico *
                  </label>
                  <input
                    id="responsavel"
                    type="text"
                    name="responsavel"
                    placeholder="Digite o nome do responsável técnico"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="cargo" className="block text-sm font-medium text-gray-700 mb-2">
                    Cargo / Função do Responsável *
                  </label>
                  <input
                    id="cargo"
                    type="text"
                    name="cargo"
                    placeholder="Ex: Instalador, Proprietário, diretor, etc."
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>
              {/* Linha 3 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail de Contato *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    onInvalid={(e) =>
                      e.currentTarget.setCustomValidity("Por favor, insira um e-mail válido.")
                    }
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="cpf-cnpj"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    CPF ou CNPJ *
                  </label>
                  <input
                    id="cpf-cnpj"
                    type="text"
                    name="CPF"
                    placeholder="000.000.000-00 ou 00.000.000/0000-00"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>

              {/* Linha 4 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cidade" className="block text-sm font-medium text-gray-700 mb-2">
                    Cidade *
                  </label>
                  <input
                    id="cidade"
                    type="text"
                    name="cidade"
                    placeholder="Ex: Caxias do Sul"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-2">
                    Estado *
                  </label>
                  <select
                    id="estado"
                    name="estado"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="estado-help"
                  >
                    <option value="" disabled>
                      Selecione o estado
                    </option>
                    <option value="AC">Acre (AC)</option>
                    <option value="AL">Alagoas (AL)</option>
                    <option value="AP">Amapá (AP)</option>
                    <option value="AM">Amazonas (AM)</option>
                    <option value="BA">Bahia (BA)</option>
                    <option value="CE">Ceará (CE)</option>
                    <option value="DF">Distrito Federal (DF)</option>
                    <option value="ES">Espírito Santo (ES)</option>
                    <option value="GO">Goiás (GO)</option>
                    <option value="MA">Maranhão (MA)</option>
                    <option value="MT">Mato Grosso (MT)</option>
                    <option value="MS">Mato Grosso do Sul (MS)</option>
                    <option value="MG">Minas Gerais (MG)</option>
                    <option value="PA">Pará (PA)</option>
                    <option value="PB">Paraíba (PB)</option>
                    <option value="PR">Paraná (PR)</option>
                    <option value="PE">Pernambuco (PE)</option>
                    <option value="PI">Piauí (PI)</option>
                    <option value="RJ">Rio de Janeiro (RJ)</option>
                    <option value="RN">Rio Grande do Norte (RN)</option>
                    <option value="RS">Rio Grande do Sul (RS)</option>
                    <option value="RO">Rondônia (RO)</option>
                    <option value="RR">Roraima (RR)</option>
                    <option value="SC">Santa Catarina (SC)</option>
                    <option value="SP">São Paulo (SP)</option>
                    <option value="SE">Sergipe (SE)</option>
                    <option value="TO">Tocantins (TO)</option>
                  </select>
                  <p id="estado-help" className="mt-1 text-xs text-gray-500">
                    Selecione o estado onde está localizado o projeto
                  </p>
                </div>
              </div>

              {/* Linha 5 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tipoCliente"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tipo de Cliente *
                  </label>
                  <select
                    id="tipoCliente"
                    name="tipoCliente"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="tipoCliente-help"
                  >
                    <option value="" disabled>
                      Selecione o tipo de cliente
                    </option>
                    <option value="empresa">Empresa</option>
                    <option value="integrador">Integrador</option>
                    <option value="integrador">Instalador</option>
                  </select>
                  <p id="tipoCliente-help" className="mt-1 text-xs text-gray-500">
                    Selecione se você representa uma empresa ou é um integrador/instalador
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="tipoServico"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tipo de Serviço Necessário *
                  </label>
                  <select
                    id="tipoServico"
                    name="tipoServico"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="tipoServico-help"
                  >
                    <option value="" disabled>
                      Selecione o serviço necessário
                    </option>
                    <option value="projeto-art">Projeto fotovoltaico com ART</option>
                    <option value="homologacao">Homologação junto à concessionária</option>
                    <option value="consultoria">Consultoria técnica em engenharia elétrica</option>
                    <option value="outro">Outro</option>
                  </select>
                  <p id="tipoServico-help" className="mt-1 text-xs text-gray-500">
                    Escolha o tipo de serviço que você precisa
                  </p>
                </div>
              </div>

              {/* Linha 6 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="potencia"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Potência Estimada do Sistema (kWp)
                  </label>
                  <input
                    id="potencia"
                    type="number"
                    name="potencia"
                    inputMode="decimal"
                    step="0.1"
                    min="0"
                    placeholder="Ex: 10.5"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    aria-describedby="potencia-help"
                  />
                  <p id="potencia-help" className="mt-1 text-xs text-gray-500">
                    Informe a potência estimada em quilowatts pico (opcional)
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="concessionaria"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Concessionária de Energia
                  </label>
                  <input
                    id="concessionaria"
                    type="text"
                    name="concessionaria"
                    placeholder="Ex: RGE, CEEE, CPFL"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    aria-describedby="concessionaria-help"
                  />
                  <p id="concessionaria-help" className="mt-1 text-xs text-gray-500">
                    Informe a concessionária de energia da região (opcional)
                  </p>
                </div>
              </div>

              {/* Linha 7 */}
              <div>
                <label
                  htmlFor="descricaoProjeto"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descrição do Projeto *
                </label>
                <textarea
                  id="descricaoProjeto"
                  name="descricaoProjeto"
                  placeholder="Descreva os detalhes técnicos e necessidades específicas do seu projeto..."
                  className="p-3 border rounded h-28 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full resize-vertical"
                  required
                  aria-describedby="descricaoProjeto-help"
                />
                <p id="descricaoProjeto-help" className="mt-1 text-xs text-gray-500">
                  Forneça o máximo de detalhes sobre seu projeto para melhor atendimento
                </p>
              </div>

              {/* Linha 8 */}
              <div>
                <label htmlFor="anexos" className="block text-sm font-medium text-gray-800">
                  Anexos
                </label>
                <input
                  id="anexos"
                  name="anexos"
                  type="file"
                  accept=".pdf,.dwg,.doc,.docx"
                  className="mt-1 p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  aria-describedby="anexos-help"
                  multiple
                />
                <p id="anexos-help" className="mt-1 text-sm text-muted-fg">
                  Formatos permitidos: PDF, DWG, DOC, DOCX.
                </p>
              </div>

              {/* Consentimento LGPD */}
              <label htmlFor="lgpd" className="inline-flex items-start gap-2">
                <input
                  id="lgpd"
                  name="lgpd"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 rounded bg-white border border-black
             dark:border-white accent-blue-600
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                />

                <span className="text-gray-600">
                  Autorizo a Ultratech Sistemas a utilizar meus dados para contato e elaboração de
                  proposta. Li e aceito a{" "}
                  <a
                    href="/politica-privacidade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline"
                  >
                    Política de Privacidade
                  </a>
                  .
                </span>
              </label>

              {/* Mensagem de Feedback */}
              {submitMessage && (
                <div
                  className={`p-4 rounded-lg ${
                    submitMessage.type === "success"
                      ? "bg-green-50 border border-green-200 text-green-800"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {submitMessage.type === "success" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span className="font-medium">{submitMessage.text}</span>
                  </div>
                </div>
              )}

              {/* Botão */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-3 rounded-lg font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition ${
                  isSubmitting
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-blue-700 text-white hover:bg-blue-800"
                }`}
              >
                {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
              </button>
            </form>
          </div>

          {/* WhatsApp e Contato Direto */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Contato Direto</h3>

            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl mb-4">📱</div>
                <h4 className="font-semibold text-green-700 mb-2">WhatsApp</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Fale diretamente com nossa equipe técnica
                </p>
                <a
                  href="https://wa.me/5554999961487?text=Olá! Gostaria de solicitar uma consultoria técnica para projeto de energia solar."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold cursor-pointer"
                >
                  Conversar no WhatsApp
                </a>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-semibold text-blue-600 mb-4">Informações de Contato</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>(54) 99961-4879</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>ultratechsistemas@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>Caxias do Sul - RS</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-blue-800 mb-2">⚡ Resposta Rápida</h5>
                <p className="text-sm text-blue-700">
                  Nossa equipe responde em até 30 minutos durante o horário comercial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 11. RODAPÉ ===== */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-semibold text-white">Contato</h3>
            <p className="flex items-center gap-2 mt-2">
              <Phone size={16} /> (54) 99961-4879
            </p>
            <p className="flex items-center gap-2 mt-2">
              <Mail size={16} /> ultratechsistemas@gmail.com
            </p>
            <p className="flex items-center gap-2 mt-2">
              <MapPin size={16} /> Caxias do Sul - RS
            </p>
            <div className="mt-3">
              <h4 className="font-medium text-white text-sm mb-1">Horário de Atendimento</h4>
              <p className="text-gray-300 text-sm">Segunda a Sexta: 09:00 - 18:00</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white">Mapa do Site</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <SmoothScrollLink to="#sobre">Sobre</SmoothScrollLink>
              </li>
              <li>
                <SmoothScrollLink to="#servicos">Serviços</SmoothScrollLink>
              </li>
              <li>
                <SmoothScrollLink to="#beneficios">Benefícios</SmoothScrollLink>
              </li>
              <li>
                <SmoothScrollLink to="#projetos">Projetos</SmoothScrollLink>
              </li>
              <li>
                <SmoothScrollLink to="#formulario">Contato</SmoothScrollLink>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Redes Sociais</h3>
            <div className="mt-2 space-y-2">
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-white" aria-hidden="true" strokeWidth={2} />
                <a
                  href="https://www.instagram.com/ultratechsistemas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white hover:text-orange-300"
                >
                  Instagram
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Facebook className="w-4 h-4 text-white" aria-hidden="true" strokeWidth={2} />
                <a
                  href="https://www.facebook.com/ultratechsistemas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white hover:text-orange-300"
                >
                  Facebook
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center text-sm text-gray-400">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
            <a
              href="/politica-privacidade"
              className="text-gray-400 hover:text-white transition-colors underline"
            >
              Política de Privacidade
            </a>
            <span className="hidden sm:inline">•</span>
            <a
              href="/termos-uso"
              className="text-gray-400 hover:text-white transition-colors underline"
            >
              Termos de Uso
            </a>
            <span className="hidden sm:inline">•</span>
            <span className="text-gray-400">LGPD | GDPR Compliant</span>
          </div>
          <p>© {new Date().getFullYear()} Ultratech Sistemas. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Analytics e SpeedInsights - apenas em produção */}
      {isProduction && <Analytics />}
      {isProduction && <SpeedInsights />}

      {/* Popup Ad */}
      <PopupAd />

      {/* Price Table Popup */}
      <PriceTablePopup isOpen={isPricePopupOpen} onClose={() => setIsPricePopupOpen(false)} />

      {/* Scroll to Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
