import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { ThemeName } from '../types/portfolio';
import { DotPortraitCanvas } from './DotPortraitCanvas';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface HeroSectionProps {
  theme: ThemeName;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme }) => {
  const [portraitMode, setPortraitMode] = useState<'dots' | 'photo'>('dots');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="top" className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column (inspired by andreysol.in) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EXPO_EASE }}
            className="lg:col-span-4 space-y-6 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 font-mono-meta text-xs" style={{ color: 'var(--fg-secondary)' }}>
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--emerald)' }}
              />
              <span>Available for freelance</span>
            </div>

            <div className="space-y-4">
              <h1 className="sr-only">{PERSONAL_INFO.name} — Freelance Web, App, AI &amp; Robotics Developer</h1>
              <p
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.08]"
                style={{ color: 'var(--fg-primary)' }}
              >
                Freelance developer,{' '}
                <span style={{ color: 'var(--accent)' }}>
                  AI &amp; robotics builder.
                </span>
              </p>
              <p className="text-sm sm:text-[15px] font-medium leading-relaxed max-w-sm" style={{ color: 'var(--fg-secondary)' }}>
                I build custom websites, cross-platform Flutter apps, applied AI/ML systems, and ESP32 hardware prototypes. Below are my services, shipped builds, and GitHub work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 btn-primary"
              >
                <span>Explore work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--fg-muted)' }}>
                or scroll down
              </span>
            </div>
          </motion.div>

          {/* Center Interactive Dot-Portrait / Studio Photo Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: EXPO_EASE }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <div className="relative mx-auto w-full max-w-[440px] aspect-[4/4.6] rounded-3xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-page)' }}>
              {/* Dot-matrix canvas layer */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  portraitMode === 'dots' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <DotPortraitCanvas imageSrc={PERSONAL_INFO.avatarFull} theme={theme} />
              </div>

              {/* Crisp studio photo layer */}
              <img
                src={PERSONAL_INFO.avatarFull}
                alt={PERSONAL_INFO.name}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
                  portraitMode === 'photo' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />

              {/* Subtle mode toggle */}
              <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1 p-1 rounded-full border backdrop-blur-md" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-page) 82%, transparent)', borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => setPortraitMode('dots')}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono-meta inline-flex items-center gap-1 transition-colors"
                  style={
                    portraitMode === 'dots'
                      ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                      : { color: 'var(--fg-secondary)' }
                  }
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Dots</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortraitMode('photo')}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono-meta inline-flex items-center gap-1 transition-colors"
                  style={
                    portraitMode === 'photo'
                      ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                      : { color: 'var(--fg-secondary)' }
                  }
                >
                  <ImageIcon className="w-3 h-3" />
                  <span>Photo</span>
                </button>
              </div>

              <div
                className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full font-mono-meta text-[10px] border backdrop-blur-md pointer-events-none"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--bg-page) 82%, transparent)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--fg-secondary)'
                }}
              >
                {portraitMode === 'dots' ? 'Move cursor over portrait' : 'Kerala, India · Remote'}
              </div>
            </div>
          </motion.div>

          {/* Right Quick Spec & Direct Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EXPO_EASE }}
            className="lg:col-span-3 space-y-6 order-3"
          >
            <div>
              <div className="font-mono-meta text-[11px] mb-2" style={{ color: 'var(--fg-muted)' }}>
                Focus areas
              </div>
              <ul className="space-y-1.5 text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
                {['Websites & 3D WebGL', 'Cross-Platform Flutter Apps', 'Applied AI, ML & Agents', 'ESP32 & Robotics Hardware'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-2 h-[1px]" style={{ backgroundColor: 'var(--accent)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                Direct contact
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono-meta transition-colors hover:bg-[var(--bg-subtle)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--fg-primary)'
                }}
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--fg-muted)' }} />
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 btn-secondary"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 btn-secondary"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <a
                href="#connect"
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 btn-primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Condensed Editorial Name Banner + Stats Strip */}
        <div className="mt-14 pt-8 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] uppercase tracking-tight font-extrabold" style={{ color: 'var(--fg-primary)' }}>
              {PERSONAL_INFO.name}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8 shrink-0">
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl sm:text-3xl leading-none" style={{ color: 'var(--fg-primary)' }}>
                    {stat.value}
                  </div>
                  <div className="font-mono-meta text-[11px] mt-1.5" style={{ color: 'var(--fg-secondary)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
