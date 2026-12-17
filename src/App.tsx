import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  ThemeName,
  Project,
  WorkReview,
  CollabDraft
} from './types/portfolio';
import { PERSONAL_INFO, RAIL_STOPS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { DotStageCanvas } from './components/DotStageCanvas';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkShowcase } from './components/WorkShowcase';
import { ArchiveSection } from './components/ArchiveSection';
import { ReviewCollabHub } from './components/ReviewCollabHub';
import { CredentialsSection } from './components/CredentialsSection';
import { ConnectSection } from './components/ConnectSection';
import { ProjectReviewModal } from './components/ProjectReviewModal';
import { SectionRail } from './components/SectionRail';
import { fetchPublicReviews, submitWorkReview } from './utils/api';
import { EXPO_EASE } from './utils/motion';

const REVIEWS_STORAGE_KEY = 'fathima_portfolio_reviews_v1';
const THEME_STORAGE_KEY = 'fr_portfolio_theme';
const TOTAL_PAGES = RAIL_STOPS.length;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? '6vw' : '-6vw',
    opacity: 0
  }),
  center: {
    x: '0vw',
    opacity: 1
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? '-6vw' : '6vw',
    opacity: 0
  })
};

function getPageFromHash(): number {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (!hash) return 0;
  const idx = RAIL_STOPS.findIndex((s) => s.id === hash);
  return idx >= 0 ? idx : 0;
}

export function App() {
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activePage, setActivePage] = useState<number>(() => getPageFromHash());
  const [direction, setDirection] = useState(1);
  const [hasPortraitInteracted, setHasPortraitInteracted] = useState(false);

  const [reviews, setReviews] = useState<WorkReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as WorkReview[]) : [];
    } catch {
      return [];
    }
  });
  const [reviewsBackendLive, setReviewsBackendLive] = useState(false);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'overview' | 'review'>('overview');
  const [collabDraft, setCollabDraft] = useState<CollabDraft | null>(null);

  const panelScrollRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; inPortrait: boolean } | null>(null);

  const navigateToPage = useCallback((targetPage: number, updateHash = true) => {
    setActivePage((prev) => {
      const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, targetPage));
      if (clamped === prev) return prev;
      setDirection(clamped > prev ? 1 : -1);
      if (updateHash && typeof window !== 'undefined') {
        const stopId = RAIL_STOPS[clamped].id;
        const nextHash = clamped === 0 ? window.location.pathname + window.location.search : `#${stopId}`;
        window.history.pushState(null, '', nextHash);
      }
      return clamped;
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      navigateToPage(getPageFromHash(), false);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, [navigateToPage]);

  useEffect(() => {
    scrollYRef.current = 0;
    if (panelScrollRef.current) {
      panelScrollRef.current.scrollTop = 0;
    }
  }, [activePage]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Keyboard navigation: Left/Right arrows move sideways across pages
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateToPage(activePage + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToPage(activePage - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePage, selectedProject, navigateToPage]);

  // Smooth wheel-to-sideways page navigation (respects inner overflow scrolling first)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (selectedProject) return;

      const now = performance.now();
      const scroller = panelScrollRef.current;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Horizontal trackpad swipe moves sideways immediately
      if (absX > absY && absX > 18) {
        if (now < wheelLockUntilRef.current) return;
        wheelLockUntilRef.current = now + 620;
        navigateToPage(activePage + (e.deltaX > 0 ? 1 : -1));
        return;
      }

      if (absY < 4) return;

      // Let inner panel scroll vertically if it overflows the viewport
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          wheelAccumRef.current = 0;
          return;
        }
      }

      if (now < wheelLockUntilRef.current) return;

      wheelAccumRef.current += e.deltaY;
      if (Math.abs(wheelAccumRef.current) >= 55) {
        const delta = wheelAccumRef.current;
        wheelAccumRef.current = 0;
        wheelLockUntilRef.current = now + 620;
        navigateToPage(activePage + (delta > 0 ? 1 : -1));
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activePage, selectedProject, navigateToPage]);

  useEffect(() => {
    let active = true;
    fetchPublicReviews().then((res) => {
      if (!active || !res.available) return;
      setReviewsBackendLive(true);
      setReviews(res.reviews);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const handleAddReview = async (payload: Omit<WorkReview, 'id' | 'createdAt'>) => {
    const result = await submitWorkReview(payload);
    setReviews((prev) => [result.review, ...prev]);
    if (result.persistedToDb) setReviewsBackendLive(true);
    return result;
  };

  const handleCollabWithProject = (project: Project) => {
    setCollabDraft({
      mode: 'collab',
      serviceIds: ['landing-3d'],
      timeline: '2–4 Weeks (Standard)',
      budgetTier: 'Growth Studio',
      referenceProject: project.title,
      summaryText: `I reviewed your "${project.title}" project and would love to collaborate or build something similar (${project.techStack.slice(0, 4).join(', ')}).`
    });
    navigateToPage(6);
  };

  const handleStartCollab = (prefillSummary: string) => {
    setCollabDraft({
      mode: 'collab',
      serviceIds: ['landing-3d'],
      timeline: '2–4 Weeks (Standard)',
      budgetTier: 'Growth Studio',
      summaryText: prefillSummary
    });
    navigateToPage(6);
  };

  const handleApplyScope = (draft: CollabDraft) => {
    setCollabDraft(draft);
    navigateToPage(6);
  };

  const handlePortraitInteract = useCallback(() => {
    setHasPortraitInteracted(true);
  }, []);

  const renderActivePage = () => {
    switch (activePage) {
      case 0:
        return (
          <HeroSection
            hasPortraitInteracted={hasPortraitInteracted}
            onNavigatePage={navigateToPage}
          />
        );
      case 1:
        return <ServicesSection onApplyScopeToConnect={handleApplyScope} />;
      case 2:
        return (
          <WorkShowcase
            reviews={reviews}
            onSelectProject={(project, initialTab = 'overview') => {
              setModalInitialTab(initialTab);
              setSelectedProject(project);
            }}
            onCollabWithProject={handleCollabWithProject}
          />
        );
      case 3:
        return (
          <ArchiveSection
            onSelectProject={(project, initialTab = 'overview') => {
              setModalInitialTab(initialTab);
              setSelectedProject(project);
            }}
            onCollabWithProject={handleCollabWithProject}
          />
        );
      case 4:
        return (
          <ReviewCollabHub
            reviews={reviews}
            reviewsBackendLive={reviewsBackendLive}
            onAddReview={handleAddReview}
            onStartCollab={handleStartCollab}
          />
        );
      case 5:
        return <CredentialsSection />;
      case 6:
      default:
        return (
          <ConnectSection
            key={collabDraft ? `${collabDraft.mode}-${collabDraft.summaryText}` : 'default-connect'}
            draft={collabDraft}
          />
        );
    }
  };

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--fg-primary)' }}
      onTouchStart={(e) => {
        if (selectedProject || !e.touches[0]) return;
        const target = e.target as HTMLElement | null;
        const inPortrait = Boolean(target?.closest('[data-portrait-zone="true"]'));
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          inPortrait
        };
      }}
      onTouchEnd={(e) => {
        if (selectedProject || !touchStartRef.current || !e.changedTouches[0]) return;
        const { x, y, inPortrait } = touchStartRef.current;
        touchStartRef.current = null;
        if (inPortrait) return;
        const dx = e.changedTouches[0].clientX - x;
        const dy = e.changedTouches[0].clientY - y;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          navigateToPage(activePage + (dx < 0 ? 1 : -1));
        }
      }}
    >
      {/* Full-viewport interactive morphing dot stage */}
      <DotStageCanvas
        imageSrc={PERSONAL_INFO.avatarFull}
        theme={theme}
        activePage={activePage}
        scrollYRef={scrollYRef}
        onPortraitInteract={handlePortraitInteract}
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activePage={activePage}
        onNavigatePage={navigateToPage}
      />

      {/* Sideways animated page stage */}
      <main
        ref={panelScrollRef}
        onScroll={(e) => {
          scrollYRef.current = e.currentTarget.scrollTop;
        }}
        className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden overscroll-y-contain pt-14"
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={activePage}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: EXPO_EASE }}
            className="min-h-full w-full"
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <SectionRail activePage={activePage} onSelectPage={navigateToPage} />

      <ProjectReviewModal
        key={selectedProject ? `${selectedProject.id}-${modalInitialTab}` : 'closed-modal'}
        project={selectedProject}
        initialTab={modalInitialTab}
        reviews={reviews}
        onClose={() => setSelectedProject(null)}
        onAddReview={handleAddReview}
        onCollabWithProject={handleCollabWithProject}
      />
    </div>
  );
}

export default App;
