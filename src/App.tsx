import { useState, useEffect, lazy, Suspense } from 'react';
import type {
  ThemeName,
  ThreeDConfig,
  Project,
  WorkReview,
  CollabDraft,
  TerminalLog
} from './types/portfolio';
import { PERSONAL_INFO, PROJECTS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkShowcase } from './components/WorkShowcase';
import { ReviewCollabHub } from './components/ReviewCollabHub';
import { CredentialsSection } from './components/CredentialsSection';
import { ConnectSection } from './components/ConnectSection';
import { ProjectReviewModal } from './components/ProjectReviewModal';
import { DevTerminalDrawer } from './components/DevTerminalDrawer';
import { fetchPublicReviews, submitWorkReview } from './utils/api';
import { Terminal as TerminalIcon } from 'lucide-react';

const Scene3DCanvas = lazy(() =>
  import('./components/Scene3DCanvas').then((m) => ({ default: m.Scene3DCanvas }))
);

const REVIEWS_STORAGE_KEY = 'fathima_portfolio_reviews_v1';

export function App() {
  const [theme, setTheme] = useState<ThemeName>('obsidian-bw');
  const [threeDConfig, setThreeDConfig] = useState<ThreeDConfig>({
    enabled: true,
    shape: 'arcReactor',
    speed: 1,
    particleDensity: 'high',
    interactiveMouse: true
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
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Portfolio CLI ready. Type "help" for commands.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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

  const handleNavigateSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExecuteCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    if (mainCmd === 'clear') {
      setTerminalLogs([]);
      return;
    }

    let outputText = '';
    let logType: TerminalLog['type'] = 'output';

    switch (mainCmd) {
      case 'help':
        outputText = `Commands:
• services       : Jump to Services & Scope Builder
• projects       : List featured & GitHub projects
• reviews        : Jump to Reviews & Collaboration
• contact        : Print direct contact channels
• theme <name>   : obsidian-bw | stealth-matte | titanium-chrome
• 3d toggle      : Toggle 3D background stage
• clear          : Clear output`;
        break;
      case 'services':
        handleNavigateSection('services');
        outputText = 'Navigated to Services & Scope Builder.';
        logType = 'success';
        break;
      case 'projects':
        handleNavigateSection('work');
        outputText = PROJECTS.map((p) => `• ${p.title} [${p.category}]`).join('\n');
        break;
      case 'reviews':
        handleNavigateSection('reviews');
        outputText = `Navigated to Reviews & Collaboration (${reviews.length} reviews).`;
        logType = 'success';
        break;
      case 'contact':
        handleNavigateSection('connect');
        outputText = `Email: ${PERSONAL_INFO.email}\nGitHub: ${PERSONAL_INFO.github}\nLinkedIn: ${PERSONAL_INFO.linkedin}`;
        break;
      case 'theme':
        if (['obsidian-bw', 'stealth-matte', 'titanium-chrome'].includes(arg)) {
          setTheme(arg as ThemeName);
          outputText = `Theme switched to "${arg}".`;
          logType = 'success';
        } else {
          outputText = 'Themes: obsidian-bw, stealth-matte, titanium-chrome';
          logType = 'error';
        }
        break;
      case '3d':
        if (arg === 'toggle') {
          setThreeDConfig((prev) => ({ ...prev, enabled: !prev.enabled }));
          outputText = 'Toggled 3D background stage.';
          logType = 'success';
        } else {
          outputText = 'Usage: 3d toggle';
        }
        break;
      default:
        outputText = `Unknown command "${trimmed}". Type "help".`;
        logType = 'error';
        break;
    }

    setTerminalLogs((prev) => [
      ...prev,
      {
        id: `in-${Date.now()}`,
        type: 'input',
        content: trimmed,
        timestamp: new Date().toLocaleTimeString()
      },
      {
        id: `out-${Date.now() + 1}`,
        type: logType,
        content: outputText,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
    setIsTerminalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-studio-bg stark-grid-bg text-studio-fg font-body selection:bg-amber-400 selection:text-black">
      <Suspense fallback={null}>
        <Scene3DCanvas theme={theme} config={threeDConfig} />
      </Suspense>

      <Navbar
        theme={theme}
        onThemeChange={setTheme}
        threeDConfig={threeDConfig}
        onToggle3D={() => setThreeDConfig((prev) => ({ ...prev, enabled: !prev.enabled }))}
      />

      <main className="relative z-10">
        <HeroSection />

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

      <footer className="relative z-10 border-t border-amber-400/20 bg-black/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="uppercase tracking-wider">
            © {new Date().getFullYear()} <span className="text-amber-300">{PERSONAL_INFO.name}</span> • Freelance Web, App, AI &amp; Robotics
          </div>
          <div className="flex flex-wrap items-center gap-5 uppercase tracking-wider">
            <a href="#work" className="hover:text-amber-300 transition-colors">
              Projects
            </a>
            <a href="#reviews" className="hover:text-amber-300 transition-colors">
              Reviews
            </a>
            <a href="#connect" className="hover:text-amber-300 transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={() => setIsTerminalOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/15 hover:border-amber-400/50 hover:text-amber-300 transition-colors"
              aria-label="Toggle Developer CLI"
            >
              <TerminalIcon className="w-3.5 h-3.5 text-amber-300" />
              <span>Dev CLI</span>
            </button>
          </div>
        </div>
      </footer>

      <ProjectReviewModal
        key={selectedProject ? `${selectedProject.id}-${modalInitialTab}` : 'closed-modal'}
        project={selectedProject}
        initialTab={modalInitialTab}
        reviews={reviews}
        onClose={() => setSelectedProject(null)}
        onAddReview={handleAddReview}
        onCollabWithProject={handleCollabWithProject}
      />

      <DevTerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        logs={terminalLogs}
        onExecuteCommand={handleExecuteCommand}
        onClearLogs={() => setTerminalLogs([])}
        threeDConfig={threeDConfig}
        onThreeDConfigChange={(part) => setThreeDConfig((prev) => ({ ...prev, ...part }))}
      />
    </div>
  );
}

export default App;
