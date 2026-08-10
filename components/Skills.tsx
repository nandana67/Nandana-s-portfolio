'use client';

import React, { useState } from 'react';
import { Cpu, Code, Layout, Brain, Database, Wrench, Users } from 'lucide-react';
import { MOCK_SKILLS } from '@/lib/mockData';
import { SkillItem } from '@/types';

const CATEGORIES = [
  { id: 'all', label: 'ALL SKILLS', icon: Cpu },
  { id: 'programming', label: 'PROGRAMMING', icon: Code },
  { id: 'web', label: 'WEB DEV', icon: Layout },
  { id: 'aiml', label: 'AI & ML', icon: Brain },
  { id: 'database', label: 'DATABASE & CLOUD', icon: Database },
  { id: 'tools', label: 'TOOLS', icon: Wrench },
  { id: 'soft', label: 'SOFT SKILLS', icon: Users },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? MOCK_SKILLS
    : MOCK_SKILLS.filter((s) => s.category === activeCategory);

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'Advanced':
        return 'text-cyber-green border-cyber-green/40 bg-cyber-green/10 shadow-[0_0_10px_rgba(182,255,0,0.3)]';
      case 'Intermediate':
        return 'text-cyber-cyan border-cyber-cyan/40 bg-cyber-cyan/10 shadow-[0_0_10px_rgba(0,245,255,0.3)]';
      default:
        return 'text-cyber-pink border-cyber-pink/40 bg-cyber-pink/10 shadow-[0_0_10px_rgba(255,0,170,0.3)]';
    }
  };

  return (
    <section id="skills" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyber-purple-glow/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <Cpu className="w-4 h-4" />
            <span>03. TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            SKILLS & <span className="text-cyber-green">TECH MATRIX</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-green to-transparent rounded-full mt-2" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 md:gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                data-cursor="FILTER"
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-purple-electric to-cyber-cyan text-white shadow-[0_0_20px_rgba(0,245,255,0.6)] border border-cyber-cyan'
                    : 'bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 text-cyber-muted hover:text-cyber-text hover:border-cyber-purple-electric'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="group p-5 rounded-2xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/40 backdrop-blur-xl hover:border-cyber-cyan hover:shadow-[0_0_25px_rgba(0,245,255,0.3)] transition-all flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-orbitron font-bold text-base text-cyber-text group-hover:text-cyber-cyan transition-colors">
                  {skill.name}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-cyber-purple-electric/20">
                <span className="font-mono text-[10px] text-cyber-muted uppercase tracking-wider">
                  PROFICIENCY
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md font-mono text-[10px] uppercase border font-bold ${getLevelBadgeColor(
                    skill.level
                  )}`}
                >
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
