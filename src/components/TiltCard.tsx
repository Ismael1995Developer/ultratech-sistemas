"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Inclinação máxima em graus (padrão 6 — sutil/profissional). */
  maxTilt?: number;
}

/**
 * Tilt 3D por ponteiro (CSS puro, sem WebGL): o card inclina seguindo o
 * mouse e volta ao normal ao sair. Só ativa em dispositivos com ponteiro
 * fino + hover real (nada em touch) e respeita prefers-reduced-motion.
 * O transform é aplicado direto no style (sem re-render por movimento).
 */
export default function TiltCard({ children, className, maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const active = enabled && !reducedMotion;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !active) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) scale(1.02)`;
    // Sombra que "segue" a inclinação — reforça a sensação de profundidade.
    el.style.boxShadow = `${(-px * 18).toFixed(0)}px ${(18 + py * 10).toFixed(0)}px 40px -18px rgb(0 0 0 / 0.35)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={active ? handleMove : undefined}
      onPointerLeave={active ? handleLeave : undefined}
      className={`transition-transform duration-200 ease-out will-change-transform ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
