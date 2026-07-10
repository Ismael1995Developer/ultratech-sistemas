"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RevealProps {
  children: React.ReactNode;
  /** Atraso em ms — usar para stagger em grids (ex.: index * 100). */
  delay?: number;
  className?: string;
}

/**
 * Scroll-reveal: o conteúdo sobe e aparece na primeira vez que entra na
 * viewport (uma vez só — não "des-revela" ao sair). O estado escondido só é
 * aplicado DEPOIS da hidratação: sem JS o conteúdo fica visível normalmente
 * (SEO/acessibilidade), e quem pediu reduced-motion não vê animação alguma.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>("0px 0px -60px 0px", true);
  const reducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const hidden = mounted && !inView && !reducedMotion;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        hidden ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      } ${className ?? ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
