'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, Sparkles, Terminal, ChevronRight, Zap } from 'lucide-react';
import HeroScene from './3d/HeroScene';
import { PERSONAL_INFO } from '@/lib/mockData';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-cyber-bg"
    >
      {/* 3D WebGL Three.js Scene */}
      <HeroScene />

      {/* Cyber Glow Overlay Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,0,13,0.7)_70%)] pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyber-purple-electric/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyber-cyan/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center space-y-8">
        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyber-purple-deep/80 border border-cyber-cyan/40 shadow-[0_0_15px_rgba(0,245,255,0.3)] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
          <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">
            INTERNING AT BEML LIMITED • OPEN TO GLOBAL OPPORTUNITIES
          </span>
        </div>

        {/* Oversized Editorial Typography */}
        <div className="space-y-3">
          <p className="font-space text-sm md:text-base text-cyber-muted tracking-[0.3em] uppercase">
            HELLO, I'M
          </p>

          <h1 className="font-orbitron text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-none text-cyber-text">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-text to-cyber-muted">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          <div className="font-orbitron font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-wide uppercase">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-purple-glow drop-shadow-[0_0_25px_rgba(255,0,170,0.6)]">
              BUILD. BREAK. CREATE.
            </span>
          </div>
        </div>

        {/* Subtitle Description */}
        <p className="max-w-2xl font-inter text-sm md:text-base text-cyber-muted/90 leading-relaxed">
          B.Tech Computer Science & AI/ML Specialist crafting modern web applications, intelligent biometric computer vision systems, and immersive digital platforms.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
          <Link
            href="#projects"
            data-cursor="VIEW"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-orbitron font-extrabold text-sm tracking-wider text-white bg-gradient-to-r from-cyber-purple-electric via-cyber-pink to-cyber-cyan hover:shadow-[0_0_35px_rgba(0,245,255,0.8)] transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-3 border border-cyber-cyan/50"
          >
            <Zap className="w-4 h-4 text-cyber-cyan" />
            <span>EXPLORE MY WORK</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <Link
            href="#contact"
            data-cursor="CONTACT"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-orbitron font-bold text-sm tracking-wider text-cyber-text bg-cyber-purple-deep/70 hover:bg-cyber-purple-deep border border-cyber-purple-electric/60 hover:border-cyber-pink hover:shadow-[0_0_25px_rgba(255,0,170,0.5)] transition-all flex items-center justify-center space-x-2 backdrop-blur-md"
          >
            <span>GET IN TOUCH</span>
          </Link>
        </div>

        {/* Animated Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl pt-12 border-t border-cyber-purple-electric/30">
          {PERSONAL_INFO.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-3 rounded-lg bg-cyber-purple-deep/30 border border-cyber-purple-electric/20 backdrop-blur-sm">
              <span className="font-orbitron font-black text-2xl md:text-3xl text-cyber-cyan drop-shadow-[0_0_10px_#00F5FF]">
                {stat.value}
              </span>
              <span className="font-mono text-[10px] text-cyber-muted tracking-wider uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        data-cursor="DOWN"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-cyber-muted hover:text-cyber-cyan transition-colors"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">SCROLL</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-cyber-cyan" />
      </a>
    </section>
  );
}
