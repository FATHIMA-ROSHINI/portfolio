import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectCategory, WorkReview } from '../types/portfolio';
import { Tilt3DCard } from './Tilt3DCard';
import { GithubIcon } from './Icons';
import {
  FolderGit2,
  Search,
  ExternalLink,
  Star,
  Layers,
  Handshake,
  MessageSquarePlus
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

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

  const getProjectReviewStats = (projectId: string) => {
    const matching = reviews.filter((r) => r.projectId === projectId);
    if (matching.length === 0) return null;
    const avg = matching.reduce((sum, r) => sum + r.rating, 0) / matching.length;
    return { count: matching.length, avg: avg.toFixed(1) };
  };

  return (
    <section id="work" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
            <FolderGit2 className="w-4 h-4" /> ARMORY // DEPLOYED BUILDS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight uppercase">
            Inspect, <span className="text-gradient-accent">Review</span> &amp; Collaborate
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Every card links to real repositories or live deployments. Test the work, submit an engineering review, or commission a similar build.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-300" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by stack or keyword..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-mono bg-black/85 border border-white/20 text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const count =
            cat === 'All'
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => {
                audioEngine.playKeyPress();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
                active
                  ? 'bg-amber-400 text-black font-bold shadow-[0_0_18px_rgba(245,197,66,0.28)]'
                  : 'border border-white/15 bg-black/70 text-zinc-300 hover:text-amber-300 hover:border-amber-400/50'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  active ? 'bg-black/15 text-black' : 'bg-white/10 text-zinc-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center glass-panel rounded-2xl font-mono text-sm text-zinc-400">
          No projects match &quot;{searchQuery}&quot; in {selectedCategory}.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const reviewStats = getProjectReviewStats(project.id);
            return (
              <Tilt3DCard
                key={project.id}
                maxTilt={5}
                className="hud-frame rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase font-semibold bg-black/85 border border-amber-400/35 text-amber-300">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase font-bold bg-amber-400 text-black">
                          PRIORITY BUILD
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-black/85 border border-white/20 text-[10px] font-mono text-white uppercase">
                        {project.impactMetric}
                      </span>

                      {reviewStats && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-400 text-black text-[10px] font-mono font-bold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-black text-black" />
                          {reviewStats.avg} ({reviewStats.count})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div>
                      <div className="text-[10px] font-mono text-amber-300/80 uppercase tracking-widest">
                        BUILD // {project.year}
                      </div>
                      <h3 className="text-lg font-heading font-bold text-white mt-0.5 uppercase tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-300 mt-0.5">{project.subtitle}</p>
                    </div>

                    <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/15 text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        audioEngine.playTabSwitch();
                        onSelectProject(project, 'overview');
                      }}
                      className="text-xs font-mono font-bold text-amber-300 hover:underline flex items-center gap-1.5 uppercase"
                    >
                      <Layers className="w-3.5 h-3.5" /> Dossier
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-white/20 hover:bg-amber-400 hover:text-black text-zinc-200 transition-colors"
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
                          className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-black hover:bg-amber-300 text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        audioEngine.playKeyPress();
                        onSelectProject(project, 'review');
                      }}
                      className="py-2 px-3 rounded-lg border border-white/20 bg-white/5 hover:border-amber-400/60 hover:text-amber-300 text-[11px] font-mono text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
                      <span>Review</span>
                    </button>

                    <button
                      onClick={() => {
                        audioEngine.playTabSwitch();
                        onCollabWithProject(project);
                      }}
                      className="py-2 px-3 rounded-lg bg-white text-black hover:bg-amber-400 text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Handshake className="w-3.5 h-3.5" />
                      <span>Collab</span>
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      )}
    </section>
  );
};
