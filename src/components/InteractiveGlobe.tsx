"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ModularOrbitNode {
  id: string;
  color: string;
  label: string;
}

interface GlobeSceneProps {
  activeModules?: ModularOrbitNode[];
  wireColor?: string;
  accentColor?: string;
}

function OrbitingModule({
  index,
  total,
  color,
}: {
  index: number;
  total: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const angleOffset = (index / Math.max(total, 1)) * Math.PI * 2;
  const orbitRadius = 2.05 + (index % 2) * 0.28;
  const tilt = (index % 3 - 1) * 0.42;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.55 + angleOffset;
    ref.current.position.set(
      Math.cos(t) * orbitRadius,
      Math.sin(t * 1.2) * 0.55 + tilt,
      Math.sin(t) * orbitRadius
    );
    ref.current.rotation.x = t * 0.8;
    ref.current.rotation.y = t * 1.1;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.28, 0.28, 0.28]} />
      <meshStandardMaterial color={color} metalness={0.2} roughness={0.35} />
    </mesh>
  );
}

function GlobeMesh({
  activeModules = [],
  wireColor = "#D5FF40",
  accentColor = "#2454FF",
}: GlobeSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const coreNodes = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 18; i++) {
      const phi = Math.acos(-1 + (2 * i) / 18);
      const theta = Math.sqrt(18 * Math.PI) * phi;
      pts.push(
        new THREE.Vector3(
          1.48 * Math.cos(theta) * Math.sin(phi),
          1.48 * Math.sin(theta) * Math.sin(phi),
          1.48 * Math.cos(phi)
        )
      );
    }
    return pts;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.24;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.2;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Inner solid sphere */}
        <mesh>
          <sphereGeometry args={[1.38, 28, 28]} />
          <meshStandardMaterial color="#161616" roughness={0.65} metalness={0.15} />
        </mesh>

        {/* Wireframe meridian shell */}
        <mesh>
          <sphereGeometry args={[1.45, 22, 16]} />
          <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.38} />
        </mesh>

        {/* Connectivity surface nodes */}
        {coreNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color={idx % 3 === 0 ? accentColor : wireColor} />
          </mesh>
        ))}

        {/* Equatorial ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[1.82, 0.018, 12, 72]} />
          <meshBasicMaterial color={wireColor} transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Dynamic orbit modules added from the Business Configurator */}
      {activeModules.map((mod, idx) => (
        <OrbitingModule
          key={mod.id}
          index={idx}
          total={activeModules.length}
          color={mod.color}
        />
      ))}
    </group>
  );
}

export function InteractiveGlobe({
  activeModules = [],
  wireColor = "#D5FF40",
  accentColor = "#2454FF",
  className = "h-[300px] sm:h-[400px] w-full",
}: GlobeSceneProps & { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.95} />
        <pointLight position={[6, 6, 6]} intensity={2.2} color="#FFFFFF" />
        <pointLight position={[-6, -4, 4]} intensity={1.2} color={wireColor} />
        <GlobeMesh
          activeModules={activeModules}
          wireColor={wireColor}
          accentColor={accentColor}
        />
      </Canvas>
    </div>
  );
}
