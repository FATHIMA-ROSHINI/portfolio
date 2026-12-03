import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { CollabDraft } from '../types/portfolio';
import { GithubIcon, LinkedinIcon } from './Icons';
import { submitProjectInquiry } from '../utils/api';
import {
  Send,
  Mail,
  Check,
  Copy,
  MapPin,
  Shield,
  ArrowUpRight,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audio';

interface ConnectSectionProps {
  draft: CollabDraft | null;
}

export const ConnectSection: React.FC<ConnectSectionProps> = ({ draft }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(() =>
    draft?.mode === 'collab' ? 'Technical Collaboration / Co-Build' : 'Freelance Website Build'
  );
  const [message, setMessage] = useState(() => draft?.summaryText ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<{
    brief: string;
    delivered: boolean;
    savedToDb: boolean;
    emailSent: boolean;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    audioEngine.playKeyPress();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || submitting) return;

    setSubmitting(true);
    const result = await submitProjectInquiry({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
      message: message.trim(),
      timeline: draft?.timeline,
      budgetTier: draft?.budgetTier,
      referenceProject: draft?.referenceProject
    });
    setSubmitting(false);

    audioEngine.playSuccess();
    confetti({
      particleCount: 85,
      spread: 75,
      colors: ['#f5c542', '#ffffff', '#d4af37'],
      origin: { y: 0.7 }
    });

    const formatted = [
      `Hi Fathima,`,
      ``,
      `Inquiry Type: ${inquiryType}`,
      `From: ${name.trim()} (${email.trim()})`,
      ``,
      `Project / Collaboration Details:`,
      message.trim()
    ].join('\n');

    setDeliveryState({
      brief: formatted,
      delivered: result.delivered,
      savedToDb: result.savedToDb,
      emailSent: result.emailSent
    });
  };

  const mailtoHref = deliveryState
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `[${inquiryType}] Inquiry from ${name}`
      )}&body=${encodeURIComponent(deliveryState.brief)}`
    : `mailto:${PERSONAL_INFO.email}`;

  const handleCopyBrief = () => {
    if (!deliveryState) return;
    navigator.clipboard.writeText(deliveryState.brief);
    audioEngine.playKeyPress();
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2200);
  };

  return (
    <section id="connect" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="max-w-3xl space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
          <Shield className="w-4 h-4" /> COMM LINK // DEPLOY A PROJECT
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight uppercase">
          Launch Your <span className="text-gradient-accent">Next Website</span>
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed">
          Submit your project brief below to send directly to Fathima&apos;s Gmail inbox ({PERSONAL_INFO.email}).
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 hud-frame glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
          {deliveryState ? (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 rounded-xl bg-amber-400/15 border border-amber-400/45 space-y-1.5">
                <div className="text-sm font-heading font-bold text-amber-300 uppercase flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {deliveryState.delivered
                    ? 'Brief Transmitted Directly to Fathima!'
                    : 'Brief Armed — Send via Direct Channel Below'}
                </div>
                <p className="text-xs font-mono text-zinc-200">
                  {deliveryState.delivered
                    ? `${deliveryState.emailSent ? 'Email delivered to Gmail. ' : ''}${
                        deliveryState.savedToDb ? 'Saved to project database.' : ''
                      }`
                    : 'Backend SMTP/DB env vars are not active on this host, so use Email App or Copy Brief below to send immediately:'}
                </p>
              </div>

              <pre className="p-4 rounded-xl bg-black border border-white/20 text-xs font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed">
                {deliveryState.brief}
              </pre>

              <div className="grid sm:grid-cols-3 gap-3">
                <a
                  href={mailtoHref}
                  className="py-3 px-4 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase flex items-center justify-center gap-2 hover:bg-amber-300"
                >
                  <Mail className="w-4 h-4" /> Email App
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl border border-amber-400/50 bg-black text-amber-300 font-bold text-xs font-mono uppercase flex items-center justify-center gap-2 hover:bg-amber-400 hover:text-black transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn DM
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-3 px-4 rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 text-white font-mono text-xs uppercase flex items-center justify-center gap-2"
                >
                  {copiedBrief ? <Check className="w-4 h-4 text-amber-300" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedBrief ? 'Copied' : 'Copy Brief'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDeliveryState(null);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="text-xs font-mono text-zinc-400 hover:text-amber-300 underline"
              >
                ← Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-zinc-400 block">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or brand"
                    className="w-full px-4 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-zinc-400 block">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-zinc-400 block">Mission Type</label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Freelance Website Build">Freelance Website / 3D Landing Page</option>
                  <option value="Full-Stack Web or Flutter App">Full-Stack Web or Flutter App</option>
                  <option value="AI Feature / Assistant Integration">AI Feature / Assistant Integration</option>
                  <option value="Technical Collaboration / Co-Build">Technical Collaboration / Co-Build</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-zinc-400 block">Project Brief &amp; Goals *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what kind of website or product you need, reference links, timeline, or how you'd like to collaborate..."
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-amber-300 disabled:opacity-60 transition-colors shadow-[0_0_24px_rgba(245,197,66,0.25)]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Brief...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Directly to Fathima</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="hud-frame glass-panel rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-heading font-bold text-white uppercase">Direct Channels</h3>

            <div className="p-3.5 rounded-xl bg-black border border-amber-400/35 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase text-amber-300">Primary Email</div>
                <div className="text-xs font-mono font-semibold text-white truncate">
                  {PERSONAL_INFO.email}
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg border border-white/20 hover:bg-amber-400 hover:text-black text-zinc-200 transition-colors"
                title="Copy email"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-3.5 rounded-xl bg-amber-400 text-black hover:bg-amber-300 flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <div>
                  <div className="text-xs font-mono font-bold uppercase">Open Email Client</div>
                  <div className="text-[11px] font-mono">Direct freelance &amp; collab inbox</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="p-3.5 rounded-xl bg-black border border-white/15 flex items-center gap-3 text-xs font-mono text-zinc-300">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="hud-frame glass-panel rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-heading font-bold text-white uppercase">Network Nodes</h3>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-black hover:bg-amber-400 hover:text-black border border-white/20 flex items-center gap-2.5 text-xs font-mono text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-black hover:bg-amber-400 hover:text-black border border-white/20 flex items-center gap-2.5 text-xs font-mono text-white transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
