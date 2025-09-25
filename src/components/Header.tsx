"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import SmoothScrollLink from "./SmoothScrollLink";

interface HeaderProps {
  onOpenPricePopup: () => void;
}

export default function Header({ onOpenPricePopup }: HeaderProps) {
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
          <SmoothScrollLink to="#servicos-eletricos" className="hover:text-orange-400 transition">
            Engenharia Elétrica
          </SmoothScrollLink>
          <SmoothScrollLink to="#projetos" className="hover:text-orange-400 transition">
            Projetos
          </SmoothScrollLink>
          <SmoothScrollLink to="#valores" className="hover:text-orange-400 transition">
            Valores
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
