"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { activePartAt, TEARDOWN_WINDOW, type TeardownPart } from "@/lib/teardown";

/**
 * A 2U rack server that comes apart as the page scrolls. `progress` runs
 * 0 → 1; each part has its own window inside that range, moves out along its
 * own direction, and glows Power Line blue while it is the active part.
 */

const BLUE = "#0066ff";
// Brushed-steel chassis so the server reads clearly on the navy background.
const NAVY = "#b4c1d4";
const STEEL = "#8fa0b9";


const OFFSET: Record<TeardownPart, [number, number, number]> = {
  lid: [0, 1.55, -0.5],
  cpu: [0, 0.8, 0],
  memory: [0, 0.55, 0],
  drives: [0, 0, 0.95],
  raid: [-1.3, 0.7, 0],
  nic: [1.4, 0.6, -0.3],
  psu: [1.6, 0, -0.8],
};

function stageOf(p: number, part: TeardownPart) {
  const [a, b] = TEARDOWN_WINDOW[part];
  return THREE.MathUtils.clamp((p - a) / (b - a), 0, 1);
}


function Part({
  part,
  progress,
  children,
}: {
  part: TeardownPart;
  progress: MotionValue<number>;
  children: (glow: React.RefObject<THREE.MeshStandardMaterial[]>) => React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial[]>([]);

  useFrame((_, delta) => {
    const p = progress.get();
    const s = stageOf(p, part);
    const eased = 1 - Math.pow(1 - s, 3);
    const [ox, oy, oz] = OFFSET[part];
    const g = group.current;
    if (g) {
      g.position.x = THREE.MathUtils.damp(g.position.x, ox * eased, 6, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, oy * eased, 6, delta);
      g.position.z = THREE.MathUtils.damp(g.position.z, oz * eased, 6, delta);
    }
    const on = activePartAt(p) === part;
    glow.current.forEach((m) => {
      if (!m) return;
      m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, on ? 1.4 : 0, 6, delta);
    });
  });

  return <group ref={group}>{children(glow)}</group>;
}

function glowMat(glow: React.RefObject<THREE.MeshStandardMaterial[]>, color: string, extra?: Partial<THREE.MeshStandardMaterialParameters>) {
  return (
    <meshStandardMaterial
      ref={(m) => {
        if (m && !glow.current.includes(m)) glow.current.push(m);
      }}
      color={color}
      emissive={BLUE}
      emissiveIntensity={0}
      metalness={0.25}
      roughness={0.4}
      {...extra}
    />
  );
}

function Server({ progress }: { progress: MotionValue<number> }) {
  const root = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    const r = root.current;
    if (!r) return;
    const p = progress.get();
    r.rotation.y = THREE.MathUtils.damp(r.rotation.y, -0.6 + p * 0.9 + Math.sin(clock.elapsedTime * 0.4) * 0.04, 3, delta);
    r.rotation.x = THREE.MathUtils.damp(r.rotation.x, 0.42 - p * 0.12, 3, delta);
  });

  return (
    <group ref={root} position={[0, -0.4, 0]} scale={0.86}>
      {/* chassis tray */}
      <RoundedBox args={[3.4, 0.08, 2.6]} radius={0.02} position={[0, -0.32, 0]}>
        <meshStandardMaterial color={NAVY} metalness={0.25} roughness={0.3} />
      </RoundedBox>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.68, -0.08, 0]}>
          <boxGeometry args={[0.04, 0.5, 2.6]} />
          <meshStandardMaterial color={NAVY} metalness={0.25} roughness={0.3} />
        </mesh>
      ))}
      {/* motherboard */}
      <mesh position={[-0.15, -0.26, -0.15]}>
        <boxGeometry args={[2.6, 0.03, 1.9]} />
        <meshStandardMaterial color="#1f9d76" metalness={0.25} roughness={0.55} />
      </mesh>
      {/* fan wall */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[-1.2 + i * 0.6, -0.08, 0.55]}>
          <boxGeometry args={[0.5, 0.42, 0.18]} />
          <meshStandardMaterial color="#50607a" metalness={0.25} roughness={0.45} />
        </mesh>
      ))}

      <Part part="lid" progress={progress}>
        {(glow) => (
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[3.4, 0.04, 2.6]} />
            {glowMat(glow, "#d3dcea", { metalness: 0.25, roughness: 0.28 })}
          </mesh>
        )}
      </Part>

      <Part part="cpu" progress={progress}>
        {(glow) => (
          <>
            {[-0.75, 0.15].map((x) => (
              <group key={x} position={[x, -0.12, -0.35]}>
                <mesh>
                  <boxGeometry args={[0.5, 0.22, 0.5]} />
                  {glowMat(glow, "#c0c8d6", { metalness: 0.25, roughness: 0.2 })}
                </mesh>
                {Array.from({ length: 7 }).map((_, i) => (
                  <mesh key={i} position={[-0.21 + i * 0.07, 0.15, 0]}>
                    <boxGeometry args={[0.02, 0.1, 0.48]} />
                    <meshStandardMaterial color="#d4dbe6" metalness={0.25} roughness={0.2} />
                  </mesh>
                ))}
              </group>
            ))}
          </>
        )}
      </Part>

      <Part part="memory" progress={progress}>
        {(glow) => (
          <>
            {/* three DIMM banks: left of CPU 1, between the CPUs, right of CPU 2 */}
            {[-1.25, -0.42, 0.48].flatMap((start) =>
              [0, 1, 2].map((i) => (
                <mesh key={`${start}-${i}`} position={[start + i * 0.09, -0.12, -0.35]}>
                  <boxGeometry args={[0.03, 0.26, 0.95]} />
                  {glowMat(glow, "#2f6f5c", { metalness: 0.25, roughness: 0.4 })}
                </mesh>
              )),
            )}
          </>
        )}
      </Part>

      <Part part="drives" progress={progress}>
        {(glow) => (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <mesh key={i} position={[-1.4 + i * 0.4, -0.1, 1.08]}>
                <boxGeometry args={[0.34, 0.34, 0.42]} />
                {glowMat(glow, STEEL, { metalness: 0.25, roughness: 0.3 })}
              </mesh>
            ))}
          </>
        )}
      </Part>

      <Part part="raid" progress={progress}>
        {(glow) => (
          <mesh position={[-1.25, -0.08, -0.95]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.36, 0.03, 0.6]} />
            {glowMat(glow, "#17845f")}
          </mesh>
        )}
      </Part>

      <Part part="nic" progress={progress}>
        {(glow) => (
          <mesh position={[0.45, -0.08, -0.95]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.36, 0.03, 0.55]} />
            {glowMat(glow, "#1f5fa8")}
          </mesh>
        )}
      </Part>

      <Part part="psu" progress={progress}>
        {(glow) => (
          <>
            {[0.18, -0.12].map((y) => (
              <mesh key={y} position={[1.25, y - 0.05, -0.85]}>
                <boxGeometry args={[0.7, 0.24, 0.8]} />
                {glowMat(glow, STEEL, { metalness: 0.25, roughness: 0.3 })}
              </mesh>
            ))}
          </>
        )}
      </Part>
    </group>
  );
}

export default function ServerTeardown({ progress }: { progress: MotionValue<number> }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 3.1, 7.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#cfe0ff", "#0b1530", 0.9]} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} />
      <pointLight position={[-4, 2, 3]} intensity={18} color={BLUE} distance={14} />
      <pointLight position={[4, 1, -3]} intensity={8} color="#ffcc00" distance={10} />
      <ContactShadows position={[0, -0.72, 0]} opacity={0.55} scale={9} blur={2.8} far={3} color="#000814" />
      {/* Studio reflections from light panels; no HDR download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, 2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color={BLUE} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1} color="#ffcc00" position={[5, 0, 0]} rotation-y={-Math.PI / 2} scale={[4, 1.5, 1]} />
      </Environment>
      <Server progress={progress} />
    </Canvas>
  );
}
