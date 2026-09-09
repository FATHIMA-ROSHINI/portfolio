import React from 'react';
import type { Project } from '../types/portfolio';
import { X, ExternalLink, Star, GitFork, CheckCircle2, Layers } from 'lucide-react';
import { audioEngine } from '../utils/audio';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in font-mono">
      <div 
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-editor-border bg-editor-cardBg/95 backdrop-blur-xl shadow-2xl p-6 md:p-8 space-y-6 text-editor-fg relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-xl border border-editor-border hover:border-editor-accent text-editor-muted hover:text-editor-fg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center gap-2 text-xs text-editor-accent uppercase font-bold">
            <Layers className="w-4 h-4" /> {project.category}
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-editor-fg">
            {project.title}
          </h2>
        </div>

        {/* Hero Image */}
        <div className="relative h-64 rounded-xl overflow-hidden border border-editor-border/60">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-3 text-xs text-white/90 bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {project.stars} Stars</span>
            <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5 text-cyan-400" /> {project.forks} Forks</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <p className="text-sm text-editor-fg leading-relaxed">
            {project.longDescription}
          </p>

          {/* Key Highlights */}
          <div className="space-y-2 pt-2 border-t border-editor-border/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-editor-accent">
              Key Engineering Highlights:
            </h4>
            <ul className="space-y-2 text-xs text-editor-muted">
              {project.highlights.map((h, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-2 pt-2 border-t border-editor-border/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-editor-accent">
              Technologies & Libraries Used:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs bg-editor-hover/50 border border-editor-border text-editor-fg font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-editor-border flex items-center justify-end gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-editor-border hover:border-editor-accent bg-editor-hover/40 text-editor-fg text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <GithubIcon className="w-4 h-4" /> View GitHub Repository
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-editor-accent text-editor-bg hover:opacity-90 text-xs font-bold flex items-center gap-2 shadow-lg transition-all"
            >
              <span>Launch Live Demo</span> <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
