import React, { useState } from 'react';
import { FREELANCE_SERVICES } from '../data/portfolioData';
import type { CollabDraft } from '../types/portfolio';
import {
  Globe,
  Layers,
  Smartphone,
  Brain,
  Cpu,
  Check,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_EASE, VIEWPORT_ONCE, fadeUpVariants, staggerParentVariants } from '../utils/motion';

interface ServicesSectionProps {
  onApplyScopeToConnect: (draft: CollabDraft) => void;
}

const TIMELINES = ['1–2 Weeks (Sprint)', '2–4 Weeks (Standard)', '1–2 Months (Full Product)'];
const BUDGET_TIERS = ['Starter / MVP', 'Growth Studio', 'Enterprise / Long-term', 'Open-Source / Collab'];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onApplyScopeToConnect }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['landing-3d']);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budgetTier, setBudgetTier] = useState<string>(BUDGET_TIERS[0]);
  const [mode, setMode] = useState<CollabDraft['mode']>('freelance');

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const getIcon = (icon: string) => {
    const style = { color: 'var(--accent)' };
    switch (icon) {
      case 'globe':
        return <Globe className="w-5 h-5" style={style} />;
      case 'layers':
        return <Layers className="w-5 h-5" style={style} />;
      case 'smartphone':
        return <Smartphone className="w-5 h-5" style={style} />;
      case 'brain':
        return <Brain className="w-5 h-5" style={style} />;
      case 'cpu':
      default:
        return <Cpu className="w-5 h-5" style={style} />;
    }
  };

  const handleProceed = () => {
    const chosenTitles = FREELANCE_SERVICES.filter((s) => selectedIds.includes(s.id)).map((s) => s.title);
    const summaryText = `Mode: ${mode === 'freelance' ? 'Freelance Project' : 'Technical Collaboration'}\nSelected Services: ${chosenTitles.join(', ')}\nTarget Timeline: ${timeline}\nEngagement Tier: ${budgetTier}`;
    onApplyScopeToConnect({
      mode,
      serviceIds: selectedIds,
      timeline,
      budgetTier,
      summaryText
    });
    document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="max-w-2xl space-y-3 mb-12"
      >
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
          01 / Services
        </div>
        <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
          From interactive web to <span style={{ color: 'var(--accent)' }}>AI &amp; robotics</span>
        </h2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
          Select the capabilities you need—websites, cross-platform Flutter apps, AI/ML workflows, or embedded hardware—to assemble a project brief.
        </p>
      </motion.div>

      <motion.div
        variants={staggerParentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
      >
        {FREELANCE_SERVICES.map((service) => {
          const isSelected = selectedIds.includes(service.id);
          return (
            <motion.div
              key={service.id}
              variants={fadeUpVariants}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between"
              style={{
                borderColor: isSelected ? 'var(--accent)' : undefined,
                boxShadow: isSelected ? 'var(--shadow-soft)' : undefined
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className="p-2.5 rounded-xl"
                    style={{ backgroundColor: 'var(--accent-soft)' }}
                  >
                    {getIcon(service.icon)}
                  </div>
                  <span className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                    {service.code} · {service.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium mt-1" style={{ color: 'var(--accent)' }}>
                    {service.tagline}
                  </p>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  {service.description}
                </p>

                <ul
                  className="space-y-2 pt-3 border-t text-xs"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-secondary)' }}
                >
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service.id)}
                className="mt-6 w-full py-2.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={
                  isSelected
                    ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                    : {
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--fg-primary)',
                        border: '1px solid var(--border-hairline)'
                      }
                }
              >
                {isSelected ? 'Selected in Brief' : 'Select Service'}
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: EXPO_EASE }}
        className="editorial-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 flex-1">
            <div className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
              Project Scope Builder
            </div>
            <h3 className="font-display text-2xl sm:text-3xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
              Customize your timeline and engagement
            </h3>

            <div className="grid sm:grid-cols-3 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                  Engagement
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'freelance', label: 'Client Build' },
                    { id: 'collab', label: 'Co-Build' }
                  ].map((item) => {
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMode(item.id as CollabDraft['mode'])}
                        className="py-2 px-3 rounded-xl text-xs font-medium border transition-colors"
                        style={
                          active
                            ? {
                                backgroundColor: 'var(--fg-primary)',
                                color: 'var(--bg-page)',
                                borderColor: 'var(--fg-primary)'
                              }
                            : {
                                backgroundColor: 'var(--bg-page)',
                                color: 'var(--fg-secondary)',
                                borderColor: 'var(--border-hairline)'
                              }
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                  Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs input-editorial"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                  Scope Tier
                </label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs input-editorial"
                >
                  {BUDGET_TIERS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div
            className="lg:w-72 shrink-0 p-5 rounded-2xl border space-y-3"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
              Selected ({selectedIds.length})
            </div>
            <div className="text-sm font-semibold leading-snug" style={{ color: 'var(--fg-primary)' }}>
              {FREELANCE_SERVICES.filter((s) => selectedIds.includes(s.id))
                .map((s) => s.title)
                .join(' + ')}
            </div>
            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 btn-primary"
            >
              <span>Continue to Contact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
