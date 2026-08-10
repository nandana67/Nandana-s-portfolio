'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Download, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/mockData';

const NAV_ITEMS = [
  { label: 'HOME', href: '/#hero' },
  { label: 'ABOUT', href: '/#about' },
  { label: 'EXPERIENCE', href: '/#experience' },
  { label: 'SKILLS', href: '/#skills' },
  { label: 'EDUCATION', href: '/#education' },
  { label: 'PROJECTS', href: '/#projects' },
  { label: 'CONTACT', href: '/#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
        scrolled
          ? 'bg-cyber-bg/80 backdrop-blur-xl border-b border-cyber-purple-electric/30 shadow-[0_10px_30px_rgba(5,0,13,0.8)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          data-cursor="HOME"
          className="group flex items-center space-x-3 text-cyber-text"
        >
          <div className="w-10 h-10 rounded-lg bg-cyber-purple-deep border border-cyber-purple-electric flex items-center justify-center shadow-[0_0_15px_rgba(122,0,255,0.5)] group-hover:border-cyber-cyan group-hover:shadow-[0_0_20px_#00F5FF] transition-all">
            <Terminal className="w-5 h-5 text-cyber-cyan group-hover:rotate-12 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-black text-base tracking-wider text-cyber-text group-hover:text-cyber-cyan transition-colors">
              NANDANA<span className="text-cyber-pink">.</span>
            </span>
            <span className="font-mono text-[9px] text-cyber-muted tracking-widest uppercase">
              AI / ML DEVELOPER
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 border border-cyber-purple-electric/40 bg-cyber-purple-deep/40 backdrop-blur-md px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(22,0,43,0.5)]">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              data-cursor="GO"
              className="px-3 py-1 rounded-full text-xs font-orbitron font-semibold tracking-wider text-cyber-muted hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Nandana-Prabhakaran-Resume.pdf"
            data-cursor="RESUME"
            className="flex items-center space-x-2 px-4 py-2 rounded-full font-orbitron font-bold text-xs bg-gradient-to-r from-cyber-purple-electric to-cyber-pink text-white hover:shadow-[0_0_25px_rgba(255,0,170,0.8)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center space-x-3 lg:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-cyber-purple-deep/80 border border-cyber-purple-electric text-cyber-cyan hover:border-cyber-pink transition-all"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-cyber-bg/95 backdrop-blur-2xl z-40 flex flex-col p-6 space-y-6 border-t border-cyber-purple-electric/40 animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-4 pt-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-orbitron font-extrabold text-2xl tracking-widest text-cyber-text hover:text-cyber-pink hover:translate-x-2 transition-all border-b border-cyber-purple-electric/20 pb-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 flex flex-col space-y-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Nandana-Prabhakaran-Resume.pdf"
              className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-xl font-orbitron font-bold text-sm bg-gradient-to-r from-cyber-cyan via-cyber-purple-electric to-cyber-pink text-white shadow-[0_0_25px_rgba(0,245,255,0.5)]"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
