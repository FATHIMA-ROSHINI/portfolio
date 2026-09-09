import React, { useState } from 'react';
import { PROJECTS } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { FolderGit2, Search, ExternalLink, Star, GitFork, Sparkles, Layers } from 'lucide-react';
import { audioEngine } from '../../utils/audio';
import { GithubIcon } from '../Icons';

interface ProjectsViewProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Full Stack', 'Frontend / 3D', 'Web Apps'];

  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="projects-view-wrapper p-6 md:p-10 max-w-6xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header & Filter Controls */}
      <div className="space-y-6 border-b border-editor-border pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
            <FolderGit2 className="w-4 h-4" /> Showcase & Case Studies
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
            Featured <span className="text-editor-accent">Projects</span>
          </h2>
        </div>

        {/* Category Pills & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  audioEngine.playKeyPress();
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-editor-accent text-editor-bg font-bold shadow-md shadow-editor-accent/20'
                    : 'border border-editor-border bg-editor-cardBg/60 text-editor-muted hover:text-editor-fg hover:border-editor-accent/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-editor-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs font-mono bg-editor-cardBg border border-editor-border text-editor-fg placeholder-editor-muted focus:outline-none focus:border-editor-accent/60 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full p-12 text-center border border-dashed border-editor-border rounded-2xl text-editor-muted font-mono text-sm">
            No projects found matching category "{selectedCategory}" and search query "{searchQuery}".
          </div>
        ) : (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md overflow-hidden hover:border-editor-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-editor-accent/10"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-48 overflow-hidden bg-editor-hover/50">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-editor-cardBg via-transparent to-transparent opacity-90" />
                  
                  {project.featured && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-400/90 text-zinc-950 flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" /> Featured Project
                    </span>
                  )}

                  <div className="absolute bottom-3 right-3 flex items-center gap-3 text-xs font-mono text-white/90 bg-zinc-950/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {project.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5 text-cyan-400" /> {project.forks}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono text-editor-accent uppercase tracking-wider font-semibold">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-editor-fg group-hover:text-editor-accent transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-editor-muted line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-editor-hover/40 border border-editor-border/60 text-editor-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-editor-border/40 mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    audioEngine.playTabSwitch();
                    onSelectProject(project);
                  }}
                  className="text-xs font-mono font-medium text-editor-accent hover:underline flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5" /> View Details
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-editor-border hover:border-editor-accent/40 bg-editor-hover/30 text-editor-muted hover:text-editor-fg transition-colors"
                      title="View Source Code"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg text-xs font-mono border border-editor-accent/30 bg-editor-accent/15 text-editor-accent hover:bg-editor-accent hover:text-editor-bg font-semibold transition-all flex items-center gap-1"
                    >
                      <span>Demo</span> <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
