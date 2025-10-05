"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

interface HeroClientProps {
  onOpenPricePopup: () => void;
}

export default function HeroClient({ onOpenPricePopup }: HeroClientProps) {
  const slides = [
    { id: 1, url: "/images/hero1.webp", alt: "Painéis solares" },
    { id: 2, url: "/images/hero2.webp", alt: "Mulheres energia solar" },
    { id: 3, url: "/images/hero3.webp", alt: "Equipe de engenharia" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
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
          Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para
          aumentar a eficiência e a segurança dos seus projetos.
        </p>

        {/* CTAs específicos para diferentes públicos */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onOpenPricePopup}
            className="bg-orange-600 text-white px-6 py-3 rounded-lg shadow
             hover:bg-orange-700 font-semibold
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Para Instaladores
          </button>
          <button
            onClick={onOpenPricePopup}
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
  );
}
