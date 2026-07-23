"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function Chip({ onOpen }: { onOpen: () => void }) {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const reduced = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduced) {
      group.current.rotation.y += delta * (hovered ? 0.9 : 0.35);
      group.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
    }
    const target = hovered ? 1.08 : 1;
    group.current.scale.setScalar(
      group.current.scale.x + (target - group.current.scale.x) * 0.15
    );
  });

  // 7 pins per side
  const pinOffsets = useMemo(
    () => Array.from({ length: 7 }, (_, i) => -0.6 + i * 0.2),
    []
  );

  return (
    <group
      ref={group}
      rotation={[0.5, 0.6, 0]}
      onClick={onOpen}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
    >
      <mesh>
        <boxGeometry args={[1.6, 0.24, 1.6]} />
        <meshStandardMaterial
          color="#17171f"
          metalness={0.5}
          roughness={0.4}
          emissive="#7c86ff"
          emissiveIntensity={hovered ? 0.12 : 0.03}
        />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[1.0, 0.05, 1.0]} />
        <meshStandardMaterial color="#101018" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.6, 0.13, -0.6]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.03, 24]} />
        <meshStandardMaterial
          color="#7c86ff"
          emissive="#7c86ff"
          emissiveIntensity={0.6}
        />
      </mesh>
      {pinOffsets.map((x) => (
        <mesh key={`n${x}`} position={[x, -0.04, -0.88]}>
          <boxGeometry args={[0.08, 0.08, 0.18]} />
          <meshStandardMaterial color="#a2a2b0" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {pinOffsets.map((x) => (
        <mesh key={`s${x}`} position={[x, -0.04, 0.88]}>
          <boxGeometry args={[0.08, 0.08, 0.18]} />
          <meshStandardMaterial color="#a2a2b0" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {pinOffsets.map((z) => (
        <mesh key={`w${z}`} position={[-0.88, -0.04, z]}>
          <boxGeometry args={[0.18, 0.08, 0.08]} />
          <meshStandardMaterial color="#a2a2b0" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {pinOffsets.map((z) => (
        <mesh key={`e${z}`} position={[0.88, -0.04, z]}>
          <boxGeometry args={[0.18, 0.08, 0.08]} />
          <meshStandardMaterial color="#a2a2b0" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export default function ChipCanvas({ onOpen }: { onOpen: () => void }) {
  return (
    <Canvas
      camera={{ position: [0, 1.6, 3.2], fov: 38 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ height: 170, touchAction: "pan-y" }}
      aria-label="Spinning microchip — click to browse previous versions of this site"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1.8} />
      <pointLight position={[0, -2, 1]} intensity={0.6} color="#7c86ff" />
      <Chip onOpen={onOpen} />
    </Canvas>
  );
}
