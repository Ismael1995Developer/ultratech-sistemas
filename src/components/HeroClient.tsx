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

  return (
    <section className="relative h-screen w-full overflow-hidden" id="hero">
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

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
          Engenharia especializada em projetos de{" "}
          <span className="text-gradient-brand">energia solar e elétrica</span> para integradores e
          empresas do setor
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
          Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para
          aumentar a eficiência e a segurança dos seus projetos.
        </p>

        {/* Hierarquia de CTA: ação primária (planos/preços) + canal direto
            (WhatsApp) — antes eram dois botões iguais abrindo o mesmo popup,
            sem diferenciação de intenção. */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onOpenPricePopup}
            className="btn-depth bg-orange-600 text-white px-8 py-4 rounded-lg
             hover:bg-orange-700 font-bold text-lg
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 cursor-pointer"
          >
            Ver planos e preços
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-depth inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white px-8 py-4 rounded-lg
              hover:bg-white/10 font-semibold text-lg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-white focus-visible:ring-offset-2"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Falar com um engenheiro
          </a>
        </div>

        {/* Indicadores de confiança — pills glassmorphism */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 text-sm text-gray-100">
          {TRUST_BADGES.map((badge) => (
            <div key={badge} className="glass flex items-center gap-2 rounded-full px-4 py-2">
              <CheckCircle className="w-4 h-4 text-green-400" aria-hidden="true" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Indicador de scroll — convite sutil pra rolar (só desktop). */}
      <a
        href="#beneficios"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 hover:text-white md:block"
      >
        <ChevronDown className="animate-float-bounce h-8 w-8" aria-hidden="true" />
      </a>
    </section>
  );
}
