import React from 'react';
import { EXPERIENCES } from '../../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, GraduationCap, Building2 } from 'lucide-react';

export const ExperienceView: React.FC = () => {
  return (
    <div className="experience-view-wrapper p-6 md:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header */}
      <div className="border-b border-editor-border pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
          <Briefcase className="w-4 h-4" /> Professional Journey & Education
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
          Experience & <span className="text-editor-accent">Background</span>
        </h2>
      </div>

      {/* Experience Cards */}
      <div className="space-y-6">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="p-6 md:p-8 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-4 hover:border-editor-accent/40 transition-all group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-editor-border/50 pb-4">
              <div>
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-editor-accent/15 text-editor-accent border border-editor-accent/30 inline-block mb-2">
                  {exp.type}
                </span>
                <h3 className="text-xl font-bold font-heading text-editor-fg group-hover:text-editor-accent transition-colors flex items-center gap-2">
                  {exp.type === 'Education' ? <GraduationCap className="w-5 h-5 text-emerald-400" /> : <Building2 className="w-5 h-5 text-purple-400" />}
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-editor-muted flex items-center gap-2 mt-1">
                  <span>{exp.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {exp.location}</span>
                </div>
              </div>

              <div className="text-xs font-mono text-editor-muted flex items-center gap-1 sm:self-start bg-editor-hover/40 px-3 py-1.5 rounded-lg border border-editor-border/60">
                <Calendar className="w-3.5 h-3.5 text-editor-accent" /> {exp.period}
              </div>
            </div>

            <p className="text-sm text-editor-muted leading-relaxed">
              {exp.description}
            </p>

            {/* Achievements */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-editor-fg">
                Key Contributions & Highlights:
              </h4>
              <ul className="space-y-2 text-xs text-editor-muted">
                {exp.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-3 border-t border-editor-border/40 flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-editor-hover/40 border border-editor-border/50 text-editor-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
