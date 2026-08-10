'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Vector3 } from 'three';

export default function InteractiveOrb() {
  const meshRef = useRef<Mesh>(null);
  const outerWireframeRef = useRef<Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!meshRef.current || !outerWireframeRef.current) return;

    // Subtle mouse tracking
    targetRotation.current.x = (state.pointer.y * Math.PI) / 6;
    targetRotation.current.y = (state.pointer.x * Math.PI) / 6;

    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.y += 0.008;

    outerWireframeRef.current.rotation.x -= 0.003;
    outerWireframeRef.current.rotation.y -= 0.005;

    // Smooth interpolation towards mouse pointer
    meshRef.current.rotation.x += (targetRotation.current.x - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (targetRotation.current.y - meshRef.current.rotation.y) * 0.05;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Inner Crystalline Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshPhysicalMaterial
          color="#7A00FF"
          emissive="#7A00FF"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
          wireframe={false}
        />
      </mesh>

      {/* Outer Glowing Holographic Wireframe Cage */}
      <mesh ref={outerWireframeRef}>
        <torusKnotGeometry args={[3.2, 0.4, 128, 32]} />
        <meshStandardMaterial
          color="#00F5FF"
          emissive="#00F5FF"
          emissiveIntensity={0.8}
          wireframe={true}
        />
      </mesh>

      {/* Orbiting Satellite Rings */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[4.2, 0.03, 16, 100]} />
        <meshBasicMaterial color="#FF00AA" />
      </mesh>

      <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[4.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#B6FF00" />
      </mesh>
    </group>
  );
}
