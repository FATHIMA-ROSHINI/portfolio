import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { 
  Sparkles, 
  Terminal as TerminalIcon, 
  FolderGit2, 
  Send, 
  Mail, 
  Phone,
  CheckCircle2, 
  Cpu, 
  Globe,
  Award,
  ArrowUpRight,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../../utils/audio';
import { GithubIcon, LinkedinIcon } from '../Icons';

interface OverviewViewProps {
  onOpenFile: (fileId: string) => void;
  onExecuteCommand: (cmd: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onOpenFile, onExecuteCommand }) => {
  const triggerConfetti = () => {
    audioEngine.playSuccess();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="overview-view-wrapper p-4 md:p-8 max-w-7xl mx-auto space-y-12 animate-fade-in text-editor-fg font-body">
      
      {/* ------------------------------------------------------------------
          HIGH-FASHION EDITORIAL TECH HERO SECTION (Matching Reference Image)
         ------------------------------------------------------------------ */}
      <div className="relative rounded-3xl border border-editor-border/80 bg-editor-cardBg/90 backdrop-blur-xl overflow-hidden shadow-2xl p-6 md:p-12">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-1/4 -mt-16 w-96 h-96 rounded-full bg-editor-accent/10 blur-3xl pointer-events-none" />

        {/* Top Editorial Brand Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-editor-border/60 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-editor-fg">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-xs text-editor-muted">|</span>
            <span className="text-xs font-mono text-editor-accent font-semibold flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> {PERSONAL_INFO.status}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-editor-muted">
            <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-editor-accent" /> {PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Hero Main Grid: Editorial Typography + Dual Real Images */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Huge Editorial Headlines & Metadata Frame */}
          <div className="lg:col-span-7 space-y-8 z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xl md:text-2xl font-serif tracking-widest uppercase text-editor-fg font-light">
                  MY
                </span>
                <span className="text-editor-accent text-2xl font-bold tracking-widest">
                  • • •
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase font-heading text-editor-fg leading-tight">
                PORTFOLIO
              </h1>
            </div>

            <p className="text-base md:text-lg font-mono text-editor-accent leading-relaxed max-w-xl">
              "{PERSONAL_INFO.bio}"
            </p>

            {/* Editorial Metadata Frame (Phone, Email, Close-Up Monochrome Image) */}
            <div className="relative pt-2">
              <div className="flex flex-col sm:flex-row items-stretch gap-4 p-4 rounded-2xl border border-editor-border bg-editor-bg/80 backdrop-blur-md max-w-xl shadow-lg">
                {/* Embedded Monochrome Portrait Frame */}
                <div className="relative w-28 h-36 rounded-xl overflow-hidden border border-editor-border shrink-0 bg-black">
                  <img
                    src={PERSONAL_INFO.avatarPortrait}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>

                {/* Contact Box Details */}
                <div className="flex-1 flex flex-col justify-between py-1 space-y-2 font-mono text-xs">
                  <div className="space-y-1.5">
                    <div className="text-[10px] uppercase font-bold text-editor-muted tracking-wider">
                      DIRECT INQUIRIES & CONTACT
                    </div>
                    <div className="text-editor-fg font-semibold flex items-center gap-2 truncate">
                      <Mail className="w-3.5 h-3.5 text-editor-accent" /> {PERSONAL_INFO.email}
                    </div>
                    <div className="text-editor-muted flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" /> {PERSONAL_INFO.phone}
                    </div>
                    <div className="text-editor-muted text-[11px] flex items-center gap-1.5 text-purple-400">
                      <Award className="w-3.5 h-3.5" /> B.Tech AI (BMCE, KTU Kerala)
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div className="flex items-center gap-3 pt-2 border-t border-editor-border/40 text-editor-muted">
                    <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-editor-accent transition-colors flex items-center gap-1">
                      <GithubIcon className="w-3.5 h-3.5" /> <span>github.com/FATHIMA-ROSHINI</span>
                    </a>
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-editor-accent transition-colors flex items-center gap-1">
                      <LinkedinIcon className="w-3.5 h-3.5" /> <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={() => onOpenFile('projects')}
                className="px-7 py-3.5 rounded-xl font-bold text-xs font-mono flex items-center gap-2 bg-editor-accent text-editor-bg hover:opacity-90 transition-all shadow-xl hover:shadow-editor-accent/25 active:scale-95"
              >
                <FolderGit2 className="w-4 h-4" /> EXPLORE PROJECTS <ArrowUpRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => onOpenFile('contact')}
                className="px-6 py-3.5 rounded-xl font-semibold text-xs font-mono flex items-center gap-2 border border-editor-border bg-editor-hover/50 hover:bg-editor-hover text-editor-fg transition-all active:scale-95"
              >
                <Send className="w-4 h-4 text-editor-accent" /> GET IN TOUCH
              </button>

              <button 
                onClick={triggerConfetti}
                className="px-5 py-3.5 rounded-xl font-mono text-xs flex items-center gap-2 border border-editor-border text-editor-muted hover:text-editor-fg hover:border-editor-accent/40 transition-all"
                title="Celebrate portfolio launch"
              >
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" /> CELEBRATE
              </button>
            </div>
          </div>

          {/* Right Column: Full Body Tech Pose Image (/avatar_full.jpg) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-md h-[460px] md:h-[530px] rounded-3xl overflow-hidden border border-editor-border/80 shadow-2xl bg-zinc-950 group">
              <img
                src={PERSONAL_INFO.avatarFull}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top contrast-110 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-editor-bg via-transparent to-transparent opacity-80" />

              {/* Floating Tech Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/85 backdrop-blur-md border border-white/10 text-xs font-mono space-y-1.5">
                <div className="text-editor-accent font-bold flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-emerald-400" /> AI Engineer & Full Stack Developer
                </div>
                <div className="text-editor-muted text-[11px] leading-relaxed">
                  Full Stack Intern @ Ozmo Innovations • Robotics Developer • NASA Space Apps Participant
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ------------------------------------------------------------------
          METRICS ROW
         ------------------------------------------------------------------ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-sm hover:border-editor-accent/40 transition-all group">
          <div className="text-3xl md:text-4xl font-extrabold font-mono text-editor-accent group-hover:scale-105 transition-transform origin-left">
            {PERSONAL_INFO.stats.yearsExp}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-editor-muted mt-2">
            Years Experience
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-sm hover:border-editor-accent/40 transition-all group">
          <div className="text-3xl md:text-4xl font-extrabold font-mono text-purple-400 group-hover:scale-105 transition-transform origin-left">
            {PERSONAL_INFO.stats.projectsCompleted}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-editor-muted mt-2">
            AI & Full Stack Projects
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-sm hover:border-editor-accent/40 transition-all group">
          <div className="text-3xl md:text-4xl font-extrabold font-mono text-emerald-400 group-hover:scale-105 transition-transform origin-left">
            {PERSONAL_INFO.stats.technologiesMastered}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-editor-muted mt-2">
            Tech Mastery
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-sm hover:border-editor-accent/40 transition-all group">
          <div className="text-3xl md:text-4xl font-extrabold font-mono text-pink-400 group-hover:scale-105 transition-transform origin-left">
            {PERSONAL_INFO.stats.githubCommits}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-editor-muted mt-2">
            GitHub Commits
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------
          REAL CORE SPECIALIZATIONS & TERMINAL LAUNCHER
         ------------------------------------------------------------------ */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 md:p-8 rounded-2xl border border-editor-border bg-editor-cardBg/50 backdrop-blur-sm space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-editor-fg font-heading">
            <Cpu className="w-5 h-5 text-editor-accent" /> Technical Highlights & Focus
          </h3>
          <ul className="space-y-3 text-sm text-editor-muted font-mono text-xs">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Full Stack & Cross-Platform:</strong> Flutter, Flutter Web, React, TypeScript, REST APIs, & Material Design.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>AI & Machine Learning:</strong> PyTorch, TensorFlow, OpenCV Computer Vision (95% detection rate), & Ollama (Qwen2.5-VL).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Real-Time Systems & IoT:</strong> FastAPI WebSockets (&lt;200ms latency), ChromaDB vector memory, & Arduino sensor fusion.</span>
            </li>
          </ul>
        </div>

        {/* Quick CLI Launcher */}
        <div className="p-6 md:p-8 rounded-2xl border border-editor-border bg-editor-cardBg/50 backdrop-blur-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2 text-editor-fg font-heading mb-2">
              <TerminalIcon className="w-5 h-5 text-purple-400" /> Interactive Shell Launcher
            </h3>
            <p className="text-xs font-mono text-editor-muted mb-4">
              Click below to execute CLI commands in the bottom terminal:
            </p>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              <button 
                onClick={() => onExecuteCommand('skills')}
                className="px-3 py-1.5 rounded-lg border border-editor-border bg-editor-hover/40 hover:bg-editor-accent/20 hover:border-editor-accent/40 text-editor-fg transition-all"
              >
                $ skills
              </button>
              <button 
                onClick={() => onExecuteCommand('projects')}
                className="px-3 py-1.5 rounded-lg border border-editor-border bg-editor-hover/40 hover:bg-editor-accent/20 hover:border-editor-accent/40 text-editor-fg transition-all"
              >
                $ projects
              </button>
              <button 
                onClick={() => onExecuteCommand('contact')}
                className="px-3 py-1.5 rounded-lg border border-editor-border bg-editor-hover/40 hover:bg-editor-accent/20 hover:border-editor-accent/40 text-editor-fg transition-all"
              >
                $ contact
              </button>
              <button 
                onClick={() => onExecuteCommand('sudo hire')}
                className="px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all font-semibold"
              >
                $ sudo hire
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-editor-border flex items-center justify-between text-xs font-mono text-editor-muted">
            <span>Social Handles:</span>
            <div className="flex items-center gap-3">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-editor-accent transition-colors">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-editor-accent transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-editor-accent transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
