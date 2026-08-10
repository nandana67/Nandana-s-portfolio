'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/mockData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    // Frontend validation check
    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }

    if (!formData.email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (formData.message.trim().length < 5) {
      setStatus('error');
      setErrorMessage('Message must be at least 5 characters long.');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network error occurred. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative bg-cyber-bg overflow-hidden border-t border-cyber-purple-electric/20">
      {/* Background Cyber Glow */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyber-purple-electric/15 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2 text-cyber-cyan font-mono text-xs tracking-widest uppercase">
            <Mail className="w-4 h-4" />
            <span>06. TRANSMIT MESSAGE</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-cyber-text tracking-wide uppercase">
            LET'S CREATE <span className="text-cyber-pink">EXTRAORDINARY.</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-pink via-cyber-cyan to-transparent rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-orbitron font-bold text-xl text-cyber-cyan uppercase tracking-wide">
                INITIATE DIRECT CONNECTION
              </h3>
              <p className="font-inter text-sm text-cyber-muted leading-relaxed">
                Whether you have an internship opportunity, software development project, research collaboration, or technical inquiry, feel free to drop a message.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4 font-mono text-xs">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center space-x-4 p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 hover:border-cyber-cyan transition-all text-cyber-text"
              >
                <div className="p-3 rounded-lg bg-cyber-purple-deep border border-cyber-cyan/30 text-cyber-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-cyber-muted text-[10px] uppercase block">EMAIL ADDRESS</span>
                  <span className="font-bold text-sm text-cyber-cyan">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center space-x-4 p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 hover:border-cyber-pink transition-all text-cyber-text"
              >
                <div className="p-3 rounded-lg bg-cyber-purple-deep border border-cyber-pink/30 text-cyber-pink">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-cyber-muted text-[10px] uppercase block">PHONE NUMBER</span>
                  <span className="font-bold text-sm text-cyber-pink">{PERSONAL_INFO.phone}</span>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/30 text-cyber-text">
                <div className="p-3 rounded-lg bg-cyber-purple-deep border border-cyber-green/30 text-cyber-green">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-cyber-muted text-[10px] uppercase block">LOCATION</span>
                  <span className="font-bold text-sm text-cyber-green">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Social Icons Links */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINKEDIN"
                className="p-3 rounded-xl bg-cyber-purple-deep border border-cyber-purple-electric/50 text-cyber-text hover:border-cyber-cyan hover:text-cyber-cyan hover:shadow-[0_0_15px_#00F5FF] transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB"
                className="p-3 rounded-xl bg-cyber-purple-deep border border-cyber-purple-electric/50 text-cyber-text hover:border-cyber-pink hover:text-cyber-pink hover:shadow-[0_0_15px_#FF00AA] transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl bg-cyber-purple-deep/40 border border-cyber-purple-electric/40 backdrop-blur-xl space-y-6 shadow-2xl relative"
            >
              {/* Form Status Notifications */}
              {status === 'success' && (
                <div className="p-4 rounded-xl bg-cyber-green/10 border border-cyber-green text-cyber-green flex items-center space-x-3 font-mono text-xs animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>MESSAGE SENT ✓ Thank you! I will get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-cyber-pink/10 border border-cyber-pink text-cyber-pink flex items-center space-x-3 font-mono text-xs animate-in fade-in">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-cyber-muted uppercase tracking-wider block">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nandana Prabhakaran"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cyber-bg/90 border border-cyber-purple-electric/50 text-cyber-text font-inter text-sm focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all placeholder:text-cyber-muted/40"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs text-cyber-muted uppercase tracking-wider block">
                    YOUR EMAIL *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nandanaprabha24@gmail.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cyber-bg/90 border border-cyber-purple-electric/50 text-cyber-text font-inter text-sm focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all placeholder:text-cyber-muted/40"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-cyber-muted uppercase tracking-wider block">
                  SUBJECT
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Development Collaboration / Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-cyber-bg/90 border border-cyber-purple-electric/50 text-cyber-text font-inter text-sm focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all placeholder:text-cyber-muted/40"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-cyber-muted uppercase tracking-wider block">
                  MESSAGE *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, internship role, or inquiry..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-cyber-bg/90 border border-cyber-purple-electric/50 text-cyber-text font-inter text-sm focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all placeholder:text-cyber-muted/40 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                data-cursor="SEND"
                className="w-full py-4 rounded-xl font-orbitron font-extrabold text-sm tracking-wider text-white bg-gradient-to-r from-cyber-purple-electric via-cyber-pink to-cyber-cyan hover:shadow-[0_0_35px_rgba(0,245,255,0.8)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 border border-cyber-cyan/50 disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <span className="animate-pulse">TRANSMITTING MESSAGE...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
