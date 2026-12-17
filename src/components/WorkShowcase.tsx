import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectCategory, WorkReview } from '../types/portfolio';
import { GithubIcon } from './Icons';
import {
  Search,
  ExternalLink,
  Star,
  ArrowUpRight,
  MessageSquarePlus
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_EASE, VIEWPORT_ONCE, fadeUpVariants } from '../utils/motion';

interface WorkShowcaseProps {
  reviews: WorkReview[];
  onSelectProject: (project: Project, initialTab?: 'overview' | 'review') => void;
  onCollabWithProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web & 3D', 'Full Stack', 'AI / ML', 'Hardware & IoT'];

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({
  reviews,
  onSelectProject,
  onCollabWithProject
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoverPreview, setHoverPreview] = useState<{
    project: Project;
    x: number;
    y: number;
  } | null>(null);

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const isDefaultAllView = selectedCategory === 'All' && !searchQuery.trim();
  const featuredCards = isDefaultAllView
    ? filteredProjects.filter((p) => p.featured)
    : filteredProjects;
  const archiveRows = isDefaultAllView
    ? filteredProjects.filter((p) => !p.featured)
    : [];

  const getProjectReviewStats = (projectId: string) => {
    const matching = reviews.filter((r) => r.projectId === projectId);
    if (matching.length === 0) return null;
    const avg = matching.reduce((sum, r) => sum + r.rating, 0) / matching.length;
    return { count: matching.length, avg: avg.toFixed(1) };
  };

  return (
    <section id="work" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
            02 / Selected Work
          </div>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
            Shipped products, <span style={{ color: 'var(--accent)' }}>live demos</span> &amp; research
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            Each project links directly to its live deployment or GitHub repository. Inspect the details, leave feedback, or collaborate on a similar build.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--fg-muted)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by stack or keyword..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full text-xs input-editorial"
          />
        </div>
      </motion.div>

      {/* Animated Category Tabs with shared layoutId pill */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const count =
            cat === 'All'
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors flex items-center gap-2"
              style={{
                color: active ? 'var(--bg-page)' : 'var(--fg-secondary)'
              }}
            >
              {active && (
                <motion.span
                  layoutId="workFilterPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'var(--fg-primary)' }}
                />
              )}
              {!active && (
                <span
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: 'var(--border-hairline)' }}
                />
              )}
              <span className="relative z-10">{cat}</span>
              <span
                className="relative z-10 font-mono-meta text-[10px] opacity-75"
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="editorial-card rounded-2xl p-12 text-center text-sm" style={{ color: 'var(--fg-secondary)' }}>
          No projects match &quot;{searchQuery}&quot; in {selectedCategory}.
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCards.map((project, idx) => {
              const reviewStats = getProjectReviewStats(project.id);
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, delay: Math.min(idx * 0.06, 0.24), ease: EXPO_EASE }}
                  className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: 'linear-gradient(to top, rgba(17,17,16,0.65) 0%, transparent 55%)'
                        }}
                      />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-mono-meta backdrop-blur-md"
                          style={{ backgroundColor: 'rgba(22, 22, 20, 0.78)', color: '#FAF9F6' }}
                        >
                          {project.category}
                        </span>
                        {project.demoUrl && (
                          <span
                            className="px-2.5 py-1 rounded-full text-[10px] font-mono-meta font-medium"
                            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--fg-primary)' }}
                          >
                            Live
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="font-mono-meta text-[10px] text-white/90">
                          {project.impactMetric}
                        </span>

                        {reviewStats && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-mono-meta font-medium flex items-center gap-1"
                            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--fg-primary)' }}
                          >
                            <Star className="w-3 h-3" style={{ color: 'var(--accent)', fill: 'var(--accent)' }} />
                            {reviewStats.avg} ({reviewStats.count})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div>
                        <div className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                          {project.year}
                        </div>
                        <h3 className="text-lg font-bold tracking-tight mt-0.5" style={{ color: 'var(--fg-primary)' }}>
                          {project.title}
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--accent)' }}>
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm line-clamp-3 leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-meta border"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--fg-secondary)'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className="px-6 pb-5 pt-3.5 border-t space-y-3"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, 'overview')}
                        className="text-xs font-semibold inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--fg-primary)' }}
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
                            style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
                            title="View GitHub Repository"
                            aria-label={`${project.title} GitHub`}
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 btn-primary"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, 'review')}
                        className="py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 btn-secondary"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                        <span>Review</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onCollabWithProject(project)}
                        className="py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 btn-secondary"
                      >
                        <span>Collaborate</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Editorial Index for Additional GitHub Repositories */}
          {archiveRows.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EXPO_EASE }}
              className="mt-14 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                  More Repositories &amp; Prototypes
                </h3>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--fg-muted)' }}>
                  {archiveRows.length} builds
                </span>
              </div>

              <div
                className="editorial-card rounded-2xl divide-y overflow-hidden"
                style={{ borderColor: 'var(--border-hairline)' }}
                onMouseLeave={() => setHoverPreview(null)}
              >
                {archiveRows.map((project) => (
                  <div
                    key={project.id}
                    onMouseEnter={(e) =>
                      setHoverPreview({ project, x: e.clientX, y: e.clientY })
                    }
                    onMouseMove={(e) =>
                      setHoverPreview({ project, x: e.clientX, y: e.clientY })
                    }
                    className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-subtle)]"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-semibold text-sm" style={{ color: 'var(--fg-primary)' }}>
                          {project.title}
                        </span>
                        <span
                          className="font-mono-meta text-[11px] px-2 py-0.5 rounded-full border"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--fg-secondary)'
                          }}
                        >
                          {project.category}
                        </span>
                      </div>
                      <p className="text-xs line-clamp-1" style={{ color: 'var(--fg-secondary)' }}>
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, 'overview')}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium btn-secondary"
                      >
                        Details
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full border transition-colors hover:bg-[var(--bg-page)]"
                          style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
                          aria-label={`${project.title} GitHub`}
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {/* Floating Cursor Preview for Archive Index Rows (desktop pointer) */}
          {hoverPreview && (
            <div
              aria-hidden="true"
              className="hidden lg:block fixed z-30 pointer-events-none w-72 rounded-xl overflow-hidden border shadow-2xl transition-opacity duration-200"
              style={{
                left: Math.min(hoverPreview.x + 24, window.innerWidth - 310),
                top: Math.max(hoverPreview.y - 100, 76),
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
        </>
      )}
    </section>
  );
};
