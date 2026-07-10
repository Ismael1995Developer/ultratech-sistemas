"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle, MessageCircle } from "lucide-react";
import Scene3DCanvas from "./three/Scene3DCanvas";

interface HeroClientProps {
  onOpenPricePopup: () => void;
}

const WHATSAPP_URL =
  "https://wa.me/5554991492210?text=" +
  encodeURIComponent("Olá! Gostaria de falar com um engenheiro sobre um projeto.");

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
            <div className="absolute inset-0 bg-black/50" />
          </div>
        );
      })}

      {/* Orbe 3D decorativo — só monta depois do mesmo gate de 3s que já
          protege o LCP das fotos (restLoaded), e só em telas largas (lg+)
          pra nunca disputar espaço com o título centralizado. */}
      {restLoaded && (
        <div className="absolute right-6 top-1/2 z-[5] hidden -translate-y-1/2 lg:block xl:right-16">
          <Scene3DCanvas color="#FF7A1A" shape="icosahedron" className="h-56 w-56 opacity-80" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
          Engenharia especializada em projetos de energia solar e elétrica para integradores e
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
            className="bg-orange-600 text-white px-8 py-4 rounded-lg shadow-lg
             hover:bg-orange-700 font-bold text-lg
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Ver planos e preços
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white px-8 py-4 rounded-lg
              hover:bg-white/10 font-semibold text-lg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-white focus-visible:ring-offset-2 transition"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Falar com um engenheiro
          </a>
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
  );
}
