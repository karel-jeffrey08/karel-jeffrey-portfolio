"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.1;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.x = t * -0.08;
      meshRef2.current.rotation.z = t * 0.12;
      meshRef2.current.position.x = Math.cos(t * 0.3) * 0.5;
    }
  });

  return (
    <>
      <mesh ref={meshRef} position={[-2, 0, -3]}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh ref={meshRef2} position={[2.5, 1, -4]}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.04} />
      </mesh>
      <mesh position={[0, -1.5, -5]}>
        <torusGeometry args={[1.5, 0.02, 8, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.03} />
      </mesh>
    </>
  );
}

export function ThreeBackgroundInner() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <FloatingGeometry />
    </Canvas>
  );
}
