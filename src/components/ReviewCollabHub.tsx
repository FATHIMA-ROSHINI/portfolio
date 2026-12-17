import React, { useState } from 'react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import type { WorkReview } from '../types/portfolio';
import {
  Star,
  Handshake,
  Code2,
  Briefcase,
  Send,
  Mail,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { VIEWPORT_ONCE, fadeUpVariants, staggerParentVariants } from '../utils/motion';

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
    <section id="reviews" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="max-w-2xl space-y-3 mb-12"
      >
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
          03 / Reviews &amp; Collaboration
        </div>
        <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-[1.05]" style={{ color: 'var(--fg-primary)' }}>
          Review my work &amp; <span style={{ color: 'var(--accent)' }}>collaborate</span>
        </h2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
          Clients, founders, and fellow engineers can rate any build, share technical feedback, or propose a collaboration directly from live projects.
        </p>
      </motion.div>

      <motion.div
        variants={staggerParentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid md:grid-cols-3 gap-5 mb-12"
      >
        <motion.div variants={fadeUpVariants} className="editorial-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-soft)' }}>
            <Briefcase className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          </div>
          <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
            Hire for a Project
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            Commission a custom website, 3D landing page, Flutter mobile app, or SaaS MVP built from design to deployment.
          </p>
          <button
            type="button"
            onClick={() =>
              onStartCollab('Inquiry: Hire Fathima for a freelance website, app, or AI project.')
            }
            className="text-xs font-semibold hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Request a quote →
          </button>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="editorial-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-soft)' }}>
            <Handshake className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          </div>
          <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
            Tech &amp; AI Co-Build
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            Looking for a web, Flutter, AI/ML, or robotics hardware partner for a startup product or prototype? Let&apos;s build together.
          </p>
          <button
            type="button"
            onClick={() =>
              onStartCollab('Inquiry: Technical Co-Build / AI, Web, or Robotics Collaboration.')
            }
            className="text-xs font-semibold hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Propose collaboration →
          </button>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="editorial-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-soft)' }}>
            <Code2 className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          </div>
          <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--fg-primary)' }}>
            Project Feedback
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            Rate shipped projects on UI/UX, architecture, AI depth, or real-world utility using the review form below.
          </p>
          <a
            href="#review-form"
            className="inline-block text-xs font-semibold hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Write a review ↓
          </a>
        </motion.div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <form
          id="review-form"
          onSubmit={handleSubmit}
          className="lg:col-span-5 editorial-card rounded-3xl p-6 sm:p-7 space-y-4"
        >
          <h3 className="font-display text-2xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
            Submit Project Review
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
              Project
            </label>
            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs input-editorial"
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
              <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                Your Name *
              </label>
              <input
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs input-editorial"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
                Role / Team
              </label>
              <input
                type="text"
                value={reviewerRole}
                onChange={(e) => setReviewerRole(e.target.value)}
                placeholder="e.g. Founder"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs input-editorial"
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
                    className="w-5 h-5"
                    style={{
                      color: n <= rating ? 'var(--accent)' : 'var(--border-strong)',
                      fill: n <= rating ? 'var(--accent)' : 'transparent'
                    }}
                  />
                </button>
              ))}
            </div>

            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value as WorkReview['focusArea'])}
              className="px-3 py-1.5 rounded-xl text-xs input-editorial"
            >
              {FOCUS_AREAS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium block" style={{ color: 'var(--fg-secondary)' }}>
              Review &amp; Feedback *
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share feedback on design, architecture, or how you'd like to collaborate..."
              className="w-full px-3.5 py-2.5 rounded-xl text-xs input-editorial resize-none"
            />
          </div>

          <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: 'var(--fg-secondary)' }}>
            <input
              type="checkbox"
              checked={collabInterest}
              onChange={(e) => setCollabInterest(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            <span>Interested in collaborating or hiring based on this work</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-60 btn-primary"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Publish Review
              </>
            )}
          </button>

          {submittedResult && (
            <div
              className="p-3.5 rounded-2xl border space-y-2 text-xs"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)'
              }}
            >
              <div className="font-semibold" style={{ color: 'var(--fg-primary)' }}>
                {submittedResult.persistedToDb
                  ? 'Published to database & notified Fathima.'
                  : submittedResult.emailSent
                  ? 'Saved & emailed directly to Fathima (rxzrosh@gmail.com).'
                  : 'Saved locally. Send a copy directly to Fathima:'}
              </div>
              {!submittedResult.persistedToDb && !submittedResult.emailSent && (
                <a
                  href={buildMailtoForReview(submittedResult.review)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold btn-primary"
                >
                  <Mail className="w-3.5 h-3.5" /> Email Review
                </a>
              )}
            </div>
          )}
        </form>

        <div className="lg:col-span-7 space-y-4">
          {reviews.length === 0 ? (
            <div className="editorial-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
                  Review Focus Areas
                </div>
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                  What you can evaluate &amp; collaborate on
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  Submitted reviews are sent directly to Fathima&apos;s inbox and synced when a review database is connected.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: 'UI/UX & 3D Graphics',
                    detail: 'Responsive layouts, Three.js scenes, GLSL shaders, and custom event websites.'
                  },
                  {
                    title: 'Flutter & Full-Stack Apps',
                    detail: 'Cross-platform mobile/web interfaces paired with FastAPI, WebSockets & SQL.'
                  },
                  {
                    title: 'AI / ML & Multi-Agent Depth',
                    detail: 'PyTorch models, RAG copilots, LangGraph orchestration & explainable risk pipelines.'
                  },
                  {
                    title: 'Robotics & Hardware Builds',
                    detail: 'ESP32 firmware, BLE sensor control, HC-SR04 ultrasonics & OpenCV navigation.'
                  }
                ].map((area) => (
                  <div
                    key={area.title}
                    className="p-4 rounded-2xl border space-y-1"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)'
                    }}
                  >
                    <div className="text-xs font-semibold" style={{ color: 'var(--fg-primary)' }}>
                      {area.title}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                  Project Reviews ({reviews.length})
                </h3>
                <span className="font-mono-meta text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                  {reviewsBackendLive ? 'Live Database Synced' : 'Saved Locally'}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="editorial-card rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-meta truncate max-w-[180px]"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)'
                          }}
                        >
                          {rev.projectTitle}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-mono-meta font-medium" style={{ color: 'var(--fg-primary)' }}>
                          <Star className="w-3.5 h-3.5" style={{ color: 'var(--accent)', fill: 'var(--accent)' }} /> {rev.rating}.0
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
                        &quot;{rev.comment}&quot;
                      </p>
                    </div>

                    <div
                      className="pt-3 border-t flex items-center justify-between gap-2 text-xs"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div>
                        <div className="font-semibold" style={{ color: 'var(--fg-primary)' }}>
                          {rev.reviewerName}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                          {rev.reviewerRole}
                        </div>
                      </div>
                      {rev.collabInterest && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-medium"
                          style={{
                            backgroundColor: 'var(--emerald-soft)',
                            color: 'var(--emerald)'
                          }}
                        >
                          Collab Open
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
