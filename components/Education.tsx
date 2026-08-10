'use client';

import React from 'react';
import { GraduationCap, Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react';
import { MOCK_EDUCATION, MOCK_CERTIFICATIONS } from '@/lib/mockData';

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyber-pink/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <GraduationCap className="w-4 h-4" />
            <span>04. ACADEMICS & CREDENTIALS</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            EDUCATION & <span className="text-cyber-pink">CERTIFICATIONS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-pink via-cyber-purple-electric to-transparent rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Education Timeline Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-orbitron font-bold text-xl text-cyber-cyan uppercase tracking-wider flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-cyber-cyan" />
              <span>ACADEMIC DEGREE</span>
            </h3>

            {MOCK_EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="p-6 md:p-8 rounded-2xl bg-cyber-purple-deep/50 border border-cyber-purple-electric/40 backdrop-blur-xl shadow-xl space-y-4 hover:border-cyber-cyan transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-purple-electric/20 pb-4">
                  <div>
                    <h4 className="font-orbitron font-black text-xl text-cyber-text">
                      {edu.degree}
                    </h4>
                    <p className="font-space text-sm text-cyber-pink font-semibold">
                      {edu.field}
                    </p>
                  </div>
                  <span className="inline-flex items-center space-x-1 font-mono text-xs text-cyber-cyan bg-cyber-purple-deep px-3 py-1 rounded-full border border-cyber-cyan/30 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.startYear} – {edu.endYear}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="font-orbitron font-bold text-sm text-cyber-text">
                    {edu.institution}
                  </p>
                  <p className="font-inter text-xs text-cyber-muted leading-relaxed">
                    {edu.description}
                  </p>
                </div>

                {edu.cgpa && (
                  <div className="pt-2 font-mono text-xs text-cyber-green flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>STATUS: {edu.cgpa}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Certifications Grid Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-orbitron font-bold text-xl text-cyber-pink uppercase tracking-wider flex items-center space-x-2">
              <Award className="w-5 h-5 text-cyber-pink" />
              <span>CERTIFICATIONS & ACHIEVEMENTS</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="group p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 backdrop-blur-xl hover:border-cyber-pink hover:shadow-[0_0_20px_rgba(255,0,170,0.3)] transition-all flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h4 className="font-orbitron font-bold text-sm text-cyber-text group-hover:text-cyber-pink transition-colors">
                      {cert.title}
                    </h4>
                    <p className="font-inter text-xs text-cyber-muted mt-1">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] text-cyber-cyan pt-2 border-t border-cyber-purple-electric/20">
                    <span>{cert.date}</span>
                    <Award className="w-3.5 h-3.5 text-cyber-pink" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
