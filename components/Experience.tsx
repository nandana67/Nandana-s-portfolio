'use client';

import React from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';
import { MOCK_EXPERIENCES } from '@/lib/mockData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <Briefcase className="w-4 h-4" />
            <span>02. CAREER & INTERNSHIPS</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            WORK <span className="text-cyber-cyan">EXPERIENCE</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple-electric via-cyber-cyan to-transparent rounded-full mt-2" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-cyber-purple-electric/40 ml-4 md:ml-8 space-y-12 pl-6 md:pl-10">
          {MOCK_EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Point Node */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-cyber-bg border-2 border-cyber-cyan group-hover:border-cyber-pink group-hover:bg-cyber-pink shadow-[0_0_12px_#00F5FF] transition-all" />

              {/* Experience Card */}
              <div className="p-6 md:p-8 rounded-2xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/40 backdrop-blur-xl group-hover:border-cyber-cyan/80 group-hover:shadow-[0_0_30px_rgba(0,245,255,0.2)] transition-all space-y-4">
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-cyber-purple-electric/20 pb-4">
                  <div>
                    <h3 className="font-orbitron font-extrabold text-xl text-cyber-text group-hover:text-cyber-cyan transition-colors">
                      {exp.role}
                    </h3>
                    <span className="font-space font-semibold text-sm text-cyber-pink tracking-wider">
                      {exp.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-cyber-muted">
                    <span className="flex items-center space-x-1 bg-cyber-purple-deep/80 px-3 py-1 rounded-full border border-cyber-purple-electric/50">
                      <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                      <span>{exp.startDate} – {exp.endDate}</span>
                    </span>
                    <span className="flex items-center space-x-1 bg-cyber-purple-deep/80 px-3 py-1 rounded-full border border-cyber-purple-electric/50">
                      <MapPin className="w-3.5 h-3.5 text-cyber-pink" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="font-inter text-sm text-cyber-text/90 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet Points */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <span className="font-mono text-xs text-cyber-cyan uppercase tracking-wider block">
                      KEY IMPACT & RESPONSIBILITIES:
                    </span>
                    <ul className="space-y-1.5 font-inter text-xs text-cyber-muted">
                      {exp.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyber-green shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md font-mono text-[11px] bg-cyber-purple-deep/90 border border-cyber-cyan/30 text-cyber-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
