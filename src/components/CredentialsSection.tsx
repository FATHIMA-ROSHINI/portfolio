import React, { useState } from 'react';
import { EXPERIENCES, SKILL_CATEGORIES, CERTIFICATES, PERSONAL_INFO } from '../data/portfolioData';
import {
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Check,
  Layout,
  Server,
  Database
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

type CredentialTab = 'experience' | 'skills' | 'certs';

export const CredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CredentialTab>('experience');

  const getSkillIcon = (icon: 'Layout' | 'Server' | 'Database') => {
    switch (icon) {
      case 'Layout':
        return <Layout className="w-4 h-4 text-amber-300" />;
      case 'Server':
        return <Server className="w-4 h-4 text-amber-300" />;
      case 'Database':
        return <Database className="w-4 h-4 text-amber-300" />;
    }
  };

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
            <Award className="w-4 h-4" /> DOSSIER // PROOF OF WORK
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight uppercase">
            Engineering <span className="text-gradient-accent">Credentials</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl glass-panel">
          {[
            { id: 'experience', label: 'Experience', icon: Briefcase },
            { id: 'skills', label: 'Arsenal', icon: Code2 },
            { id: 'certs', label: 'Certifications', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  audioEngine.playTabSwitch();
                  setActiveTab(tab.id as CredentialTab);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-2 transition-all ${
                  active ? 'bg-amber-400 text-black' : 'text-zinc-300 hover:text-amber-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'experience' && (
        <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="hud-frame glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded text-[10px] font-mono bg-amber-400 text-black font-bold uppercase">
                    {exp.period}
                  </span>
                  {exp.type === 'Education' ? (
                    <GraduationCap className="w-4 h-4 text-amber-300" />
                  ) : (
                    <Briefcase className="w-4 h-4 text-amber-300" />
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-heading font-bold text-white uppercase">{exp.role}</h3>
                  <p className="text-xs font-mono text-amber-300 mt-0.5">{exp.company}</p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">{exp.description}</p>

                <ul className="space-y-2 pt-2 border-t border-white/10 text-xs text-zinc-300">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/15 text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title} className="hud-frame glass-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-400/15 border border-amber-400/35">
                  {getSkillIcon(category.icon)}
                </div>
                <h3 className="text-lg font-heading font-bold text-white uppercase">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-white">{skill.name}</span>
                      <span className="text-amber-300">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-white via-amber-200 to-amber-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'certs' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
          {CERTIFICATES.map((cert) => (
            <div key={cert.id} className="hud-frame glass-panel rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-amber-400 text-black">
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-amber-300 uppercase">
                  {cert.issuer} • {cert.date}
                </div>
                <h3 className="text-sm font-heading font-bold text-white uppercase">{cert.title}</h3>
                {cert.credentialId && (
                  <div className="text-[11px] font-mono text-zinc-300">
                    ID: {cert.credentialId}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
