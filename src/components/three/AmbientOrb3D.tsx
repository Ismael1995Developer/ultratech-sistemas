"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

export interface AmbientOrb3DProps {
  color?: string;
  shape?: "icosahedron" | "sphere";
  scale?: number;
}

function Orb({ color = "#FF6600", shape = "icosahedron", scale = 1 }: AmbientOrb3DProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={scale}>
        {shape === "sphere" ? (
          <sphereGeometry args={[1, 32, 32]} />
        ) : (
          <icosahedronGeometry args={[1, 1]} />
        )}
        <MeshDistortMaterial
          color={color}
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
    </Float>
  );
}

/**
 * Cena 3D decorativa: um orbe (icosaedro/esfera distorcida) girando devagar.
 * Sem modelos externos (.glb) — geometria procedural, leve. Renderizado só
 * pelo `Scene3DCanvas` (client-only, gated por viewport + reduced-motion).
 */
export default function AmbientOrb3D({ color, shape, scale }: AmbientOrb3DProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 4.5], fov: 40 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 3]} intensity={1.2} />
      <Orb color={color} shape={shape} scale={scale} />
    </Canvas>
  );
}
