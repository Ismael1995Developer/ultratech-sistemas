"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  // Estado inicial fixo: igual no SSR e na 1ª render do cliente
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Aplica/remover classe no <html>
  const apply = (t: "light" | "dark") => {
    document.documentElement.classList.toggle("dark", t === "dark");
  };

  useEffect(() => {
    // Lê preferência salva/sistema só DEPOIS de montar
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    apply(initial);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    apply(next);
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema"
      aria-pressed={theme === "dark"}
      className="ml-3 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2
                 text-sm text-fg bg-bg hover:bg-muted transition
                 focus-visible:outline-none focus-visible:ring-2
                 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      {/* Renderiza ambos os ícones e controla visibilidade por classe.
         Assim o HTML base é estável no SSR/CSR. */}
      <Sun className={`h-4 w-4 ${theme === "dark" ? "inline" : "hidden"}`} />
      <Moon className={`h-4 w-4 ${theme === "dark" ? "hidden" : "inline"}`} />
      <span>{theme === "dark" ? "Claro" : "Escuro"}</span>
    </button>
  );
}
