import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';
import { GithubIcon } from './Icons';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface ArchiveSectionProps {
  onSelectProject: (project: Project, initialTab?: 'overview' | 'review') => void;
  onCollabWithProject: (project: Project) => void;
}

export const ArchiveSection: React.FC<ArchiveSectionProps> = ({
  onSelectProject,
  onCollabWithProject
}) => {
  const [hoverPreview, setHoverPreview] = useState<{
    project: Project;
    x: number;
    y: number;
  } | null>(null);

  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section className="pt-6 pb-28 sm:py-10 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EXPO_EASE }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
      >
        <div className="space-y-2.5 max-w-2xl">
          <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
            03 / GitHub Archive
          </div>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
            More repositories &amp; <span style={{ color: 'var(--accent)' }}>prototypes</span>
          </h2>
          <p className="text-sm sm:text-base font-medium leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            Hover any build to preview, or click to slide open its full technical case sheet.
          </p>
        </div>

        <span className="font-mono-meta text-xs shrink-0" style={{ color: 'var(--fg-muted)' }}>
          {archiveProjects.length} repositories
        </span>
      </motion.div>

      <div
        className="editorial-card rounded-2xl divide-y overflow-hidden"
        style={{ borderColor: 'var(--border-hairline)' }}
        onMouseLeave={() => setHoverPreview(null)}
      >
        {archiveProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: EXPO_EASE }}
            onMouseEnter={(e) => setHoverPreview({ project, x: e.clientX, y: e.clientY })}
            onMouseMove={(e) => setHoverPreview({ project, x: e.clientX, y: e.clientY })}
            className="p-5 sm:px-7 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                  0{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(project, 'overview')}
                  className="text-base sm:text-lg font-bold tracking-tight text-left hover:underline underline-offset-4"
                  style={{ color: 'var(--fg-primary)' }}
                >
                  {project.title}
                </button>
                <span
                  className="font-mono-meta text-[10px] px-2.5 py-0.5 rounded-full border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--accent)'
                  }}
                >
                  {project.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm max-w-3xl" style={{ color: 'var(--fg-secondary)' }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--fg-muted)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectProject(project, 'overview')}
                className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1 btn-secondary"
              >
                <span>Case</span>
                <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              </button>
              <button
                type="button"
                onClick={() => onCollabWithProject(project)}
                className="px-3.5 py-2 rounded-full text-xs font-semibold btn-secondary"
              >
                Collaborate
              </button>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1 btn-primary"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border transition-colors hover:bg-[var(--bg-page)]"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
                  aria-label={`${project.title} GitHub`}
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {hoverPreview && (
        <div
          aria-hidden="true"
          className="hidden lg:block fixed z-30 pointer-events-none w-72 rounded-xl overflow-hidden border shadow-2xl"
          style={{
            left: Math.min(hoverPreview.x + 24, window.innerWidth - 310),
            top: Math.max(hoverPreview.y - 105, 76),
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-surface)'
          }}
        >
          <img
            src={hoverPreview.project.image}
            alt=""
            className="w-full h-40 object-cover grayscale contrast-110"
          />
          <div className="px-3.5 py-2.5 flex items-center justify-between font-mono-meta text-[11px]" style={{ color: 'var(--fg-primary)' }}>
            <span className="truncate">{hoverPreview.project.title}</span>
            <span style={{ color: 'var(--accent)' }}>{hoverPreview.project.year}</span>
          </div>
        </div>
      )}
    </section>
  );
};
