'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import InteractiveOrb from './InteractiveOrb';
import CyberParticles from './CyberParticles';

export default function HeroScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (window.innerWidth < 768) {
      setIsMobile(true);
    }
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 60 }}
        dpr={isMobile ? 1 : [1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F5FF" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#FF00AA" />
        <directionalLight position={[0, 5, 5]} intensity={1} color="#7A00FF" />

        <Suspense fallback={null}>
          <InteractiveOrb />
          <CyberParticles count={isMobile ? 350 : 800} />
        </Suspense>
      </Canvas>
    </div>
  );
}
