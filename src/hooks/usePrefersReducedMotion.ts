"use client";

import { useEffect, useState } from "react";

/**
 * Reflete `prefers-reduced-motion: reduce` do sistema. Usado para não montar
 * conteúdo animado (ex.: canvas 3D) para quem pediu menos movimento —
 * também evita o custo de rede/GPU do 3D pra esse grupo de usuários.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const listener = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }, []);

  return reduced;
}
