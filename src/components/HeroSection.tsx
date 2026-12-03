import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { ThreeDConfig } from '../types/portfolio';
import { Tilt3DCard } from './Tilt3DCard';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Mail,
  MessageSquareHeart,
  Shield,
  Crosshair,
  MapPin
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface HeroSectionProps {
  threeDConfig: ThreeDConfig;
  onChange3DShape: (shape: ThreeDConfig['shape']) => void;
}

const SHAPE_OPTIONS: { id: ThreeDConfig['shape']; label: string }[] = [
  { id: 'arcReactor', label: 'ARC REACTOR' },
  { id: 'armorLattice', label: 'MARK-VII LATTICE' },
  { id: 'hudGlobe', label: 'HUD GLOBE' },
  { id: 'gyroCore', label: 'GYRO CORE' }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  threeDConfig,
  onChange3DShape
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    audioEngine.playKeyPress();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="top" className="relative pt-10 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Lady Iron Man Pitch */}
        <div className="lg:col-span-7 space-y-7 z-10">
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-amber-400/45 bg-black/80 backdrop-blur-md text-[11px] font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
            <span className="text-amber-300 font-bold">LADY IRON MAN STUDIO</span>
            <span className="text-zinc-500">//</span>
            <span className="text-white">FREELANCE WEB &amp; AI ARCHITECT</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight leading-[1.03] text-white uppercase">
              Precision <span className="text-gradient-accent">3D Websites</span> &amp; AI Systems Built Like Armor.
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              I&apos;m <strong className="text-white">{PERSONAL_INFO.name}</strong> — Full-Stack Developer &amp; B.Tech AI Engineer. Forged in obsidian black, crisp white, and gold, I build high-converting 3D landing pages, Flutter/React apps, and AI products for founders ready to stand out.
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#connect"
              onClick={() => audioEngine.playTabSwitch()}
              className="px-6 py-3.5 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:bg-amber-300 transition-all shadow-[0_0_32px_rgba(245,197,66,0.3)] active:scale-[0.98]"
            >
              <Shield className="w-4 h-4" />
              <span>Commission a Website</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#work"
              onClick={() => audioEngine.playKeyPress()}
              className="px-6 py-3.5 rounded-xl border border-white/25 bg-black/75 text-white font-semibold text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:border-amber-400 hover:text-amber-300 transition-all"
            >
              <Layers className="w-4 h-4 text-amber-300" />
              <span>Inspect &amp; Review Work</span>
            </a>

            <a
              href="#reviews"
              onClick={() => audioEngine.playKeyPress()}
              className="px-5 py-3.5 rounded-xl border border-amber-400/35 text-amber-200 hover:text-black hover:bg-amber-400 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
            >
              <MessageSquareHeart className="w-4 h-4" />
              <span>Collaborate</span>
            </a>
          </div>

          {/* Interactive 3D Arc Reactor Mode Switcher */}
          <div className="pt-2 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-zinc-400">
              <Crosshair className="w-3.5 h-3.5 text-amber-300" />
              <span>HUD 3D Core Selector — Live WebGL Geometry:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SHAPE_OPTIONS.map((opt) => {
                const active = threeDConfig.shape === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      audioEngine.playKeyPress();
                      onChange3DShape(opt.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono tracking-wider transition-all ${
                      active
                        ? 'bg-amber-400 text-black font-bold shadow-[0_0_18px_rgba(245,197,66,0.35)]'
                        : 'border border-white/15 bg-black/70 text-zinc-300 hover:text-amber-300 hover:border-amber-400/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Gold & Black Lady Iron Man Identity HUD Card */}
        <div className="lg:col-span-5 z-10">
          <Tilt3DCard className="hud-frame rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-400 border-b border-amber-400/20 pb-2.5">
              <span>UNIT // {PERSONAL_INFO.monogram}</span>
              <span className="text-amber-300 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                ARC POWER: 100%
              </span>
            </div>

            <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden border border-amber-400/25 bg-black group">
              <img
                src={PERSONAL_INFO.avatarFull}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top grayscale contrast-125 brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

              {/* Gold HUD Arc Reticle */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full border border-amber-400/55 flex items-center justify-center pointer-events-none">
                <div className="w-6 h-6 rounded-full border border-dashed border-amber-300 animate-spin-slow" />
              </div>

              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-amber-400/45 text-[10px] font-mono uppercase tracking-widest text-amber-300">
                  OZMO INNOVATIONS INTERN
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-black/90 backdrop-blur-md border border-amber-400/30 flex items-center gap-3">
                <img
                  src={PERSONAL_INFO.avatarPortrait}
                  alt="Fathima Roshini monochrome portrait"
                  className="w-12 h-12 rounded-lg object-cover grayscale contrast-125 border border-amber-400/50 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-heading font-bold text-sm text-white truncate uppercase tracking-wide">
                    {PERSONAL_INFO.name}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-300 flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                    <span>Kerala, India • Remote Worldwide</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-amber-400/15 border border-amber-400/30 text-xs font-mono text-white transition-colors"
                title="Copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <span className="truncate max-w-[180px]">{PERSONAL_INFO.email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-amber-400 hover:text-black border border-white/15 text-zinc-200 transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-amber-400 hover:text-black border border-white/15 text-zinc-200 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* Telemetry Metrics Strip */}
      <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {PERSONAL_INFO.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className="hud-frame glass-panel rounded-xl p-5 hover:border-amber-400/60 transition-colors"
          >
            <div className="text-[10px] font-mono text-amber-300/80 uppercase tracking-widest mb-1">
              SYS-0{idx + 1}
            </div>
            <div className="text-2xl sm:text-3xl font-heading font-black text-white">
              {stat.value}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-200 mt-1">
              {stat.label}
            </div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{stat.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
