import React, { useState, useEffect } from 'react';
import type { Project, WorkReview } from '../types/portfolio';
import { GithubIcon } from './Icons';
import {
  X,
  ExternalLink,
  Check,
  Star,
  Handshake,
  MessageSquarePlus,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPO_EASE } from '../utils/motion';

interface ProjectReviewModalProps {
  project: Project | null;
  initialTab?: 'overview' | 'review';
  reviews: WorkReview[];
  onClose: () => void;
  onAddReview: (review: Omit<WorkReview, 'id' | 'createdAt'>) => Promise<{ persistedToDb: boolean; emailSent: boolean; review: WorkReview }>;
  onCollabWithProject: (project: Project) => void;
}

const FOCUS_AREAS: WorkReview['focusArea'][] = [
  'UI/UX & 3D',
  'Architecture',
  'AI Depth',
  'Business Impact',
  'Collaboration'
];

export const ProjectReviewModal: React.FC<ProjectReviewModalProps> = ({
  project,
  initialTab = 'overview',
  reviews,
  onClose,
  onAddReview,
  onCollabWithProject
}) => {
  const [tab, setTab] = useState<'overview' | 'review'>(initialTab);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRole, setReviewerRole] = useState('');
  const [rating, setRating] = useState(5);
  const [focusArea, setFocusArea] = useState<WorkReview['focusArea']>('UI/UX & 3D');
  const [comment, setComment] = useState('');
  const [collabInterest, setCollabInterest] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [project, onClose]);

  const projectReviews = project ? reviews.filter((r) => r.projectId === project.id) : [];

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !reviewerName.trim() || !comment.trim() || submitting) return;

    setSubmitting(true);
    const result = await onAddReview({
      projectId: project.id,
      projectTitle: project.title,
      reviewerName: reviewerName.trim(),
      reviewerRole: reviewerRole.trim() || 'Visitor / Collaborator',
      rating,
      focusArea,
      comment: comment.trim(),
      collabInterest
    });
    setSubmitting(false);

    setReviewerName('');
    setReviewerRole('');
    setComment('');
    setSubmitMessage(
      result.persistedToDb
        ? `Review published to public database for ${project.title}.`
        : result.emailSent
        ? `Review logged & emailed to Fathima for ${project.title}.`
        : `Review saved locally for ${project.title}.`
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EXPO_EASE }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 space-y-6 relative shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--fg-primary)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--fg-primary)'
              }}
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 pr-12">
              <div className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
                {project.category} · {project.impactMetric}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl tracking-tight" style={{ color: 'var(--fg-primary)' }}>
                {project.title}
              </h2>
              <p className="text-xs" style={{ color: 'var(--fg-secondary)' }}>
                {project.subtitle}
              </p>
            </div>

            <div
              className="flex items-center gap-2 border-b pb-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={() => setTab('overview')}
                className="px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                style={
                  tab === 'overview'
                    ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                    : { backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-secondary)' }
                }
              >
                Overview &amp; Stack
              </button>
              <button
                type="button"
                onClick={() => setTab('review')}
                className="px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors"
                style={
                  tab === 'review'
                    ? { backgroundColor: 'var(--fg-primary)', color: 'var(--bg-page)' }
                    : { backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-secondary)' }
                }
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Review ({projectReviews.length})</span>
              </button>
            </div>

            {tab === 'overview' ? (
              <div className="space-y-6">
                <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(17,17,16,0.72) 0%, transparent 60%)' }}
                  />
                  <div
                    className="absolute bottom-3 left-3 right-3 text-xs backdrop-blur-md px-3.5 py-2.5 rounded-xl border"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--fg-primary)'
                    }}
                  >
                    {project.collabNote}
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  {project.longDescription}
                </p>

                <div className="space-y-2.5">
                  <h4 className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
                    Key Highlights
                  </h4>
                  <ul className="space-y-2 text-sm" style={{ color: 'var(--fg-secondary)' }}>
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono-meta text-[11px]" style={{ color: 'var(--accent)' }}>
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full font-mono-meta text-xs border"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--fg-primary)'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {submitMessage && (
                  <div
                    className="p-4 rounded-2xl border text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent)',
                      color: 'var(--fg-primary)'
                    }}
                  >
                    {submitMessage}
                  </div>
                )}

                <form
                  onSubmit={handleSubmitReview}
                  className="space-y-4 p-5 rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <h4 className="text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
                    Leave a Project Review
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Your Name *"
                      className="px-3.5 py-2.5 rounded-xl text-xs input-editorial"
                    />
                    <input
                      type="text"
                      value={reviewerRole}
                      onChange={(e) => setReviewerRole(e.target.value)}
                      placeholder="Role / Company"
                      className="px-3.5 py-2.5 rounded-xl text-xs input-editorial"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs mr-1" style={{ color: 'var(--fg-secondary)' }}>
                        Score:
                      </span>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          type="button"
                          key={num}
                          onClick={() => setRating(num)}
                          className="p-1 hover:scale-110 transition-transform"
                          aria-label={`Rate ${num} stars`}
                        >
                          <Star
                            className="w-5 h-5"
                            style={{
                              color: num <= rating ? 'var(--accent)' : 'var(--border-strong)',
                              fill: num <= rating ? 'var(--accent)' : 'transparent'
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
                      {FOCUS_AREAS.map((area) => (
                        <option key={area} value={area}>
                          Focus: {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share feedback on UI, architecture, or collaboration ideas..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs input-editorial resize-none"
                  />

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
                    className="px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 disabled:opacity-60 btn-primary"
                  >
                    {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{submitting ? 'Publishing...' : 'Publish Review'}</span>
                  </button>
                </form>

                <div className="space-y-3">
                  {projectReviews.length === 0 ? (
                    <p className="text-xs text-center py-4" style={{ color: 'var(--fg-muted)' }}>
                      No reviews yet for this project — leave the first one above.
                    </p>
                  ) : (
                    projectReviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-2xl border space-y-2"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border-hairline)'
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
                              {rev.reviewerName}
                            </span>
                            <span className="text-xs ml-2" style={{ color: 'var(--fg-muted)' }}>
                              · {rev.reviewerRole}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 font-mono-meta text-xs font-medium" style={{ color: 'var(--accent)' }}>
                            <Star className="w-3.5 h-3.5" style={{ color: 'var(--accent)', fill: 'var(--accent)' }} /> {rev.rating}/5
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                          {rev.comment}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={() => {
                  onCollabWithProject(project);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 btn-secondary"
              >
                <Handshake className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span>Collaborate Similar</span>
              </button>

              <div className="flex items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full text-xs font-medium flex items-center gap-2 btn-secondary"
                  >
                    <GithubIcon className="w-4 h-4" /> Repository
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 btn-primary"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
