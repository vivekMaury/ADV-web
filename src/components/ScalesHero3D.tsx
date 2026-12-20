"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function StaticScalesFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 320 320"
        className="h-64 w-64 sm:h-72 sm:w-72 drop-shadow-[0_18px_35px_rgba(180,83,9,0.2)]"
        aria-label="Scales of Justice emblem"
      >
        <defs>
          <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {/* Base */}
        <ellipse cx="160" cy="272" rx="64" ry="12" fill="url(#glassGrad)" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="132" y="256" width="56" height="14" rx="4" fill="url(#brassGrad)" />
        {/* Pillar */}
        <rect x="155" y="68" width="10" height="192" rx="3" fill="url(#brassGrad)" />
        <circle cx="160" cy="60" r="10" fill="url(#brassGrad)" />
        {/* Crossbar */}
        <rect x="64" y="84" width="192" height="7" rx="3.5" fill="url(#brassGrad)" />
        {/* Left Pan */}
        <line x1="76" y1="91" x2="54" y2="178" stroke="#D97706" strokeWidth="1.5" />
        <line x1="76" y1="91" x2="98" y2="178" stroke="#D97706" strokeWidth="1.5" />
        <path d="M44 178 Q76 204 108 178 Z" fill="url(#glassGrad)" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Right Pan */}
        <line x1="244" y1="91" x2="222" y2="178" stroke="#D97706" strokeWidth="1.5" />
        <line x1="244" y1="91" x2="266" y2="178" stroke="#D97706" strokeWidth="1.5" />
        <path d="M212 178 Q244 204 276 178 Z" fill="url(#glassGrad)" stroke="#E2E8F0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ScalesSculpture({
  pointerRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Group>(null);

  // Max +-6 degrees = ~0.1047 radians
  const maxTilt = (6 * Math.PI) / 180;

  useFrame((state) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      const targetY = pointerRef.current.x * maxTilt;
      const targetX = -pointerRef.current.y * (maxTilt * 0.65);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );

      if (beamRef.current) {
        beamRef.current.rotation.z =
          Math.sin(state.clock.elapsedTime * 0.7) * 0.035;
      }
    }
  });

  const brassMaterialProps = {
    color: "#B45309",
    metalness: 0.88,
    roughness: 0.24,
  };

  const glassMaterialProps = {
    color: "#E2E8F0",
    metalness: 0.1,
    roughness: 0.18,
    transmission: 0.72,
    thickness: 0.5,
    ior: 1.45,
    transparent: true,
    opacity: 0.88,
  };

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={groupRef} position={[0, 0.08, 0]} scale={0.86}>
        {/* Frosted Glass Pedestal Base */}
        <mesh position={[0, -1.55, 0]}>
          <cylinderGeometry args={[1.05, 1.22, 0.22, 48]} />
          <meshPhysicalMaterial {...glassMaterialProps} />
        </mesh>

        {/* Brushed Brass Collar */}
        <mesh position={[0, -1.36, 0]}>
          <cylinderGeometry args={[0.52, 0.66, 0.18, 36]} />
          <meshStandardMaterial {...brassMaterialProps} />
        </mesh>

        {/* Central Pillar */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.075, 0.11, 2.5, 32]} />
          <meshStandardMaterial {...brassMaterialProps} />
        </mesh>

        {/* Decorative Ring */}
        <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.025, 16, 32]} />
          <meshStandardMaterial {...brassMaterialProps} />
        </mesh>

        {/* Top Finial */}
        <mesh position={[0, 1.26, 0]}>
          <sphereGeometry args={[0.14, 32, 32]} />
          <meshStandardMaterial {...brassMaterialProps} />
        </mesh>

        {/* Balance Beam Group */}
        <group ref={beamRef} position={[0, 1.0, 0]}>
          {/* Crossbar */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 2.7, 24]} />
            <meshStandardMaterial {...brassMaterialProps} />
          </mesh>

          {/* Left & Right Beam Caps */}
          <mesh position={[-1.35, 0, 0]}>
            <sphereGeometry args={[0.065, 20, 20]} />
            <meshStandardMaterial {...brassMaterialProps} />
          </mesh>
          <mesh position={[1.35, 0, 0]}>
            <sphereGeometry args={[0.065, 20, 20]} />
            <meshStandardMaterial {...brassMaterialProps} />
          </mesh>

          {/* Left Pan Assembly */}
          <group position={[-1.25, 0, 0]}>
            <mesh position={[-0.18, -0.58, 0]} rotation={[0, 0, -0.28]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            <mesh position={[0.18, -0.58, 0]} rotation={[0, 0, 0.28]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            <mesh position={[0, -0.58, 0.18]} rotation={[0.28, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            {/* Frosted Glass Dish */}
            <mesh position={[0, -1.16, 0]}>
              <cylinderGeometry args={[0.48, 0.28, 0.12, 36]} />
              <meshPhysicalMaterial {...glassMaterialProps} />
            </mesh>
            <mesh position={[0, -1.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.48, 0.018, 12, 36]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
          </group>

          {/* Right Pan Assembly */}
          <group position={[1.25, 0, 0]}>
            <mesh position={[-0.18, -0.58, 0]} rotation={[0, 0, -0.28]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            <mesh position={[0.18, -0.58, 0]} rotation={[0, 0, 0.28]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            <mesh position={[0, -0.58, 0.18]} rotation={[0.28, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
            {/* Frosted Glass Dish */}
            <mesh position={[0, -1.16, 0]}>
              <cylinderGeometry args={[0.48, 0.28, 0.12, 36]} />
              <meshPhysicalMaterial {...glassMaterialProps} />
            </mesh>
            <mesh position={[0, -1.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.48, 0.018, 12, 36]} />
              <meshStandardMaterial {...brassMaterialProps} />
            </mesh>
          </group>
        </group>
      </group>
    </Float>
  );
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScalesHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [webglSupported] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[340px] w-full sm:h-[420px] lg:h-[460px]"
      aria-label="3D Frosted-glass and brushed-brass scales of justice sculpture"
    >
      {!webglSupported ? (
        <StaticScalesFallback />
      ) : (
        <WebGLErrorBoundary fallback={<StaticScalesFallback />}>
          <Suspense fallback={<StaticScalesFallback />}>
            <Canvas
              dpr={[1, 1.75]}
              camera={{ position: [0, 0.05, 6.1], fov: 40 }}
              frameloop={inView ? "always" : "never"}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            >
              <ambientLight intensity={0.75} />
              <directionalLight position={[4, 6, 4]} intensity={1.4} color="#FFFBEB" />
              <directionalLight position={[-4, 2, -2]} intensity={0.65} color="#93C5FD" />
              <pointLight position={[0, 1.8, 2.5]} intensity={0.8} color="#F59E0B" />
              <Environment preset="city" />
              <ScalesSculpture
                pointerRef={pointerRef}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
