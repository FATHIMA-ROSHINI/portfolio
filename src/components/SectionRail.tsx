import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { RAIL_STOPS } from '../data/portfolioData';
import { AnimatePresence, motion } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface SectionRailProps {
  activePage: number;
  onSelectPage: (pageIndex: number) => void;
}

export const SectionRail: React.FC<SectionRailProps> = ({ activePage, onSelectPage }) => {
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);
  const railRef = useRef<HTMLElement>(null);
  const progressPercent = (activePage / Math.max(RAIL_STOPS.length - 1, 1)) * 100;

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (railRef.current && !railRef.current.contains(e.target as Node)) {
        setMobilePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  return (
    <nav
      ref={railRef}
      aria-label="Portfolio page timeline"
      className="fixed left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border backdrop-blur-md shadow-xl"
      style={{
        bottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 88%, transparent)',
        borderColor: 'var(--border-hairline)',
        width: 'min(760px, calc(100vw - 24px))'
      }}
    >
      <button
        type="button"
        onClick={() => {
          setMobilePickerOpen(false);
          onSelectPage(Math.max(0, activePage - 1));
        }}
        disabled={activePage === 0}
        aria-label="Previous page"
        className="p-2 rounded-full border transition-colors disabled:opacity-30 hover:bg-[var(--bg-subtle)] shrink-0"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Desktop horizontal rail */}
      <div className="relative flex-1 hidden md:block">
        <div
          className="absolute top-[7px] left-3 right-3 h-[1px]"
          style={{ backgroundColor: 'var(--border-hairline)' }}
        >
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: 'var(--accent)'
            }}
          />
        </div>

        <ol className="relative flex items-start justify-between list-none m-0 p-0">
          {RAIL_STOPS.map((stop, idx) => {
            const active = idx === activePage;
            const passed = idx <= activePage;
            return (
              <li key={stop.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onSelectPage(idx)}
                  className="group flex flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border transition-all duration-300"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent)'
                        : passed
                        ? 'var(--fg-primary)'
                        : 'var(--bg-page)',
                      borderColor: active
                        ? 'var(--accent)'
                        : passed
                        ? 'var(--fg-primary)'
                        : 'var(--border-strong)',
                      transform: active ? 'scale(1.2)' : 'scale(1)'
                    }}
                  />
                  <span className="flex items-baseline gap-1 font-mono-meta text-[10px] leading-none whitespace-nowrap">
                    <span style={{ color: active ? 'var(--accent)' : 'var(--fg-muted)' }}>
                      {stop.tag}
                    </span>
                    <span
                      className="font-sans-ui font-semibold transition-colors"
                      style={{ color: active ? 'var(--fg-primary)' : 'var(--fg-secondary)' }}
                    >
                      {stop.label}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile 1-tap quick-jump trigger + upward menu */}
      <div className="relative flex-1 flex md:hidden justify-center">
        <button
          type="button"
          onClick={() => setMobilePickerOpen((prev) => !prev)}
          className="px-3 py-1 rounded-full flex items-center gap-1.5 font-mono-meta text-xs"
          style={{ color: 'var(--fg-primary)' }}
          aria-expanded={mobilePickerOpen}
        >
          <span style={{ color: 'var(--accent)' }}>{RAIL_STOPS[activePage].tag}</span>
          <span className="font-sans-ui font-bold">{RAIL_STOPS[activePage].label}</span>
          <span style={{ color: 'var(--fg-muted)' }}>
            ({activePage + 1}/{RAIL_STOPS.length})
          </span>
          <ChevronUp
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              mobilePickerOpen ? 'rotate-180' : ''
            }`}
            style={{ color: 'var(--fg-muted)' }}
          />
        </button>

        <AnimatePresence>
          {mobilePickerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EXPO_EASE }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 w-56 rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 95%, transparent)',
                borderColor: 'var(--border-strong)'
              }}
            >
              {RAIL_STOPS.map((stop, idx) => {
                const active = idx === activePage;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      setMobilePickerOpen(false);
                      onSelectPage(idx);
                    }}
                    className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-xs transition-colors"
                    style={
                      active
                        ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                        : { color: 'var(--fg-primary)' }
                    }
                  >
                    <span className="font-semibold">{stop.label}</span>
                    <span
                      className="font-mono-meta text-[10px]"
                      style={{ color: active ? 'var(--bg-page)' : 'var(--accent)' }}
                    >
                      {stop.tag}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={() => {
          setMobilePickerOpen(false);
          onSelectPage(Math.min(RAIL_STOPS.length - 1, activePage + 1));
        }}
        disabled={activePage === RAIL_STOPS.length - 1}
        aria-label="Next page"
        className="p-2 rounded-full border transition-colors disabled:opacity-30 hover:bg-[var(--bg-subtle)] shrink-0"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
