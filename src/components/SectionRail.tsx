import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RAIL_STOPS } from '../data/portfolioData';

interface SectionRailProps {
  activePage: number;
  onSelectPage: (pageIndex: number) => void;
}

export const SectionRail: React.FC<SectionRailProps> = ({ activePage, onSelectPage }) => {
  const progressPercent = (activePage / Math.max(RAIL_STOPS.length - 1, 1)) * 100;

  return (
    <nav
      aria-label="Portfolio page timeline"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-3 sm:px-4 py-2 rounded-full border backdrop-blur-md shadow-xl"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 86%, transparent)',
        borderColor: 'var(--border-hairline)',
        width: 'min(760px, calc(100vw - 24px))'
      }}
    >
      <button
        type="button"
        onClick={() => onSelectPage(Math.max(0, activePage - 1))}
        disabled={activePage === 0}
        aria-label="Previous page"
        className="p-1.5 rounded-full border transition-colors disabled:opacity-30 hover:bg-[var(--bg-subtle)] shrink-0"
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

      {/* Compact mobile rail indicator */}
      <div className="flex-1 flex md:hidden items-center justify-center gap-2 font-mono-meta text-xs">
        <span style={{ color: 'var(--accent)' }}>{RAIL_STOPS[activePage].tag}</span>
        <span className="font-sans-ui font-bold" style={{ color: 'var(--fg-primary)' }}>
          {RAIL_STOPS[activePage].label}
        </span>
        <span style={{ color: 'var(--fg-muted)' }}>
          ({activePage + 1}/{RAIL_STOPS.length})
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelectPage(Math.min(RAIL_STOPS.length - 1, activePage + 1))}
        disabled={activePage === RAIL_STOPS.length - 1}
        aria-label="Next page"
        className="p-1.5 rounded-full border transition-colors disabled:opacity-30 hover:bg-[var(--bg-subtle)] shrink-0"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
