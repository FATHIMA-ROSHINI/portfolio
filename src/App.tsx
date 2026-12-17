import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import type {
  ThemeName,
  Project,
  WorkReview,
  CollabDraft
} from './types/portfolio';
import { PERSONAL_INFO } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkShowcase } from './components/WorkShowcase';
import { ReviewCollabHub } from './components/ReviewCollabHub';
import { CredentialsSection } from './components/CredentialsSection';
import { ConnectSection } from './components/ConnectSection';
import { ProjectReviewModal } from './components/ProjectReviewModal';
import { SectionRail } from './components/SectionRail';
import { fetchPublicReviews, submitWorkReview } from './utils/api';

const REVIEWS_STORAGE_KEY = 'fathima_portfolio_reviews_v1';
const THEME_STORAGE_KEY = 'fr_portfolio_theme';

export function App() {
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Lenis smooth momentum scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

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
    document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartCollab = (prefillSummary: string) => {
    setCollabDraft({
      mode: 'collab',
      serviceIds: ['landing-3d'],
      timeline: '2–4 Weeks (Standard)',
      budgetTier: 'Growth Studio',
      summaryText: prefillSummary
    });
    document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--fg-primary)' }}
    >
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection theme={theme} />

        <ServicesSection onApplyScopeToConnect={setCollabDraft} />

        <WorkShowcase
          reviews={reviews}
          onSelectProject={(project, initialTab = 'overview') => {
            setModalInitialTab(initialTab);
            setSelectedProject(project);
          }}
          onCollabWithProject={handleCollabWithProject}
        />

        <ReviewCollabHub
          reviews={reviews}
          reviewsBackendLive={reviewsBackendLive}
          onAddReview={handleAddReview}
          onStartCollab={handleStartCollab}
        />

        <CredentialsSection />

        <ConnectSection
          key={collabDraft ? `${collabDraft.mode}-${collabDraft.summaryText}` : 'default-connect'}
          draft={collabDraft}
        />
      </main>

      <footer
        className="border-t transition-colors duration-300 pb-20 md:pb-24"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-page)'
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'var(--fg-secondary)' }}>
          <div>
            © {new Date().getFullYear()} <span className="font-semibold" style={{ color: 'var(--fg-primary)' }}>{PERSONAL_INFO.name}</span> · Freelance Web, App, AI &amp; Robotics
          </div>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <a href="#services" className="hover:underline">
              Services
            </a>
            <a href="#work" className="hover:underline">
              Work
            </a>
            <a href="#reviews" className="hover:underline">
              Reviews
            </a>
            <a href="#connect" className="hover:underline">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <SectionRail />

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
