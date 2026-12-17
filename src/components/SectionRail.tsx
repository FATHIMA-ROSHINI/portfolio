import React, { useEffect, useState } from 'react';

interface RailStop {
  id: string;
  tag: string;
  label: string;
}

const RAIL_STOPS: RailStop[] = [
  { id: 'top', tag: 'Hi', label: 'Intro' },
  { id: 'services', tag: '01', label: 'Services' },
  { id: 'work', tag: '02', label: 'Work' },
  { id: 'reviews', tag: '03', label: 'Reviews' },
  { id: 'about', tag: '04', label: 'Background' },
  { id: 'connect', tag: '05', label: 'Contact' }
];

export const SectionRail: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.38;
      let current = 0;
      for (let i = 0; i < RAIL_STOPS.length; i++) {
        const el = document.getElementById(RAIL_STOPS[i].id);
        if (el && el.offsetTop <= scrollMid) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStop = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const progressPercent = (activeIndex / Math.max(RAIL_STOPS.length - 1, 1)) * 100;

  return (
    <nav
      aria-label="Portfolio sections"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center px-4 py-2.5 rounded-full border backdrop-blur-md shadow-lg"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 84%, transparent)',
        borderColor: 'var(--border-hairline)',
        width: 'min(640px, calc(100vw - 48px))'
      }}
    >
      <div className="relative w-full">
        {/* Progress hairline track */}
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
            const active = idx === activeIndex;
            const passed = idx <= activeIndex;
            return (
              <li key={stop.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => scrollToStop(stop.id)}
                  className="group flex flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border transition-all duration-300 flex items-center justify-center"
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
                      transform: active ? 'scale(1.18)' : 'scale(1)'
                    }}
                  />
                  <span className="flex items-baseline gap-1 font-mono-meta text-[10px] leading-none whitespace-nowrap">
                    <span style={{ color: active ? 'var(--accent)' : 'var(--fg-muted)' }}>
                      {stop.tag}
                    </span>
                    <span
                      className="font-sans-ui font-medium transition-colors"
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
    </nav>
  );
};
