"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Dotted globe with animated arcs from our Orlando, FL base. Dots are a Fibonacci
 * sphere (no map texture), so it renders instantly.
 */

const BLUE = "#0066ff";
const YELLOW = "#ffcc00";
const R = 1.6;

const ORIGIN = { lat: 28.54, lon: -81.38 }; // Orlando, FL
const DESTINATIONS = [
  { lat: 40.71, lon: -74.0 }, // New York
  { lat: 34.05, lon: -118.24 }, // Los Angeles
  { lat: 41.88, lon: -87.63 }, // Chicago
  { lat: 32.78, lon: -96.8 }, // Dallas
  { lat: 47.61, lon: -122.33 }, // Seattle
  { lat: 43.65, lon: -79.38 }, // Toronto
  { lat: 19.43, lon: -99.13 }, // Mexico City
  { lat: 51.51, lon: -0.13 }, // London
  { lat: 50.11, lon: 8.68 }, // Frankfurt
  { lat: -23.55, lon: -46.63 }, // São Paulo
];

function toVec(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function Dots() {
  const geo = useMemo(() => {
    const n = 2600;
    const pts = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.set([Math.cos(t) * rad * R, y * R, Math.sin(t) * rad * R], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial color="#3d8bff" size={0.024} transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function Arc({ to, delay }: { to: { lat: number; lon: number }; delay: number }) {
  const { line, count } = useMemo(() => {
    const a = toVec(ORIGIN.lat, ORIGIN.lon);
    const b = toVec(to.lat, to.lon);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.setLength(R + a.distanceTo(b) * 0.45);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const pts = curve.getPoints(64);
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.9 });
    return { line: new THREE.Line(geometry, material), count: pts.length };
  }, [to]);

  useFrame(({ clock }) => {
    const t = ((clock.elapsedTime * 0.35 + delay) % 1.6) / 1.2;
    const drawn = Math.floor(THREE.MathUtils.clamp(t, 0, 1) * count);
    line.geometry.setDrawRange(0, drawn);
  });

  return <primitive object={line} />;
}

function Pin({ lat, lon, color, size = 0.035 }: { lat: number; lon: number; color: string; size?: number }) {
  const p = toVec(lat, lon, R + 0.01);
  return (
    <mesh position={p}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  // Sway around the Americas and the Atlantic so Orlando and its routes stay in view.
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = -0.35 + Math.sin(clock.elapsedTime * 0.2) * 0.25;
  });
  return (
    <group ref={group} rotation={[0.45, -0.35, 0]}>
      <mesh>
        <sphereGeometry args={[R - 0.01, 48, 48]} />
        <meshBasicMaterial color="#061633" transparent opacity={0.85} />
      </mesh>
      <Dots />
      <Pin lat={ORIGIN.lat} lon={ORIGIN.lon} color={YELLOW} size={0.06} />
      {DESTINATIONS.map((d, i) => (
        <group key={i}>
          <Pin lat={d.lat} lon={d.lon} color={BLUE} />
          <Arc to={d} delay={i * 0.16} />
        </group>
      ))}
    </group>
  );
}

export default function ShippingGlobe() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 4.6], fov: 42 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: "none" }}>
      <Globe />
    </Canvas>
  );
}
