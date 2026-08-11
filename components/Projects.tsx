'use client';

import React, { useState } from 'react';
import { Layers, Github, ExternalLink, X, Code2, Sparkles, CheckCircle2, ArrowRight, Image as ImageIcon, Bot, Database, Workflow } from 'lucide-react';
import { MOCK_PROJECTS } from '@/lib/mockData';
import { ProjectItem } from '@/types';

const PROJECT_CATEGORIES = ['ALL', 'Full Stack', 'AI & ML', 'AI & Data Science', 'Web Development'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = activeCategory === 'ALL'
    ? MOCK_PROJECTS
    : MOCK_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-cyber-purple-electric/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <Layers className="w-4 h-4" />
            <span>05. FEATURED PORTFOLIO</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            SELECTED <span className="text-cyber-cyan">PROJECTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-pink to-transparent rounded-full mt-2" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 md:gap-3">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-cursor="SELECT"
              className={`px-4 py-2 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyber-cyan to-cyber-purple-electric text-white shadow-[0_0_20px_rgba(0,245,255,0.6)] border border-cyber-cyan'
                  : 'bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 text-cyber-muted hover:text-cyber-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              data-cursor="VIEW"
              className="group cursor-pointer rounded-2xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/40 backdrop-blur-xl hover:border-cyber-cyan hover:shadow-[0_0_30px_rgba(0,245,255,0.3)] transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                {/* Header Category & Featured Badge */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-cyber-pink font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2.5 py-0.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan text-[10px] uppercase tracking-widest">
                      FEATURED
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="font-orbitron font-bold text-xl text-cyber-text group-hover:text-cyber-cyan transition-colors leading-snug">
                  {project.title}
                </h3>

                {project.tagline && (
                  <p className="font-space text-sm text-cyber-cyan/90 leading-relaxed">
                    {project.tagline}
                  </p>
                )}

                {/* Short Description */}
                <p className="font-inter text-xs text-cyber-muted line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-cyber-purple-deep border border-cyber-purple-electric/50 text-cyber-cyan font-mono text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 border-t border-cyber-purple-electric/20 bg-black/20 flex items-center justify-between font-orbitron font-bold text-xs text-cyber-cyan group-hover:text-cyber-pink transition-colors">
                <span>VIEW CASE STUDY</span>
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Project Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[10000] bg-cyber-bg/90 backdrop-blur-2xl p-4 md:p-8 flex items-center justify-center overflow-y-auto">
          <div className="bg-cyber-purple-deep border-2 border-cyber-cyan rounded-2xl max-w-3xl w-full p-6 md:p-8 space-y-6 relative shadow-[0_0_50px_rgba(0,245,255,0.4)] my-auto max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-cyber-purple-deep border border-cyber-purple-electric text-cyber-cyan hover:border-cyber-pink hover:text-cyber-pink transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Category & Title */}
            <div className="space-y-2 border-b border-cyber-purple-electric/40 pb-4 pr-10">
              <span className="font-mono text-xs text-cyber-pink uppercase tracking-widest font-bold">
                {selectedProject.category} • CASE STUDY
              </span>
              <h2 className="font-orbitron font-black text-2xl md:text-3xl text-cyber-text">
                {selectedProject.title}
              </h2>
            </div>

            {/* Project Overview */}
            <div className="space-y-3">
              <h4 className="font-orbitron font-bold text-sm text-cyber-cyan uppercase tracking-wider">
                PROJECT OVERVIEW & ARCHITECTURE
              </h4>
              <p className="font-inter text-sm text-cyber-text/90 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            {selectedProject.problem && selectedProject.solution && (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/20 border border-cyber-pink/30 space-y-2">
                  <h4 className="font-orbitron font-bold text-xs text-cyber-pink uppercase tracking-wider">THE PROBLEM</h4>
                  <p className="font-inter text-xs text-cyber-muted leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="p-4 rounded-xl bg-black/20 border border-cyber-cyan/30 space-y-2">
                  <h4 className="font-orbitron font-bold text-xs text-cyber-cyan uppercase tracking-wider">THE SOLUTION</h4>
                  <p className="font-inter text-xs text-cyber-muted leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>
            )}

            {selectedProject.features && (
              <div className="space-y-3">
                <h4 className="font-orbitron font-bold text-sm text-cyber-cyan uppercase tracking-wider">KEY CAPABILITIES</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedProject.features.map((feature) => (
                    <div key={feature} className="group/feature flex items-start gap-3 p-3 rounded-xl bg-black/20 border border-cyber-purple-electric/30 hover:border-cyber-cyan/70 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-cyber-green shrink-0 mt-0.5" />
                      <span className="font-inter text-xs text-cyber-text/90 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technology Stack Grid */}
            <div className="space-y-2">
              <h4 className="font-orbitron font-bold text-xs text-cyber-muted uppercase tracking-wider">
                TECHNOLOGY STACK
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-md font-mono text-xs bg-cyber-purple-deep border border-cyber-cyan text-cyber-cyan"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.stackGroups && (
              <div className="grid sm:grid-cols-2 gap-3">
                {selectedProject.stackGroups.map((group) => (
                  <div key={group.label} className="p-4 rounded-xl bg-black/20 border border-cyber-purple-electric/30 space-y-3">
                    <div className="flex items-center gap-2 font-orbitron font-bold text-xs text-cyber-pink uppercase tracking-wider">
                      {group.label === 'AI / ML' ? <Bot className="w-4 h-4" /> : group.label === 'Database' ? <Database className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
                      <span>{group.label}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => <span key={item} className="px-2 py-1 rounded-md bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-[10px]">{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedProject.workflow && (
              <div className="space-y-3">
                <h4 className="font-orbitron font-bold text-sm text-cyber-cyan uppercase tracking-wider flex items-center gap-2"><Workflow className="w-4 h-4" /> SYSTEM WORKFLOW</h4>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.workflow.map((step, index) => (
                    <React.Fragment key={step}>
                      <div className="px-3 py-2 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-text font-mono text-[10px] hover:bg-cyber-cyan/20 transition-colors">{step}</div>
                      {index < selectedProject.workflow!.length - 1 && <ArrowRight className="w-4 h-4 text-cyber-pink hidden sm:block" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.contribution && (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-cyber-purple-electric/30 bg-black/20 space-y-2">
                  <h4 className="font-orbitron font-bold text-xs text-cyber-pink uppercase tracking-wider">MY CONTRIBUTION</h4>
                  <p className="font-inter text-xs text-cyber-muted leading-relaxed">{selectedProject.contribution}</p>
                </div>
                <div className="p-4 rounded-xl border border-cyber-purple-electric/30 bg-black/20 space-y-2">
                  <h4 className="font-orbitron font-bold text-xs text-cyber-cyan uppercase tracking-wider">PROJECT OUTCOME</h4>
                  <p className="font-inter text-xs text-cyber-muted leading-relaxed">{selectedProject.outcome}</p>
                </div>
              </div>
            )}

            {selectedProject.galleryLabel && (
              <div className="rounded-xl border border-dashed border-cyber-cyan/40 bg-cyber-cyan/5 p-8 text-center space-y-3">
                <ImageIcon className="w-8 h-8 mx-auto text-cyber-cyan/70" />
                <p className="font-mono text-xs text-cyber-muted">{selectedProject.galleryLabel}</p>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-cyber-purple-electric/40">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-orbitron font-bold text-xs bg-cyber-purple-deep border border-cyber-purple-electric text-cyber-text hover:border-cyber-cyan hover:text-cyber-cyan transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>VIEW REPOSITORY</span>
                </a>
              )}

              {!selectedProject.githubUrl && (
                <button type="button" disabled className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-orbitron font-bold text-xs bg-cyber-purple-deep/60 border border-cyber-purple-electric/50 text-cyber-muted cursor-not-allowed">
                  <Github className="w-4 h-4" />
                  <span>GITHUB LINK PENDING</span>
                </button>
              )}

              {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-orbitron font-bold text-xs bg-gradient-to-r from-cyber-cyan to-cyber-purple-electric text-white shadow-[0_0_20px_rgba(0,245,255,0.6)] hover:shadow-[0_0_30px_#00F5FF] transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LIVE APPLICATION</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
