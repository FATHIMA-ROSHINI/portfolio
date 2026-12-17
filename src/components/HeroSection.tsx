import React, { useState, useRef } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { ThemeName } from '../types/portfolio';
import { AmbientHeroCanvas } from './AmbientHeroCanvas';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  ArrowUpRight,
  ArrowDownRight,
  Check,
  Copy,
  Mail,
  MapPin
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EXPO_EASE, maskLineVariants } from '../utils/motion';

interface HeroSectionProps {
  theme: ThemeName;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme }) => {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      <AmbientHeroCanvas theme={theme} />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EXPO_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--fg-secondary)'
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--emerald)' }}
              />
              <span>Available for freelance &amp; collaborations</span>
            </motion.div>

            <div className="space-y-5">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    custom={0.06}
                    variants={maskLineVariants}
                    initial="hidden"
                    animate="visible"
                    className="block"
                  >
                    Crafting thoughtful <em className="italic" style={{ color: 'var(--accent)' }}>websites,</em>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    custom={0.16}
                    variants={maskLineVariants}
                    initial="hidden"
                    animate="visible"
                    className="block"
                  >
                    Flutter apps, <em className="italic" style={{ color: 'var(--accent)' }}>AI systems</em>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    custom={0.26}
                    variants={maskLineVariants}
                    initial="hidden"
                    animate="visible"
                    className="block"
                  >
                    &amp; robotics hardware.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.34, ease: EXPO_EASE }}
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: 'var(--fg-secondary)' }}
              >
                I&apos;m <strong className="font-semibold" style={{ color: 'var(--fg-primary)' }}>{PERSONAL_INFO.name}</strong> — Full-Stack Developer, AI/ML Engineer, and Robotics Builder. I partner with founders and teams to take ideas from clean prototypes to live, production-ready products.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: EXPO_EASE }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#connect"
                className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 btn-primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 btn-secondary"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Profile Frame */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EXPO_EASE }}
            className="lg:col-span-5"
          >
            <div className="editorial-card rounded-3xl p-4 sm:p-5 space-y-4">
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden group" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <img
                  src={PERSONAL_INFO.avatarFull}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(17,17,16,0.72) 0%, rgba(17,17,16,0.12) 45%, transparent 100%)'
                  }}
                />

                <div className="absolute top-3.5 left-3.5">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-mono-meta font-medium backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(22, 22, 20, 0.78)',
                      color: '#FAF9F6'
                    }}
                  >
                    FREELANCE WEB, AI &amp; ROBOTICS
                  </span>
                </div>

                <div
                  className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl backdrop-blur-md flex items-center gap-3 border"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <img
                    src={PERSONAL_INFO.avatarPortrait}
                    alt="Fathima Roshini portrait"
                    className="w-11 h-11 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm truncate" style={{ color: 'var(--fg-primary)' }}>
                      {PERSONAL_INFO.name}
                    </div>
                    <div className="text-xs flex items-center gap-1 truncate" style={{ color: 'var(--fg-secondary)' }}>
                      <MapPin className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
                      <span>Kerala, India · Remote Worldwide</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono-meta transition-colors hover:bg-[var(--bg-subtle)]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--fg-primary)'
                  }}
                  title="Copy email address"
                >
                  <Mail className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="truncate max-w-[185px]">{PERSONAL_INFO.email}</span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" style={{ color: 'var(--fg-muted)' }} />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--fg-primary)'
                    }}
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--fg-primary)'
                    }}
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Architectural Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5, ease: EXPO_EASE }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 px-4 sm:px-6 ${
                idx % 2 === 1 ? 'border-l lg:border-l' : idx > 0 ? 'lg:border-l' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0' : ''}`}
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="font-mono-meta text-[11px] mb-1" style={{ color: 'var(--fg-muted)' }}>
                0{idx + 1}
              </div>
              <div className="font-display text-3xl sm:text-4xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                {stat.value}
              </div>
              <div className="text-xs font-semibold mt-1" style={{ color: 'var(--fg-primary)' }}>
                {stat.label}
              </div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--fg-secondary)' }}>
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
