"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle, ChevronDown, MessageCircle } from "lucide-react";

interface HeroClientProps {
  onOpenPricePopup: () => void;
}

const WHATSAPP_URL =
  "https://wa.me/5554991492210?text=" +
  encodeURIComponent("Olá! Gostaria de falar com um engenheiro sobre um projeto.");

const TRUST_BADGES = ["CREA Ativo", "ART Disponível", "Homologação Garantida", "Suporte Técnico"];

export default function HeroClient({ onOpenPricePopup }: HeroClientProps) {
  const slides = [
    { id: 1, url: "/images/hero1.webp", alt: "Painéis solares" },
    { id: 2, url: "/images/hero2.webp", alt: "Mulheres energia solar" },
    { id: 3, url: "/images/hero3.webp", alt: "Equipe de engenharia" },
  ];

  const [current, setCurrent] = useState(0);
  // Só o primeiro slide entra no HTML inicial — os outros dois (tela cheia,
  // ~100KB) ficavam com opacity:0 mas carregavam junto e competiam com o LCP.
  // Eles montam alguns segundos depois, antes da primeira troca (6s).
  const [restLoaded, setRestLoaded] = useState(false);

  useEffect(() => {
    const warmup = setTimeout(() => setRestLoaded(true), 3000);
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 6000);
    return () => {
      clearTimeout(warmup);
      clearInterval(timer);
    };
  }, [slides.length]);

  // min-h em svh (não h-screen fixo): em notebook baixo o conteúdo nunca fica
  // espremido/cortado, e no celular a barra do navegador não come o rodapé.
  return (
    <section className="relative flex min-h-[100svh] w-full overflow-hidden" id="hero">
      {slides.map((slide, index) => {
        if (index > 0 && !restLoaded) return null;
        return (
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
              quality={75}
              sizes="100vw"
            />
            {/* Gradiente vertical (em vez de véu chapado): mais contraste no
                texto central sem escurecer demais o topo da foto. */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-black/35" />
          </div>
        );
      })}

      {/* pt compensa o header fixo; o título para em 52px (antes 60px em 4
          linhas num 1366×768, empurrando CTA e selos pra fora da dobra). */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
        <h1 className="max-w-5xl text-[2rem] leading-[1.15] font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem]">
          Engenharia especializada em projetos de{" "}
          <span className="text-gradient-brand">energia solar e elétrica</span> para integradores e
          empresas do setor
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-gray-200 lg:text-lg">
          Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para
          aumentar a eficiência e a segurança dos seus projetos.
        </p>

        {/* Hierarquia de CTA: ação primária (planos/preços) + canal direto
            (WhatsApp) — antes eram dois botões iguais abrindo o mesmo popup,
            sem diferenciação de intenção. */}
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <button
            onClick={onOpenPricePopup}
            className="btn-depth bg-orange-600 text-white px-7 py-3.5 rounded-lg
             hover:bg-orange-700 font-bold text-base lg:text-lg
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 cursor-pointer"
          >
            Ver planos e preços
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-depth inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white px-7 py-3.5 rounded-lg
              hover:bg-white/10 font-semibold text-base lg:text-lg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-white focus-visible:ring-offset-2"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Falar com um engenheiro
          </a>
        </div>

        {/* Indicadores de confiança — pills glassmorphism */}
        <ul className="mt-8 flex flex-wrap justify-center gap-2 text-xs text-gray-100 sm:gap-3 sm:text-sm lg:mt-10">
          {TRUST_BADGES.map((badge) => (
            <li
              key={badge}
              className="glass flex items-center gap-2 rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
            >
              <CheckCircle className="w-4 h-4 text-green-400" aria-hidden="true" />
              <span>{badge}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Indicador de scroll — convite sutil pra rolar (só desktop). */}
      <a
        href="#beneficios"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 hover:text-white md:block"
      >
        <ChevronDown className="animate-float-bounce h-7 w-7" aria-hidden="true" />
      </a>
    </section>
  );
}
