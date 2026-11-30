"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Background layer for the homepage hero: rack-server blades drifting through
 * a deep navy field, lit in Power Line blue with yellow activity LEDs (the
 * logo's bolt colour). The camera eases toward the cursor for parallax.
 * Pure primitives, no model or texture downloads.
 */

const BG = "#030816";
const CHASSIS = "#0f2346";
const FACE = "#0a1830";
const BLUE = "#0066ff";
const YELLOW = "#ffcc00";

type Blade = {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotZ: number;
  speed: number;
  spin: number;
  phase: number;
  units: 1 | 2;
};

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function makeBlades(count: number): Blade[] {
  return Array.from({ length: count }, (_, i) => {
    // Keep the centre column clear so the headline stays readable.
    const side = i % 2 === 0 ? -1 : 1;
    return {
      x: side * (2.4 + seeded(i) * 4.2),
      y: -4 + seeded(i + 40) * 8,
      z: -2 - seeded(i + 80) * 9,
      rotY: side * (0.35 + seeded(i + 120) * 0.5),
      rotZ: (seeded(i + 160) - 0.5) * 0.25,
      speed: 0.12 + seeded(i + 200) * 0.18,
      spin: (seeded(i + 240) - 0.5) * 0.12,
      phase: seeded(i + 280) * Math.PI * 2,
      units: seeded(i + 320) > 0.7 ? 2 : 1,
    };
  });
}

function BladeMesh({ blade }: { blade: Blade }) {
  const group = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);
  const h = blade.units === 2 ? 0.3 : 0.15;

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.position.y += blade.speed * delta;
    if (g.position.y > 5) g.position.y = -5;
    g.rotation.y = blade.rotY + Math.sin(t * 0.3 + blade.phase) * 0.12 + t * blade.spin;
    g.position.x = blade.x + Math.sin(t * 0.25 + blade.phase) * 0.15;
    if (led.current) {
      const blink = Math.sin(t * 3.1 + blade.phase) + Math.sin(t * 7.3 + blade.phase * 2);
      led.current.emissiveIntensity = blink > 1.1 ? 0.3 : 2.6;
    }
  });

  return (
    <group ref={group} position={[blade.x, blade.y, blade.z]} rotation={[0, blade.rotY, blade.rotZ]}>
      <mesh>
        <boxGeometry args={[1.9, h, 1.2]} />
        <meshStandardMaterial color={CHASSIS} metalness={0.8} roughness={0.35} />
      </mesh>
      {/* front face */}
      <mesh position={[0, 0, 0.601]}>
        <planeGeometry args={[1.82, h - 0.03]} />
        <meshStandardMaterial color={FACE} metalness={0.5} roughness={0.5} />
      </mesh>
      {/* drive bay seams */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-0.72 + i * 0.2, 0, 0.603]}>
          <planeGeometry args={[0.012, h - 0.05]} />
          <meshBasicMaterial color="#1d3a66" />
        </mesh>
      ))}
      {/* blue light bar */}
      <mesh position={[0.62, -h / 2 + 0.035, 0.605]}>
        <planeGeometry args={[0.5, 0.014]} />
        <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      {/* yellow activity LED */}
      <mesh position={[0.86, h / 2 - 0.035, 0.605]}>
        <planeGeometry args={[0.03, 0.03]} />
        <meshStandardMaterial ref={led} color={YELLOW} emissive={YELLOW} emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CameraRig({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  useFrame(({ camera }, delta) => {
    const p = pointer.current ?? { x: 0, y: 0 };
    camera.position.x = THREE.MathUtils.damp(camera.position.x, p.x * 0.9, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -p.y * 0.5, 2.5, delta);
    camera.lookAt(0, 0, -5);
  });
  return null;
}

export default function HeroBladeField() {
  const blades = useMemo(() => makeBlades(18), []);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <fog attach="fog" args={[BG, 6, 15]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <pointLight position={[0, 0, 2]} intensity={14} color={BLUE} distance={12} />
      <pointLight position={[-5, -3, 0]} intensity={6} color="#3d8bff" distance={10} />
      {blades.map((b, i) => (
        <BladeMesh key={i} blade={b} />
      ))}
      <CameraRig pointer={pointer} />
    </Canvas>
  );
}
