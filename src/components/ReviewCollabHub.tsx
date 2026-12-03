import React, { useState } from 'react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import type { WorkReview } from '../types/portfolio';
import {
  Star,
  Handshake,
  MessageSquareHeart,
  Code2,
  Shield,
  Send,
  Mail,
  Loader2
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface ReviewCollabHubProps {
  reviews: WorkReview[];
  reviewsBackendLive: boolean;
  onAddReview: (review: Omit<WorkReview, 'id' | 'createdAt'>) => Promise<{ persistedToDb: boolean; emailSent: boolean; review: WorkReview }>;
  onStartCollab: (prefillSummary: string) => void;
}

const FOCUS_AREAS: WorkReview['focusArea'][] = [
  'UI/UX & 3D',
  'Architecture',
  'AI Depth',
  'Business Impact',
  'Collaboration'
];

export const ReviewCollabHub: React.FC<ReviewCollabHubProps> = ({
  reviews,
  reviewsBackendLive,
  onAddReview,
  onStartCollab
}) => {
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRole, setReviewerRole] = useState('');
  const [rating, setRating] = useState(5);
  const [focusArea, setFocusArea] = useState<WorkReview['focusArea']>('UI/UX & 3D');
  const [comment, setComment] = useState('');
  const [collabInterest, setCollabInterest] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    persistedToDb: boolean;
    emailSent: boolean;
    review: WorkReview;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim() || submitting) return;
    const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

    setSubmitting(true);
    const result = await onAddReview({
      projectId: project.id,
      projectTitle: project.title,
      reviewerName: reviewerName.trim(),
      reviewerRole: reviewerRole.trim() || 'Client / Collaborator',
      rating,
      focusArea,
      comment: comment.trim(),
      collabInterest
    });
    setSubmitting(false);

    audioEngine.playSuccess();
    setSubmittedResult(result);
    setReviewerName('');
    setReviewerRole('');
    setComment('');
  };

  const buildMailtoForReview = (rev: WorkReview) => {
    const subject = encodeURIComponent(`Work Review & Collaboration: ${rev.projectTitle}`);
    const body = encodeURIComponent(
      `Hi Fathima,\n\nI just reviewed "${rev.projectTitle}" on your portfolio (${rev.rating}/5 - ${rev.focusArea}).\n\nFeedback:\n${rev.comment}\n\nInterested in collaborating: ${rev.collabInterest ? 'Yes' : 'Not right now'}\n\nBest,\n${rev.reviewerName} (${rev.reviewerRole})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="reviews" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="max-w-3xl space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
          <MessageSquareHeart className="w-4 h-4" /> PEER AUDIT &amp; ALLIANCE PROTOCOL
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight uppercase">
          Review My Work &amp; <span className="text-gradient-accent">Join Forces</span>
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed">
          Clients, founders, and engineers can rate any build, leave technical feedback, or initiate a collaboration directly from verified work.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-12">
        <div className="hud-frame glass-panel rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white uppercase">Hire Web Architect</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Commission a black-and-gold 3D landing page, SaaS MVP, or company website built from scratch to deployment.
          </p>
          <button
            onClick={() =>
              onStartCollab('Protocol: Hire Fathima as Freelance Web Architect for a custom website/app.')
            }
            className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider hover:underline"
          >
            Request Build Quote →
          </button>
        </div>

        <div className="hud-frame glass-panel rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Handshake className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white uppercase">Tech &amp; AI Co-Build</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Need a frontend/3D, Flutter, or AI/ML partner for a startup MVP, hackathon, or product sprint? Let&apos;s collaborate.
          </p>
          <button
            onClick={() =>
              onStartCollab('Protocol: Technical Co-Build / Startup / AI + Web Collaboration.')
            }
            className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider hover:underline"
          >
            Propose Co-Build →
          </button>
        </div>

        <div className="hud-frame glass-panel rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white uppercase">Open Work Audit</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Evaluate my live projects on UI/UX, 3D WebGL, AI depth, or architecture below and connect based on proven output.
          </p>
          <a
            href="#review-form"
            className="inline-block text-xs font-mono font-bold text-amber-300 uppercase tracking-wider hover:underline"
          >
            Submit Work Audit ↓
          </a>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <form
          id="review-form"
          onSubmit={handleSubmit}
          className="lg:col-span-5 hud-frame glass-panel rounded-2xl p-6 sm:p-7 space-y-4"
        >
          <h3 className="text-xl font-heading font-bold text-white uppercase">
            Submit Project Review
          </h3>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase text-zinc-400 block">Target Build</label>
            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
            >
              {PROJECTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-zinc-400 block">Your Name *</label>
              <input
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Arjun Nair"
                className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-zinc-400 block">Role / Team</label>
              <input
                type="text"
                value={reviewerRole}
                onChange={(e) => setReviewerRole(e.target.value)}
                placeholder="e.g. Founder"
                className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setRating(n)}
                  className="p-1 hover:scale-110 transition-transform"
                  aria-label={`Rate ${n} stars`}
                >
                  <Star
                    className={`w-5 h-5 ${
                      n <= rating ? 'text-amber-300 fill-amber-300' : 'text-zinc-600'
                    }`}
                  />
                </button>
              ))}
            </div>

            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value as WorkReview['focusArea'])}
              className="px-3 py-1.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
            >
              {FOCUS_AREAS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase text-zinc-400 block">Review &amp; Collab Note *</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share feedback on design, 3D execution, or how you'd like to collaborate..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 cursor-pointer">
            <input
              type="checkbox"
              checked={collabInterest}
              onChange={(e) => setCollabInterest(e.target.checked)}
              className="accent-amber-400"
            />
            <span>Interested in collaborating / hiring based on this work</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-amber-300 disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Publish Review
              </>
            )}
          </button>

          {submittedResult && (
            <div className="p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/40 space-y-2 text-xs font-mono">
              <div className="text-amber-200 font-semibold">
                {submittedResult.persistedToDb
                  ? '✓ Published to public database & notified Fathima!'
                  : submittedResult.emailSent
                  ? '✓ Saved & emailed directly to Fathima (rxzrosh@gmail.com)!'
                  : '✓ Saved locally. Send a copy directly to Fathima:'}
              </div>
              {!submittedResult.persistedToDb && !submittedResult.emailSent && (
                <a
                  href={buildMailtoForReview(submittedResult.review)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-black font-bold uppercase"
                >
                  <Mail className="w-3.5 h-3.5" /> Email Review
                </a>
              )}
            </div>
          )}
        </form>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-bold text-white uppercase">
              Public Review Log ({reviews.length})
            </h3>
            <span className="text-[11px] font-mono text-amber-300/80 uppercase tracking-wider">
              {reviewsBackendLive ? 'Live Database Synced' : 'Local Session Storage'}
            </span>
          </div>

          {reviews.length === 0 ? (
            <div className="hud-frame glass-panel rounded-2xl p-10 text-center space-y-3">
              <Star className="w-8 h-8 text-amber-300 mx-auto" />
              <div className="font-heading font-bold text-lg text-white uppercase">
                Awaiting First Field Review
              </div>
              <p className="text-sm text-zinc-400 max-w-md mx-auto">
                Zero fabricated testimonials—inspect any project in the Armory above and log an authentic review or collaboration inquiry.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="glass-panel rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-400/15 text-amber-300 border border-amber-400/35 truncate max-w-[180px]">
                        {rev.projectTitle}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-mono text-amber-300 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> {rev.rating}.0
                      </span>
                    </div>

                    <p className="text-sm text-zinc-200 leading-relaxed">&quot;{rev.comment}&quot;</p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-mono">
                    <div>
                      <div className="font-semibold text-white">{rev.reviewerName}</div>
                      <div className="text-[11px] text-zinc-400">{rev.reviewerRole}</div>
                    </div>
                    {rev.collabInterest && (
                      <span className="px-2 py-0.5 rounded bg-amber-400 text-black font-bold text-[10px] uppercase">
                        Collab Open
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
