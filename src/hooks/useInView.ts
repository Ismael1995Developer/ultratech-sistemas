"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Detecta quando um elemento entra/sai da viewport (IntersectionObserver).
 * Usado para montar/desmontar conteúdo pesado (ex.: canvas 3D) só quando
 * relevante — `rootMargin` positivo monta um pouco antes de entrar em tela
 * (evita pop-in) e desmonta ao sair, liberando GPU/bateria.
 *
 * Com `once: true`, trava em `true` na primeira entrada e desconecta o
 * observer — comportamento de scroll-reveal (não "des-revela" ao sair).
 */
export function useInView<T extends HTMLElement>(rootMargin = "200px", once = false) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return { ref, inView };
}
