import React, { useState } from 'react';
import { FREELANCE_SERVICES } from '../data/portfolioData';
import type { CollabDraft } from '../types/portfolio';
import { Tilt3DCard } from './Tilt3DCard';
import {
  Globe,
  Layers,
  Smartphone,
  Cpu,
  Check,
  ArrowRight,
  SlidersHorizontal,
  Shield
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface ServicesSectionProps {
  onApplyScopeToConnect: (draft: CollabDraft) => void;
}

const TIMELINES = ['1–2 Weeks (Sprint)', '2–4 Weeks (Standard)', '1–2 Months (Full Product)'];
const BUDGET_TIERS = ['Starter / MVP', 'Growth Studio', 'Enterprise / Long-term', 'Equity / Open-Source Collab'];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onApplyScopeToConnect }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['landing-3d']);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budgetTier, setBudgetTier] = useState<string>(BUDGET_TIERS[0]);
  const [mode, setMode] = useState<CollabDraft['mode']>('freelance');

  const toggleService = (id: string) => {
    audioEngine.playKeyPress();
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'globe':
        return <Globe className="w-5 h-5 text-amber-300" />;
      case 'layers':
        return <Layers className="w-5 h-5 text-amber-300" />;
      case 'smartphone':
        return <Smartphone className="w-5 h-5 text-amber-300" />;
      case 'cpu':
      default:
        return <Cpu className="w-5 h-5 text-amber-300" />;
    }
  };

  const handleProceed = () => {
    audioEngine.playSuccess();
    const chosenTitles = FREELANCE_SERVICES.filter((s) => selectedIds.includes(s.id)).map((s) => s.title);
    const summaryText = `Mode: ${mode === 'freelance' ? 'Freelance Web Build' : 'Technical Collaboration'}\nSelected Scope: ${chosenTitles.join(', ')}\nTarget Timeline: ${timeline}\nEngagement Tier: ${budgetTier}`;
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
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="max-w-3xl space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
          <Shield className="w-4 h-4" /> ARMOR SYSTEMS // FREELANCE WEB STUDIO
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight uppercase">
          Websites &amp; Products Built With <span className="text-gradient-accent">Stark Precision</span>
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed">
          Select the capabilities you need below—from black-and-gold 3D landing pages to full-stack web apps and AI workflows—and deploy your custom build brief.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {FREELANCE_SERVICES.map((service) => {
          const isSelected = selectedIds.includes(service.id);
          return (
            <Tilt3DCard
              key={service.id}
              maxTilt={5}
              className={`hud-frame rounded-2xl p-6 flex flex-col justify-between cursor-pointer ${
                isSelected ? 'border-amber-400 ring-1 ring-amber-400/60' : ''
              }`}
            >
              <div onClick={() => toggleService(service.id)} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/35">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-amber-400/25 text-amber-200">
                    {service.code} • {service.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-heading font-bold text-white uppercase tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs font-mono text-amber-300/90 mt-1">{service.tagline}</p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-zinc-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => toggleService(service.id)}
                className={`mt-5 w-full py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all ${
                  isSelected
                    ? 'bg-amber-400 text-black'
                    : 'bg-white/5 border border-white/20 text-white hover:border-amber-400/60 hover:text-amber-300'
                }`}
              >
                {isSelected ? '✓ Active in Scope' : '+ Add Module'}
              </button>
            </Tilt3DCard>
          );
        })}
      </div>

      <div className="hud-frame glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-amber-300">
              <SlidersHorizontal className="w-4 h-4" /> MISSION BRIEF CONFIGURATOR
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white uppercase">
              Assemble Your Build or Collaboration Scope
            </h3>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-zinc-400 block">Protocol</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('freelance')}
                    className={`py-2 px-3 rounded-lg text-xs font-mono border transition-all ${
                      mode === 'freelance'
                        ? 'bg-amber-400 text-black border-amber-400 font-bold'
                        : 'border-white/20 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Hire Build
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('collab')}
                    className={`py-2 px-3 rounded-lg text-xs font-mono border transition-all ${
                      mode === 'collab'
                        ? 'bg-amber-400 text-black border-amber-400 font-bold'
                        : 'border-white/20 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Co-Build
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-zinc-400 block">Timeline</label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-zinc-400 block">Tier</label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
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

          <div className="lg:w-72 shrink-0 p-5 rounded-xl bg-black border border-amber-400/35 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Armed Modules ({selectedIds.length})
            </div>
            <div className="text-sm font-semibold text-white">
              {FREELANCE_SERVICES.filter((s) => selectedIds.includes(s.id))
                .map((s) => s.title)
                .join(' + ')}
            </div>
            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3 px-4 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-amber-300 transition-all"
            >
              <span>Lock Brief &amp; Connect</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
