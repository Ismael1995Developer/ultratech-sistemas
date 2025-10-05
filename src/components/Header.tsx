"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothScrollLink from "./SmoothScrollLink";

interface HeaderProps {
  onOpenPricePopup: () => void;
}

export default function Header({ onOpenPricePopup }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white dark:bg-[hsl(var(--bg))] shadow-md" : "bg-transparent"
      }`}
    >
      <nav
        className={`hidden md:flex gap-8 font-medium ${
          scrolled ? "text-gray-800 dark:text-[hsl(var(--fg))]" : "text-white"
        }`}
      ></nav>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative">
        {/* Logo */}
        <SmoothScrollLink to="#hero" className="flex items-center gap-2 z-50 relative">
          <Image
            src="/images/Logo_ULTRATECH_HorizontalRGB.png"
            alt="Ultratech Sistemas"
            width={160}
            height={40}
            priority
            quality={90}
            sizes="(max-width: 768px) 120px, 160px"
            className="w-auto h-8 sm:h-10 transition-opacity duration-300 opacity-100"
          />
        </SmoothScrollLink>

        {/* Menu Desktop */}
        <nav
          className={`hidden lg:flex gap-8 font-medium ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
        >
          <SmoothScrollLink to="#beneficios" className="hover:text-orange-400 transition">
            Benefícios
          </SmoothScrollLink>
          <Link href="/servicos" className="hover:text-orange-400 transition">
            Serviços
          </Link>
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

        {/* Botão CTA Desktop */}
        <div className="hidden lg:flex items-center">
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

        {/* Botão Hambúrguer Tablet e Mobile */}
        <button
          onClick={toggleMobileMenu}
          className={`lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1 ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
          aria-label="Toggle mobile menu"
        >
          <span
            className={`w-6 h-0.5 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Menu Tablet e Mobile */}
      <div
        className={`lg:hidden fixed top-0 left-0 w-full h-screen bg-white dark:bg-[hsl(var(--bg))] z-40 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="pt-20 px-6">
          {/* Logo no Mobile */}
          <div className="mb-8 flex justify-center">
            <SmoothScrollLink to="#hero" onClick={closeMobileMenu} className="block">
              <Image
                src="/images/Logo_ULTRATECH_HorizontalRGB.png"
                alt="Ultratech Sistemas"
                width={160}
                height={40}
                priority
                quality={90}
                sizes="(max-width: 768px) 120px, 160px"
                className="w-auto h-10 opacity-100"
              />
            </SmoothScrollLink>
          </div>

          {/* Links do Menu Mobile */}
          <nav className="flex flex-col space-y-6">
            <SmoothScrollLink
              to="#beneficios"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Benefícios
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#servicos"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Serviços
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#servicos-eletricos"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Engenharia Elétrica
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#projetos"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Projetos
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#valores"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Valores
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#sobre"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Sobre
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#cursos"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Cursos
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#planos"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Planos
            </SmoothScrollLink>
            <SmoothScrollLink
              to="#formulario"
              onClick={closeMobileMenu}
              className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition"
            >
              Contato
            </SmoothScrollLink>
          </nav>
        </div>
      </div>

      {/* Overlay Tablet e Mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={closeMobileMenu}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              closeMobileMenu();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Close mobile menu"
        />
      )}
    </header>
  );
}
