"use client";

import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle,
  Home as HomeIcon,
  Wrench,
  Users,
  Award,
  Leaf,
  BookOpen,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Header() {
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
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-2">
          <Image
            src="/Logo_ULTRATECH_HorizontalRGB.png"
            alt="Ultratech Sistemas"
            width={160}
            height={40}
            priority
          />
        </Link>

        {/* Menu Desktop */}
        <nav
          className={`hidden md:flex gap-8 font-medium ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
        >
          <Link href="#sobre" className="hover:text-orange-400 transition">Sobre</Link>
          <Link href="#servicos" className="hover:text-orange-400 transition">Serviços</Link>
          <Link href="#beneficios" className="hover:text-orange-400 transition">Benefícios</Link>
          <Link href="#como-funciona" className="hover:text-orange-400 transition">Como Funciona</Link>
          <Link href="#projetos" className="hover:text-orange-400 transition">Projetos</Link>
          <Link href="#diferenciais" className="hover:text-orange-400 transition">Diferenciais</Link>
          <Link href="#blog" className="hover:text-orange-400 transition">Blog</Link>
          <Link href="#formulario" className="hover:text-orange-400 transition">Contato</Link>
        </nav>

        {/* Botão CTA */}
        <div className="hidden md:block">
          <Link
            href="#formulario"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-orange-400 transition"
          >
            Solicitar Orçamento
          </Link>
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

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % slides.length),
      6000
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="font-sans">
      <Header />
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
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
            Transformamos energia em economia e sustentabilidade
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl">
            Engenharia especializada e consultoria personalizada para projetos
            solares e elétricos.
          </p>
          <Link
            href="#formulario"
            className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-orange-400 transition"
          >
            Solicite seu projeto agora
          </Link>
        </div>
      </section>

      {/* ===== 2. QUEM SOMOS ===== */}
      <section id="sobre" className="py-20 bg-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800">Quem Somos</h2>
          <p className="mt-6 text-gray-600">
            A <span className="font-semibold">Ultratech Sistemas</span> é uma
            empresa especializada em energia solar e elétrica, com valores de
            inovação, sustentabilidade e eficiência.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Equipe de engenheiros"
              width={300}
              height={200}
              className="rounded-lg shadow"
            />
            <Image
              src="/images/solEnergia.jpg"
              alt="Escritório Ultratech"
              width={300}
              height={200}
              className="rounded-lg shadow"
            />
          </div>
        </div>
      </section>

      {/* ===== 3. O QUE FAZEMOS ===== */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800">O que Fazemos</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-10">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md">
              <h3 className="font-semibold text-orange-600">
                Energia Solar Fotovoltaica
              </h3>
              <p className="mt-2 text-gray-600">
                Residencial, comercial e industrial, com máxima eficiência.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md">
              <h3 className="font-semibold text-orange-600">
                Projetos Elétricos
              </h3>
              <p className="mt-2 text-gray-600">
                Consultoria, adequação NR-10 e laudos técnicos.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md">
              <h3 className="font-semibold text-orange-600">
                Eficiência Energética
              </h3>
              <p className="mt-2 text-gray-600">
                Soluções de sustentabilidade e redução de custos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. BENEFÍCIOS ===== */}
      <section id="beneficios" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800">Benefícios da Energia Solar</h2>
        <div className="mt-12 grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          <div className="p-6 bg-green-50 rounded-lg shadow">
            <CheckCircle className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Redução de Custos</h3>
            <p className="text-gray-600">Economia de até 95% na conta de luz.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-lg shadow">
            <CheckCircle className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Retorno Garantido</h3>
            <p className="text-gray-600">Payback médio entre 3 a 5 anos.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-lg shadow">
            <CheckCircle className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Valorização</h3>
            <p className="text-gray-600">Imóvel mais atrativo e valorizado.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-lg shadow">
            <CheckCircle className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Sustentabilidade</h3>
            <p className="text-gray-600">
              Menor impacto ambiental, energia limpa.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 5. COMO FUNCIONA ===== */}
      <section id="como-funciona" className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Como Funciona</h2>
        <div className="mt-12 grid md:grid-cols-5 gap-6 max-w-6xl mx-auto px-6">
          <div>
            <HomeIcon className="w-10 h-10 text-orange-400 mx-auto" />
            <p className="mt-3 text-blue-600">Análise de Viabilidade</p>
          </div>
          <div>
            <Wrench className="w-10 h-10 text-orange-400 mx-auto" />
            <p className="mt-3 text-blue-600">Visita Técnica</p>
          </div>
          <div>
            <Users className="w-10 h-10 text-orange-400 mx-auto" />
            <p className="mt-3 text-blue-600">Projeto por Engenheiros</p>
          </div>
          <div>
            <CheckCircle className="w-10 h-10 text-orange-400 mx-auto" />
            <p className="mt-3 text-blue-600">Instalação e Homologação</p>
          </div>
          <div>
            <Leaf className="w-10 h-10 text-orange-400 mx-auto" />
            <p className="mt-3 text-blue-600">Acompanhamento</p>
          </div>
        </div>
      </section>

      {/* ===== 6. PROJETOS ===== */}
      <section id="projetos" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800">Projetos Realizados</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-gray-100 rounded-lg shadow overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1509395176047-4a66953fd231"
              alt="Residencial"
              width={400}
              height={250}
              className="object-cover w-full h-48"
            />
            <div className="p-4">
              <h3 className="font-semibold">Residencial</h3>
              <p className="text-sm text-gray-600">
                Economia de 80%. Potência: 5kWp.
              </p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg shadow overflow-hidden">
            <Image
              src="/images/solEnergia.jpg"
              alt="Comercial"
              width={400}
              height={250}
              className="object-cover w-full h-48"
            />
            <div className="p-4">
              <h3 className="font-semibold">Comercial</h3>
              <p className="text-sm text-gray-600">
                Redução de 70%. Potência: 20kWp.
              </p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg shadow overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="Industrial"
              width={400}
              height={250}
              className="object-cover w-full h-48"
            />
            <div className="p-4">
              <h3 className="font-semibold">Industrial</h3>
              <p className="text-sm text-gray-600">
                Economia de R$ 500 mil/ano. Potência: 100kWp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. DIFERENCIAIS ===== */}
      <section id="diferenciais" className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Nossos Diferenciais</h2>
        <div className="mt-12 grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <Award className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Engenheiros CREA</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <Users className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Atendimento Personalizado</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <Wrench className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Suporte Pós-Instalação</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <CheckCircle className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 font-semibold text-orange-400">Garantia de Performance</h3>
          </div>
        </div>
      </section>

      {/* ===== 8. BLOG ===== */}
      <section id="blog" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800">Conteúdo Educativo</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-gray-100 p-6 rounded-lg shadow">
            <BookOpen className="w-8 h-8 text-orange-400 mx-auto" />
            <h3 className="mt-4 font-semibold">Artigos</h3>
            <p className="text-gray-600 text-sm">
              Leia conteúdos sobre energia solar e sustentabilidade.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow">
            <BookOpen className="w-8 h-8 text-orange-400 mx-auto" />
            <h3 className="mt-4 font-semibold">Vídeos</h3>
            <p className="text-gray-600 text-sm">
              Explicações rápidas e visuais sobre projetos e economia.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow">
            <BookOpen className="w-8 h-8 text-orange-400 mx-auto" />
            <h3 className="mt-4 font-semibold">Checklist Gratuito</h3>
            <p className="text-gray-600 text-sm">
              O que considerar antes de investir em energia solar.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 9. CHAMADA FINAL ===== */}
      <section
        id="cta"
        className="py-20 bg-blue-600 text-white text-center relative"
      >
        <h2 className="text-3xl font-bold">
          Pronto para economizar na sua conta de luz?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Invista em sustentabilidade e transforme seu imóvel com energia solar.
        </p>
        <Link
          href="#formulario"
          className="mt-8 inline-block bg-white text-orange-400 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Solicite seu projeto gratuito
        </Link>
      </section>

      {/* ===== 10. FORMULÁRIO ===== */}
      <section id="formulario" className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Solicite seu Orçamento</h2>
        <form className="mt-10 max-w-2xl mx-auto grid gap-6 text-left">
          <input
            type="text"
            placeholder="Nome completo"
            className="p-3 border rounded text-gray-400"
          />
          <input
            type="email"
            placeholder="E-mail"
            className="p-3 border rounded text-gray-400"
          />
          <input
            type="tel"
            placeholder="Telefone"
            className="p-3 border rounded text-gray-400"
          />
          <select className="p-3 border rounded text-gray-400">
            <option>Tipo de Imóvel</option>
            <option>Residencial</option>
            <option>Comercial</option>
            <option>Industrial</option>
          </select>
          <input
            type="text"
            placeholder="Localização do Projeto"
            className="p-3 border rounded text-gray-400"
          />
          <input
            type="text"
            placeholder="Consumo médio (kWh ou R$)"
            className="p-3 border rounded text-gray-400"
          />
          <textarea
            placeholder="Mensagem"
            className="p-3 border rounded h-32 text-gray-400"
          />
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-orange-400 transition">
            Quero meu orçamento
          </button>
        </form>
      </section>

      {/* ===== 11. RODAPÉ ===== */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-semibold text-white">Contato</h3>
            <p className="flex items-center gap-2 mt-2">
              <Phone size={16} /> (54) 99999-9999
            </p>
            <p className="flex items-center gap-2 mt-2">
              <Mail size={16} /> contato@ultratechsistemas.com.br
            </p>
            <p className="flex items-center gap-2 mt-2">
              <MapPin size={16} /> Caxias do Sul - RS
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Mapa do Site</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li><Link href="#sobre">Sobre</Link></li>
              <li><Link href="#servicos">Serviços</Link></li>
              <li><Link href="#projetos">Projetos</Link></li>
              <li><Link href="#blog">Blog</Link></li>
              <li><Link href="#formulario">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Redes Sociais</h3>
            <p className="mt-2">[links para Instagram / LinkedIn / Facebook]</p>
          </div>
        </div>
        <div className="mt-10 text-center text-sm text-gray-500">
          © 2025 Ultratech Sistemas. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
