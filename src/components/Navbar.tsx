import React, { useState, useRef, useEffect } from 'react';
import type { ThemeName, ThreeDConfig } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Sparkles,
  Contrast,
  Terminal as TerminalIcon,
  Command,
  Menu,
  X,
  Volume2,
  VolumeX,
  ArrowUpRight
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface NavbarProps {
  theme: ThemeName;
  onThemeChange: (t: ThemeName) => void;
  threeDConfig: ThreeDConfig;
  onToggle3D: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

const THEMES: { id: ThemeName; label: string; swatch: string }[] = [
  { id: 'obsidian-bw', label: 'Obsidian Gold', swatch: '#f5c542' },
  { id: 'stealth-matte', label: 'Stealth Gold', swatch: '#eab308' },
  { id: 'titanium-chrome', label: 'Champagne Gold', swatch: '#fde08d' }
];

const NAV_LINKS = [
  { label: 'SYSTEMS', href: '#services' },
  { label: 'ARMORY', href: '#work' },
  { label: 'REVIEWS & COLLAB', href: '#reviews' },
  { label: 'DOSSIER', href: '#about' },
  { label: 'CONNECT', href: '#connect' }
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onThemeChange,
  threeDConfig,
  onToggle3D,
  soundMuted,
  onToggleSound,
  onOpenCommandPalette,
  onOpenTerminal
}) => {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-400/25 bg-black/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-full border border-amber-400/80 bg-black flex items-center justify-center relative group-hover:scale-105 transition-transform shadow-[0_0_18px_rgba(245,197,66,0.28)]">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(245,197,66,0.9)]" />
          </div>
          <div className="leading-tight">
            <div className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-white uppercase">
              {PERSONAL_INFO.shortName}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
              <span>MARK-FR // WEB &amp; AI STUDIO</span>
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 text-[11px] font-mono tracking-widest text-zinc-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-lg hover:text-amber-300 hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/20 text-[11px] font-mono text-zinc-300 hover:text-amber-300 hover:border-amber-400/60 transition-colors"
            title="Open HUD Command Palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden md:inline">CTRL+K</span>
          </button>

          <button
            onClick={() => {
              audioEngine.playKeyPress();
              onToggle3D();
            }}
            className={`p-2 rounded-lg border transition-colors ${
              threeDConfig.enabled
                ? 'border-amber-400 bg-amber-400 text-black'
                : 'border-white/20 text-zinc-400 hover:text-white'
            }`}
            title={threeDConfig.enabled ? '3D Arc Reactor Active' : 'Enable 3D Arc Reactor'}
            aria-label="Toggle 3D Background"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <div className="relative" ref={themeMenuRef}>
            <button
              onClick={() => {
                audioEngine.playKeyPress();
                setThemeMenuOpen((prev) => !prev);
              }}
              className="p-2 rounded-lg border border-white/20 text-amber-300 hover:border-amber-400/60 transition-colors"
              title="Gold & Black Finish"
              aria-label="Switch Theme"
            >
              <Contrast className="w-4 h-4" />
            </button>

            {themeMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl glass-panel shadow-2xl p-1.5 z-50 animate-fade-in">
                <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300 px-2.5 py-1.5 border-b border-white/15">
                  Armor Finish
                </div>
                {THEMES.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      audioEngine.playTabSwitch();
                      onThemeChange(item.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full mt-0.5 px-2.5 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-colors ${
                      theme === item.id
                        ? 'bg-amber-400 text-black font-bold'
                        : 'text-zinc-200 hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/40"
                      style={{ backgroundColor: item.swatch }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => {
              audioEngine.playKeyPress();
              onToggleSound();
            }}
            className="hidden sm:inline-flex p-2 rounded-lg border border-white/20 text-zinc-300 hover:text-amber-300 transition-colors"
            title={soundMuted ? 'Unmute HUD Audio' : 'Mute HUD Audio'}
            aria-label="Toggle Sound"
          >
            {soundMuted ? (
              <VolumeX className="w-4 h-4 text-zinc-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-300" />
            )}
          </button>

          <button
            onClick={onOpenTerminal}
            className="hidden sm:inline-flex p-2 rounded-lg border border-white/20 text-zinc-300 hover:text-amber-300 hover:border-amber-400/50 transition-colors"
            title="Open Stark HUD CLI"
            aria-label="Open Developer Terminal"
          >
            <TerminalIcon className="w-4 h-4" />
          </button>

          <a
            href="#connect"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider hover:bg-amber-300 transition-all shadow-[0_0_20px_rgba(245,197,66,0.28)]"
          >
            <span>Deploy Build</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-amber-400/40 text-amber-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-400/20 bg-black/95 backdrop-blur-xl px-4 py-4 space-y-2 animate-fade-in">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-xs font-mono tracking-widest text-zinc-200 hover:bg-white/10 hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="flex-1 py-2.5 rounded-xl border border-white/20 text-xs font-mono text-white flex items-center justify-center gap-1.5"
            >
              <TerminalIcon className="w-3.5 h-3.5 text-amber-300" /> HUD CLI
            </button>
            <a
              href="#connect"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono text-center uppercase"
            >
              Deploy Build
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
