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
  ArrowUpRight,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { VIEWPORT_ONCE, fadeUpVariants } from '../utils/motion';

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
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2200);
  };

  return (
    <section id="connect" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="max-w-2xl space-y-3 mb-12"
      >
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
          05 / Contact
        </div>
        <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
          Let&apos;s build your <span style={{ color: 'var(--accent)' }}>next project</span>
        </h2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
          Send your project brief below to reach Fathima directly at {PERSONAL_INFO.email}.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 editorial-card rounded-3xl p-6 sm:p-8 space-y-6">
          {deliveryState ? (
            <div className="space-y-5">
              <div
                className="p-4 rounded-2xl border space-y-1.5"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)'
                }}
              >
                <div className="text-sm font-semibold flex items-center gap-2" style={{ color: 'var(--fg-primary)' }}>
                  <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  {deliveryState.delivered
                    ? 'Inquiry Sent to Fathima!'
                    : 'Brief Ready — Send via Direct Channel Below'}
                </div>
                <p className="text-xs" style={{ color: 'var(--fg-secondary)' }}>
                  {deliveryState.delivered
                    ? `${deliveryState.emailSent ? 'Email delivered to Gmail. ' : ''}${
                        deliveryState.savedToDb ? 'Saved to project database.' : ''
                      }`
                    : 'Use Email App or Copy Brief below to send immediately:'}
                </p>
              </div>

              <pre
                className="p-4 rounded-2xl border font-mono-meta text-xs whitespace-pre-wrap leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--fg-primary)'
                }}
              >
                {deliveryState.brief}
              </pre>

              <div className="grid sm:grid-cols-3 gap-3">
                <a
                  href={mailtoHref}
                  className="py-3 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 btn-primary"
                >
                  <Mail className="w-4 h-4" /> Email App
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 btn-secondary"
                >
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn DM
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-3 px-4 rounded-full text-xs font-medium flex items-center justify-center gap-2 btn-secondary"
                >
                  {copiedBrief ? <Check className="w-4 h-4" style={{ color: 'var(--emerald)' }} /> : <Copy className="w-4 h-4" />}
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
                className="text-xs font-medium hover:underline"
                style={{ color: 'var(--fg-secondary)' }}
              >
                ← Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="w-full px-4 py-2.5 rounded-xl text-xs input-editorial"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl text-xs input-editorial"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                  Project Type
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs input-editorial"
                >
                  <option value="Freelance Website Build">Website / 3D Landing Page</option>
                  <option value="Full-Stack Web or Flutter App">Full-Stack Web or Flutter App</option>
                  <option value="AI Feature / ML System">AI Feature / ML Integration</option>
                  <option value="Robotics & Hardware Prototype">Robotics &amp; Hardware Prototype</option>
                  <option value="Technical Collaboration / Co-Build">Technical Collaboration / Co-Build</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                  Project Brief &amp; Goals *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you need built, reference links, timeline, or how you'd like to collaborate..."
                  className="w-full px-4 py-3 rounded-xl text-xs input-editorial resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-60 btn-primary"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Inquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="editorial-card rounded-3xl p-6 space-y-4">
            <h3 className="font-display text-2xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
              Direct Contact
            </h3>

            <div
              className="p-3.5 rounded-2xl border flex items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div className="min-w-0">
                <div className="font-mono-meta text-[10px]" style={{ color: 'var(--accent)' }}>
                  Primary Email
                </div>
                <div className="font-mono-meta text-xs font-medium truncate" style={{ color: 'var(--fg-primary)' }}>
                  {PERSONAL_INFO.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-full border transition-colors hover:bg-[var(--bg-page)]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--fg-primary)' }}
                title="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-4 rounded-2xl flex items-center justify-between btn-primary"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <div>
                  <div className="text-xs font-semibold">Open Email Client</div>
                  <div className="text-[11px] opacity-80">Direct freelance &amp; collab inbox</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div
              className="p-3.5 rounded-2xl border flex items-center gap-3 text-xs"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--fg-secondary)'
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="editorial-card rounded-3xl p-6 space-y-3">
            <h3 className="text-base font-semibold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
              Profiles
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-medium btn-secondary"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-medium btn-secondary"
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
