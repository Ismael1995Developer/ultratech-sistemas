"use client";

import { useEffect } from "react";

export default function ThemeManager() {
  useEffect(() => {
    // Aplica tema salvo após hidratação
    const applySavedTheme = () => {
      try {
        const savedTheme = localStorage.getItem("theme");
        const root = document.documentElement;

        if (savedTheme === "dark") {
          root.classList.add("dark");
          root.setAttribute("data-theme", "dark");
        } else {
          root.classList.remove("dark");
          root.setAttribute("data-theme", "light");
        }
      } catch (error) {
        // Fallback: mantém light
        document.documentElement.classList.remove("dark");
        document.documentElement.setAttribute("data-theme", "light");
      }
    };

    // Aplica tema após um pequeno delay para garantir hidratação
    const timeoutId = setTimeout(applySavedTheme, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return null; // Este componente não renderiza nada
}
