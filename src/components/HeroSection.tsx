import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface HeroSectionProps {
  hasPortraitInteracted: boolean;
  onNavigatePage: (pageIndex: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  hasPortraitInteracted,
  onNavigatePage
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="relative min-h-[calc(100dvh-3.5rem)] flex flex-col justify-between pt-3 pb-24 sm:pt-6 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex-1 grid lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="lg:col-span-4 space-y-5 order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 font-mono-meta text-xs" style={{ color: 'var(--fg-secondary)' }}>
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--emerald)' }}
            />
            <span>Available for freelance</span>
          </div>

          <div className="space-y-3.5">
            <h1 className="sr-only">{PERSONAL_INFO.name} — Freelance Web, App, AI &amp; Robotics Developer</h1>
            <p
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.06]"
              style={{ color: 'var(--fg-primary)' }}
            >
              Freelance developer,{' '}
              <span style={{ color: 'var(--accent)' }}>
                AI &amp; robotics builder.
              </span>
            </p>
            <p className="text-sm sm:text-[15px] font-medium leading-relaxed max-w-sm" style={{ color: 'var(--fg-secondary)' }}>
              I build custom websites, cross-platform Flutter apps, applied AI/ML systems, and ESP32 hardware prototypes. Step sideways to explore services, shipped builds, and GitHub work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigatePage(1)}
              className="px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 btn-primary"
            >
              <span>Start at 01 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--fg-muted)' }}>
              or scroll / swipe →
            </span>
          </div>
        </motion.div>

        {/* Center Open Stage for DotStageCanvas Portrait */}
        <div
          data-portrait-zone="true"
          className="lg:col-span-5 order-1 lg:order-2 flex items-end justify-center min-h-[250px] sm:min-h-[320px] lg:min-h-[380px] relative"
        >
          <div
            className={`mb-2 px-3 py-1 rounded-full font-mono-meta text-[10px] border backdrop-blur-md pointer-events-none transition-opacity duration-500 ${
              hasPortraitInteracted ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-page) 80%, transparent)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--fg-secondary)'
            }}
          >
            <span className="hidden sm:inline">Move cursor across portrait to reveal photo</span>
            <span className="sm:hidden">Touch portrait to reveal photo</span>
          </div>
        </div>

        {/* Right Quick Spec & Direct Links Column */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EXPO_EASE }}
          className="lg:col-span-3 space-y-5 order-3"
        >
          <div>
            <div className="font-mono-meta text-[11px] mb-2" style={{ color: 'var(--fg-muted)' }}>
              Focus areas
            </div>
            <ul className="space-y-1.5 text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
              {[
                { label: 'Websites & 3D WebGL', page: 2 },
                { label: 'Cross-Platform Flutter Apps', page: 2 },
                { label: 'Applied AI, ML & Agents', page: 2 },
                { label: 'ESP32 & Robotics Hardware', page: 2 }
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2.5">
                  <span className="w-2 h-[1px]" style={{ backgroundColor: 'var(--accent)' }} />
                  <button
                    type="button"
                    onClick={() => onNavigatePage(item.page)}
                    className="text-left hover:underline underline-offset-4"
                  >
                    {item.label}
                  </button>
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
                color: 'var(--fg-primary)',
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 75%, transparent)'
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

            <button
              type="button"
              onClick={() => onNavigatePage(6)}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 btn-primary"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bold Editorial Name Banner + Stats Strip */}
      <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[0.95] uppercase tracking-tight font-extrabold" style={{ color: 'var(--fg-primary)' }}>
            {PERSONAL_INFO.name}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 lg:gap-8 shrink-0">
            {PERSONAL_INFO.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl leading-none" style={{ color: 'var(--fg-primary)' }}>
                  {stat.value}
                </div>
                <div className="font-mono-meta text-[11px] mt-1" style={{ color: 'var(--fg-secondary)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
