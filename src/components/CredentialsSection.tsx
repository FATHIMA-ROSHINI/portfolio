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
import { motion } from 'motion/react';
import { EXPO_EASE, VIEWPORT_ONCE, fadeUpVariants } from '../utils/motion';

type CredentialTab = 'experience' | 'skills' | 'certs';

export const CredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CredentialTab>('experience');

  const getSkillIcon = (icon: 'Layout' | 'Server' | 'Database') => {
    const style = { color: 'var(--accent)' };
    switch (icon) {
      case 'Layout':
        return <Layout className="w-4 h-4" style={style} />;
      case 'Server':
        return <Server className="w-4 h-4" style={style} />;
      case 'Database':
        return <Database className="w-4 h-4" style={style} />;
    }
  };

  return (
    <section id="about" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
            04 / Background
          </div>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
            Experience, <span style={{ color: 'var(--accent)' }}>skills</span> &amp; certifications
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            {PERSONAL_INFO.bio}
          </p>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          {[
            { id: 'experience', label: 'Experience', icon: Briefcase },
            { id: 'skills', label: 'Skills', icon: Code2 },
            { id: 'certs', label: 'Certifications', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as CredentialTab)}
                className="relative px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 transition-colors"
                style={{ color: active ? 'var(--bg-page)' : 'var(--fg-secondary)' }}
              >
                {active && (
                  <motion.span
                    layoutId="credTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--fg-primary)' }}
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {activeTab === 'experience' && (
        <motion.div
          key="exp"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="grid md:grid-cols-2 gap-6"
        >
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-full font-mono-meta text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--fg-primary)'
                    }}
                  >
                    {exp.period}
                  </span>
                  {exp.type === 'Education' ? (
                    <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  ) : (
                    <Briefcase className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                    {exp.role}
                  </h3>
                  <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--accent)' }}>
                    {exp.company}
                  </p>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  {exp.description}
                </p>

                <ul
                  className="space-y-2 pt-3 border-t text-xs"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-secondary)' }}
                >
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-full font-mono-meta text-[11px] border"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--fg-secondary)'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {activeTab === 'skills' && (
        <motion.div
          key="skills"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="grid md:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title} className="editorial-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'var(--accent-soft)' }}>
                  {getSkillIcon(category.icon)}
                </div>
                <h3 className="text-base font-semibold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                  {category.title}
                </h3>
              </div>

              <div className="space-y-3.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-xl border space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)'
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold" style={{ color: 'var(--fg-primary)' }}>
                        {skill.name}
                      </span>
                      <span
                        className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)'
                        }}
                      >
                        {skill.experience}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {activeTab === 'certs' && (
        <motion.div
          key="certs"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CERTIFICATES.map((cert) => (
            <div key={cert.id} className="editorial-card rounded-2xl p-5 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)'
                }}
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
                  {cert.issuer} · {cert.date}
                </div>
                <h3 className="text-sm font-semibold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                  {cert.title}
                </h3>
                {cert.credentialId && (
                  <div className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                    ID: {cert.credentialId}
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </section>
  );
};
