'use client';

import React from 'react';
import Image from 'next/image';
import { User, Code, Brain, Cpu, Sparkles, MapPin, Mail, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/mockData';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyber-purple-electric/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <User className="w-4 h-4" />
            <span>01. BIOGRAPHY & PHILOSOPHY</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            WHO AM <span className="text-cyber-pink">I?</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-pink to-transparent rounded-full mt-2" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Image & Avatar Hologram Container */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-md">
              {/* Outer Neon Glow Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple-electric via-cyber-pink to-cyber-cyan rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-glow" />

              <div className="relative bg-cyber-purple-deep/90 border border-cyber-purple-electric/50 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-6">
                {/* Profile image */}
                <div className="relative aspect-square rounded-xl bg-gradient-to-br from-cyber-bg to-cyber-purple-deep border border-cyber-cyan/30 overflow-hidden flex flex-col items-center justify-center p-8 group-hover:border-cyber-cyan transition-colors">
                  <Image
                    src={PERSONAL_INFO.image}
                    alt={`${PERSONAL_INFO.name} profile photo`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 400px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-cyber-bg/20" />

                  <span className="relative z-10 mt-auto font-orbitron font-bold text-lg text-white text-center drop-shadow-lg">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="relative z-10 font-mono text-xs text-cyber-cyan tracking-wider mt-1 text-center drop-shadow-lg">
                    AI & ML SPECIALIST
                  </span>

                  {/* Scanline Grid Effect inside card */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,245,255,0.08)_51%)] bg-[length:100%_4px] pointer-events-none" />
                </div>

                {/* Quick Info Badges */}
                <div className="space-y-3 font-mono text-xs text-cyber-muted">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-4 h-4 text-cyber-cyan shrink-0" />
                    <span>Maharaja Institute of Technology, Mysore</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-cyber-pink shrink-0" />
                    <span>Mandya & Mysore, Karnataka, India</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-cyber-green shrink-0" />
                    <span>nandanaprabha24@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="font-orbitron font-bold text-xl md:text-2xl text-cyber-cyan uppercase tracking-wide">
                Bridging Intelligent Code & Immersive Web Experiences
              </h3>

              <p className="font-inter text-cyber-text/90 leading-relaxed text-base">
                I am a B.Tech Computer Science and Engineering student  <strong className="text-cyber-cyan"></strong> at Maharaja Institute of Technology, Mysore (VTU).
              </p>

              <p className="font-inter text-cyber-muted leading-relaxed text-base">
                My technical journey spans from low-level data structures and algorithms in Python & Java to high-level computer vision systems, real-time financial tracking applications, and production enterprise portals. Currently, I am expanding my industry impact through a software development internship at <strong className="text-cyber-pink">BEML Limited, Mysore</strong>, engineering responsive enterprise web solutions.
              </p>
            </div>

            {/* Core Focus Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 hover:border-cyber-cyan transition-all">
                <Code className="w-6 h-6 text-cyber-cyan mb-2" />
                <h4 className="font-orbitron font-bold text-sm text-cyber-text uppercase mb-1">
                  Full Stack
                </h4>
                <p className="font-inter text-xs text-cyber-muted">
                  Building modular React, Next.js, Node & MySQL applications.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 hover:border-cyber-pink transition-all">
                <Brain className="w-6 h-6 text-cyber-pink mb-2" />
                <h4 className="font-orbitron font-bold text-sm text-cyber-text uppercase mb-1">
                  AI & Vision
                </h4>
                <p className="font-inter text-xs text-cyber-muted">
                  Computer vision attendance systems with OpenCV & ML.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 hover:border-cyber-green transition-all">
                <Cpu className="w-6 h-6 text-cyber-green mb-2" />
                <h4 className="font-orbitron font-bold text-sm text-cyber-text uppercase mb-1">
                  Data Systems
                </h4>
                <p className="font-inter text-xs text-cyber-muted">
                  Real-time stock & crypto market analytics with Python APIs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
