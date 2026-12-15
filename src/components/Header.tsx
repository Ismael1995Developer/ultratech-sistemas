"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothScrollLink from "./SmoothScrollLink";

// Uma lista só para desktop e celular (antes eram duas cópias divergentes).
// "Benefícios" e "Valores" saíram do menu: são seções de apoio, não destinos
// que alguém procura — 9 links + CTA estouravam a barra em notebook.
// `page`: no desktop "Serviços" abre a página /servicos (comportamento que já
// existia); no celular continua rolando até a seção.
const NAV_ITEMS: { label: string; anchor: string; page?: string }[] = [
  { label: "Serviços", anchor: "#servicos", page: "/servicos" },
  { label: "Engenharia Elétrica", anchor: "#servicos-eletricos" },
  { label: "Projetos", anchor: "#projetos" },
  { label: "Planos", anchor: "#planos" },
  { label: "Cursos", anchor: "#cursos" },
  { label: "Sobre", anchor: "#sobre" },
  { label: "Contato", anchor: "#formulario" },
];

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

  // Logo original tem o texto em cinza — some sobre a foto escura da hero.
  // Enquanto o header está transparente, vira branco (filtro), e volta às
  // cores da marca quando o fundo fica branco (scroll ou menu aberto).
  const onHero = !scrolled && !isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur dark:bg-[hsl(var(--bg))] shadow-md" : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 relative transition-[padding] duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        {/* Logo */}
        <SmoothScrollLink to="#hero" className="flex shrink-0 items-center gap-2 z-50 relative">
          <Image
            src="/images/Logo_ULTRATECH_HorizontalRGB.png"
            alt="Ultratech Sistemas"
            width={160}
            height={40}
            priority
            quality={90}
            sizes="(max-width: 768px) 120px, 160px"
            className={`w-auto h-8 xl:h-9 transition-[filter] duration-300 ${
              onHero ? "brightness-0 invert" : ""
            }`}
          />
        </SmoothScrollLink>

        {/* Menu Desktop — 7 destinos (antes 9 + CTA disputando 1280px). */}
        <nav
          aria-label="Navegação principal"
          className={`hidden lg:flex items-center gap-5 xl:gap-7 text-sm xl:text-[15px] font-medium ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
        >
          {NAV_ITEMS.map((item) =>
            item.page ? (
              <Link key={item.label} href={item.page} className="hover:text-orange-500 transition">
                {item.label}
              </Link>
            ) : (
              <SmoothScrollLink
                key={item.label}
                to={item.anchor}
                className="hover:text-orange-500 transition"
              >
                {item.label}
              </SmoothScrollLink>
            )
          )}
        </nav>

        {/* Botão CTA Desktop */}
        <div className="hidden lg:flex shrink-0 items-center">
          <button
            onClick={onOpenPricePopup}
            className="btn-depth px-4 py-2 rounded-lg text-sm xl:text-[15px] font-semibold transition cursor-pointer
               bg-[hsl(var(--brand-600))] text-[hsl(var(--brand-fg))]
               hover:bg-[hsl(var(--brand-700))]
               focus-visible:outline-none focus-visible:ring-2
               focus-visible:ring-[hsl(var(--brand))] focus-visible:ring-offset-2"
          >
            Solicitar Orçamento
          </button>
        </div>

        {/* Botão Hambúrguer Tablet e Mobile */}
        <button
          onClick={toggleMobileMenu}
          className={`lg:hidden relative z-50 flex flex-col justify-center items-center w-10 h-10 -mr-2 space-y-1 ${
            scrolled || isMobileMenuOpen ? "text-gray-800" : "text-white"
          }`}
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="menu-mobile"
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
        id="menu-mobile"
        className={`lg:hidden fixed top-0 left-0 w-full h-screen bg-white dark:bg-[hsl(var(--bg))] z-40 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="pt-24 px-6">
          <nav aria-label="Navegação principal (celular)" className="flex flex-col space-y-5">
            {NAV_ITEMS.map((item) => (
              <SmoothScrollLink
                key={item.label}
                to={item.anchor}
                onClick={closeMobileMenu}
                className="text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-500 transition"
              >
                {item.label}
              </SmoothScrollLink>
            ))}
          </nav>
          <button
            onClick={() => {
              closeMobileMenu();
              onOpenPricePopup();
            }}
            className="mt-8 w-full rounded-lg bg-orange-600 px-6 py-3.5 font-semibold text-white hover:bg-orange-700"
          >
            Solicitar Orçamento
          </button>
        </div>
      </div>

      {/* Overlay Tablet e Mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={closeMobileMenu}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              closeMobileMenu();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Fechar menu"
        />
      )}
    </header>
  );
}
