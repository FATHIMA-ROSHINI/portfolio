import React, { useState } from 'react';
import type { ThemeName } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Sun, Moon, Menu, X } from 'lucide-react';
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
  { label: 'Background', href: '#about' },
  { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, external: false },
  { label: 'GitHub', href: PERSONAL_INFO.github, external: true },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, external: true }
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
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-base font-extrabold tracking-tight hover:underline underline-offset-4 shrink-0"
          style={{ color: 'var(--fg-primary)' }}
        >
          {PERSONAL_INFO.shortName}
        </a>

        <div className="flex items-center gap-5">
          <nav className="hidden lg:flex items-center gap-5 text-[13px] font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="transition-colors hover:underline underline-offset-4"
                style={{ color: 'var(--fg-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-2.5 py-1.5 rounded-full border text-[11px] font-mono-meta inline-flex items-center gap-1.5 transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--fg-primary)'
              }}
              title={theme === 'dark' ? 'Switch to paper light tone' : 'Switch to ink dark tone'}
              aria-label="Toggle color tone"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Paper' : 'Ink'}</span>
            </button>

            <a
              href="#connect"
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold btn-primary"
            >
              Hire / Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full border"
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
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EXPO_EASE }}
            className="lg:hidden overflow-hidden border-t px-5 py-4 space-y-1"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-[var(--bg-subtle)]"
                style={{ color: 'var(--fg-primary)' }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#connect"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-2.5 rounded-full text-xs font-semibold btn-primary"
              >
                Hire / Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
