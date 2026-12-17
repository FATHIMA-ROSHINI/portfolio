import React, { useState } from 'react';
import type { ThemeName } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface NavbarProps {
  theme: ThemeName;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#connect' }
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 86%, transparent)',
        borderColor: 'var(--border-hairline)'
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-display italic text-lg transition-transform duration-300 group-hover:scale-105"
            style={{
              backgroundColor: 'var(--fg-primary)',
              color: 'var(--bg-page)'
            }}
          >
            FR
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-sm tracking-tight" style={{ color: 'var(--fg-primary)' }}>
              {PERSONAL_INFO.shortName}
            </div>
            <div className="font-mono-meta text-[10px]" style={{ color: 'var(--fg-muted)' }}>
              Web · Apps · AI · Robotics
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-[13px] font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full transition-colors duration-200 hover:bg-[var(--bg-subtle)]"
              style={{ color: 'var(--fg-secondary)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--fg-primary)'
            }}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <a
            href="#connect"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold btn-primary"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--fg-primary)'
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EXPO_EASE }}
            className="md:hidden overflow-hidden border-t px-5 py-4 space-y-1"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--bg-subtle)]"
                style={{ color: 'var(--fg-primary)' }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#connect"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full text-xs font-semibold btn-primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
