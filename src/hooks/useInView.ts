"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Detecta quando um elemento entra/sai da viewport (IntersectionObserver).
 * Usado para montar/desmontar conteúdo pesado (ex.: canvas 3D) só quando
 * relevante — `rootMargin` positivo monta um pouco antes de entrar em tela
 * (evita pop-in) e desmonta ao sair, liberando GPU/bateria.
 */
export function useInView<T extends HTMLElement>(rootMargin = "200px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
