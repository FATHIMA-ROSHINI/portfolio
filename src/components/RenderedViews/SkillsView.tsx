import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { Code2, Search, Layout, Server, Database, CheckCircle2 } from 'lucide-react';

export const SkillsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = SKILL_CATEGORIES.map(category => ({
    ...category,
    skills: category.skills.filter(skill =>
      skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(cat => cat.skills.length > 0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-5 h-5 text-editor-accent" />;
      case 'Server': return <Server className="w-5 h-5 text-purple-400" />;
      case 'Database': return <Database className="w-5 h-5 text-emerald-400" />;
      default: return <Code2 className="w-5 h-5 text-editor-accent" />;
    }
  };

  return (
    <div className="skills-view-wrapper p-6 md:p-10 max-w-5xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-editor-border pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
            <Code2 className="w-4 h-4" /> Technical Arsenal
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
            Skills & <span className="text-editor-accent">Proficiencies</span>
          </h2>
        </div>

        {/* Live Filter Search */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-editor-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search skills or tech..."
            className="w-full pl-10 pr-4 py-2 rounded-xl text-xs font-mono bg-editor-cardBg border border-editor-border text-editor-fg placeholder-editor-muted focus:outline-none focus:border-editor-accent/60 transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-editor-muted hover:text-editor-fg"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Skills Categories Grid */}
      <div className="space-y-8">
        {filteredCategories.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-editor-border rounded-2xl text-editor-muted font-mono text-sm">
            No technical skills matching "{searchTerm}" found.
          </div>
        ) : (
          filteredCategories.map((category, idx) => (
            <div 
              key={idx} 
              className="p-6 md:p-8 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl border border-editor-border bg-editor-hover/50">
                  {getCategoryIcon(category.icon)}
                </div>
                <h3 className="text-xl font-bold font-heading text-editor-fg">
                  {category.title}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-4 rounded-xl border border-editor-border/60 bg-editor-hover/20 hover:border-editor-accent/40 transition-all space-y-2 group"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-semibold text-editor-fg group-hover:text-editor-accent transition-colors flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-editor-muted">{skill.experience}</span>
                        <span className="px-2 py-0.5 rounded bg-editor-accent/15 text-editor-accent font-bold">
                          {skill.level}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-editor-border/60 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-editor-accent via-purple-400 to-emerald-400 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <p className="text-xs text-editor-muted line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
