'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Terminal, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/mockData';

export default function Footer() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-cyber-bg border-t border-cyber-purple-electric/30 pt-16 pb-8 px-4 md:px-8 overflow-hidden">
      {/* Top Animated Neon Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-purple-electric via-cyber-cyan to-cyber-pink animate-pulse-glow" />

      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Column */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-cyber-purple-deep border border-cyber-cyan flex items-center justify-center shadow-[0_0_15px_#00F5FF]">
              <Terminal className="w-5 h-5 text-cyber-cyan" />
            </div>
            <div>
              <span className="font-orbitron font-black text-lg text-cyber-text block">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] text-cyber-muted tracking-widest uppercase">
                CREATIVE DEVELOPER & AI/ML ENGINEER
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyber-muted hover:text-cyber-cyan transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyber-muted hover:text-cyber-pink transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-cyber-muted hover:text-cyber-green transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            data-cursor="TOP"
            className="flex items-center space-x-2 px-4 py-2 rounded-full bg-cyber-purple-deep border border-cyber-purple-electric/50 text-cyber-cyan hover:border-cyber-cyan transition-all text-xs font-orbitron font-bold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyber-purple-electric/20 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-cyber-muted gap-4">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. DESIGNED + BUILT WITH CODE.
          </div>
          <div className="flex items-center space-x-3 text-cyber-cyan">
            <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
            <span>SYS_TIME: {timeStr || '12:00:00'} IST</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
