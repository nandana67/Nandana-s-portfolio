'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const bootLogs = [
      'INITIALIZING SYSTEM CORE...',
      'LOADING 3D THREE.JS CANVAS ENGINES...',
      'CONNECTING MYSQL & PRISMA DATA LAYER...',
      'INJECTING RAVE NEON GRAPHICS & SCANLINES...',
      'ESTABLISHING CYBER CONNECTION...',
      'SYSTEM READY: WELCOME TO THE DIGITAL SPACE'
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 12) + 5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }

        if (next > currentLogIndex * 18 && currentLogIndex < bootLogs.length) {
          setLogs((l) => [...l, bootLogs[currentLogIndex]]);
          currentLogIndex++;
        }

        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-cyber-bg flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Background Cyber Scanline */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,0,255,0.15)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,245,255,0.3)_51%)] bg-[length:100%_4px] pointer-events-none animate-scanline" />

          <div className="max-w-xl w-full flex flex-col space-y-6 relative z-10">
            {/* Holographic Header */}
            <div className="flex items-center justify-between border-b border-cyber-purple-electric/40 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-cyber-pink animate-pulse" />
                <span className="font-orbitron font-bold text-sm tracking-widest text-cyber-text">
                  NP_SYSTEM_OS v2.6
                </span>
              </div>
              <span className="font-mono text-xs text-cyber-cyan tracking-wider">
                {progress}%
              </span>
            </div>

            {/* Title Display */}
            <div className="space-y-1">
              <h1 className="font-orbitron text-2xl md:text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-purple-glow drop-shadow-[0_0_20px_rgba(0,245,255,0.6)]">
                NANDANA PRABHAKARAN
              </h1>
              <p className="font-space text-xs tracking-widest text-cyber-muted uppercase">
                Creative Developer & AI/ML Engineer
              </p>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full bg-cyber-purple-deep/80 border border-cyber-purple-electric/50 h-4 rounded-none p-0.5 relative overflow-hidden shadow-[0_0_15px_rgba(122,0,255,0.4)]">
              <motion.div
                className="h-full bg-gradient-to-r from-cyber-purple-electric via-cyber-pink to-cyber-cyan relative"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              >
                <div className="absolute top-0 right-0 h-full w-2 bg-white shadow-[0_0_10px_#FFFFFF]" />
              </motion.div>
            </div>

            {/* Live Diagnostics Log Output */}
            <div className="bg-black/60 border border-cyber-cyan/30 p-4 h-36 rounded font-mono text-[11px] space-y-1.5 overflow-y-auto text-cyber-cyan/90 scrollbar-none shadow-inner">
              {logs.map((log, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="text-cyber-pink">{'>'}</span>
                  <span>{log}</span>
                </div>
              ))}
              <div className="flex items-center space-x-2 text-cyber-green animate-pulse">
                <span>{'>'}</span>
                <span>{progress === 100 ? 'ACCESS GRANTED. INITIALIZING INTERFACE...' : 'COMPUTING QUANTUM GRAPHICS...'}</span>
              </div>
            </div>

            {/* Footnote */}
            <div className="text-center font-mono text-[10px] text-cyber-muted tracking-widest uppercase">
              POWERED BY NEXT.JS • THREE.JS • PRISMA • NEON MATRIX
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
