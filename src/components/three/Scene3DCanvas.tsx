"use client";

import dynamic from "next/dynamic";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { AmbientOrb3DProps } from "./AmbientOrb3D";

// ssr:false + import dinâmico: three/@react-three/fiber nunca entram no bundle
// inicial nem no servidor — ficam num chunk separado, buscado só quando (e se)
// este componente monta de verdade.
const AmbientOrb3D = dynamic(() => import("./AmbientOrb3D"), { ssr: false });

interface Scene3DCanvasProps extends AmbientOrb3DProps {
  className?: string;
}

/**
 * Wrapper perf-safe pra cenas 3D decorativas: só monta o canvas (e só busca
 * o chunk do three.js) quando a seção está perto da viewport, e desmonta
 * (destrói o contexto WebGL) quando sai — no máximo um contexto ativo por
 * vez durante o scroll normal da página. Também respeita
 * `prefers-reduced-motion` não montando nada nesse caso.
 */
export default function Scene3DCanvas({ className, ...orbProps }: Scene3DCanvasProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className ?? "h-64 w-64"}`}>
      {inView && !reducedMotion && <AmbientOrb3D {...orbProps} />}
    </div>
  );
}
