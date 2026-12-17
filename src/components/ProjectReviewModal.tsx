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
  Loader2,
  Play,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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
  const [liveEmbed, setLiveEmbed] = useState(false);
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
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '102%' }}
            animate={{ x: 0 }}
            exit={{ x: '102%' }}
            transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-[780px] h-[100dvh] flex flex-col shadow-2xl"
            style={{
              backgroundColor: 'var(--case-bg)',
              color: 'var(--case-fg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Case Sheet Bar */}
            <div
              className="flex items-center justify-between px-6 sm:px-9 py-4 border-b font-mono-meta text-xs shrink-0"
              style={{ borderColor: 'var(--case-line)' }}
            >
              <span>Case · {project.category}</span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:opacity-75"
                style={{ color: 'var(--case-fg)' }}
                aria-label="Close case sheet"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Case Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-9 py-7 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-4xl sm:text-5xl leading-[0.9] tracking-tight" style={{ color: 'var(--case-fg)' }}>
                  {project.title}
                </h2>
                <p className="font-mono-meta text-xs" style={{ color: 'var(--case-secondary)' }}>
                  {project.subtitle}
                </p>
              </div>

              {/* Case / Review Switcher */}
              <div
                className="flex items-center gap-2 border-b pb-3"
                style={{ borderColor: 'var(--case-line)' }}
              >
                <button
                  type="button"
                  onClick={() => setTab('overview')}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors"
                  style={
                    tab === 'overview'
                      ? { backgroundColor: 'var(--case-fg)', color: 'var(--case-bg)' }
                      : { color: 'var(--case-secondary)', border: '1px solid var(--case-line)' }
                  }
                >
                  Case Overview
                </button>
                <button
                  type="button"
                  onClick={() => setTab('review')}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  style={
                    tab === 'review'
                      ? { backgroundColor: 'var(--case-fg)', color: 'var(--case-bg)' }
                      : { color: 'var(--case-secondary)', border: '1px solid var(--case-line)' }
                  }
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Reviews ({projectReviews.length})</span>
                </button>
              </div>

              {tab === 'overview' ? (
                <div className="space-y-6">
                  {/* Dotted Blueprint Stage + Clipped Media Reveal / Live Interactive Iframe */}
                  <motion.div
                    initial={{ clipPath: 'inset(100% 0 0 0)' }}
                    animate={{ clipPath: 'inset(0% 0 0 0)' }}
                    transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
                    className="case-stage-dots relative aspect-video rounded-md overflow-hidden border"
                    style={{ borderColor: 'var(--case-line)' }}
                  >
                    {liveEmbed && project.demoUrl ? (
                      <iframe
                        src={project.demoUrl}
                        title={`${project.title} live preview`}
                        className="w-full h-full border-0 bg-black"
                        loading="lazy"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {project.demoUrl && (
                      <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLiveEmbed((prev) => !prev)}
                          className="px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-transform hover:scale-105 shadow-md"
                          style={{ backgroundColor: 'var(--case-accent)', color: '#0c0c0d' }}
                        >
                          {liveEmbed ? (
                            <>
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>Show Preview Image</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              <span>Interact Live Here</span>
                            </>
                          )}
                        </button>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shadow-md"
                          style={{ backgroundColor: 'var(--case-fg)', color: 'var(--case-bg)' }}
                        >
                          <span>New tab</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </motion.div>

                  {/* Mono Facts Grid (andreysol.in dt/dd pattern) */}
                  <dl
                    className="grid sm:grid-cols-3 gap-4 pb-5 border-b font-mono-meta text-xs"
                    style={{ borderColor: 'var(--case-line)' }}
                  >
                    <div>
                      <dt className="text-[11px] mb-1" style={{ color: 'var(--case-secondary)' }}>
                        Outcome
                      </dt>
                      <dd className="m-0 font-medium">{project.impactMetric}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] mb-1" style={{ color: 'var(--case-secondary)' }}>
                        Year
                      </dt>
                      <dd className="m-0 font-medium">{project.year}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] mb-1" style={{ color: 'var(--case-secondary)' }}>
                        Stack
                      </dt>
                      <dd className="m-0 font-medium">{project.techStack.join(' · ')}</dd>
                    </div>
                  </dl>

                  {/* Narrative */}
                  <div className="space-y-3 max-w-[58ch]">
                    <p className="text-lg font-medium leading-snug" style={{ color: 'var(--case-fg)' }}>
                      {project.longDescription}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--case-secondary)' }}>
                      {project.collabNote}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2.5">
                    <h4 className="font-mono-meta text-[11px]" style={{ color: 'var(--case-secondary)' }}>
                      Key highlights
                    </h4>
                    <ul className="space-y-2 text-sm" style={{ color: 'var(--case-fg)' }}>
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--case-accent)' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.diagramUrl && (
                    <div className="space-y-2.5 pt-2">
                      <h4 className="font-mono-meta text-[11px]" style={{ color: 'var(--case-secondary)' }}>
                        Hardware schematic
                      </h4>
                      <div
                        className="case-stage-dots rounded-md border p-4 overflow-hidden"
                        style={{ borderColor: 'var(--case-line)' }}
                      >
                        <img
                          src={project.diagramUrl}
                          alt={`${project.title} hardware schematic`}
                          loading="lazy"
                          className="w-full h-auto rounded"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {submitMessage && (
                    <div
                      className="p-4 rounded-xl border text-xs font-medium"
                      style={{
                        borderColor: 'var(--case-accent)',
                        backgroundColor: 'rgba(232, 93, 0, 0.1)'
                      }}
                    >
                      {submitMessage}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmitReview}
                    className="space-y-4 p-5 rounded-xl border"
                    style={{ borderColor: 'var(--case-line)' }}
                  >
                    <h4 className="text-sm font-semibold">Leave a Project Review</h4>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="Your Name *"
                        className="px-3.5 py-2.5 rounded-lg border bg-transparent text-xs focus:outline-none"
                        style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
                      />
                      <input
                        type="text"
                        value={reviewerRole}
                        onChange={(e) => setReviewerRole(e.target.value)}
                        placeholder="Role / Company"
                        className="px-3.5 py-2.5 rounded-lg border bg-transparent text-xs focus:outline-none"
                        style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs mr-1" style={{ color: 'var(--case-secondary)' }}>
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
                                color: num <= rating ? 'var(--case-accent)' : 'var(--case-line)',
                                fill: num <= rating ? 'var(--case-accent)' : 'transparent'
                              }}
                            />
                          </button>
                        ))}
                      </div>

                      <select
                        value={focusArea}
                        onChange={(e) => setFocusArea(e.target.value as WorkReview['focusArea'])}
                        className="px-3 py-1.5 rounded-lg border bg-transparent text-xs focus:outline-none"
                        style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
                      >
                        {FOCUS_AREAS.map((area) => (
                          <option key={area} value={area} style={{ color: '#0c0c0d', backgroundColor: '#f3f3f0' }}>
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
                      className="w-full px-3.5 py-2.5 rounded-lg border bg-transparent text-xs resize-none focus:outline-none"
                      style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
                    />

                    <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: 'var(--case-secondary)' }}>
                      <input
                        type="checkbox"
                        checked={collabInterest}
                        onChange={(e) => setCollabInterest(e.target.checked)}
                        className="accent-[#e85d00]"
                      />
                      <span>Interested in collaborating or hiring based on this work</span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-60"
                      style={{ backgroundColor: 'var(--case-fg)', color: 'var(--case-bg)' }}
                    >
                      {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{submitting ? 'Publishing...' : 'Publish Review'}</span>
                    </button>
                  </form>

                  <div className="space-y-3">
                    {projectReviews.length === 0 ? (
                      <p className="text-xs text-center py-4" style={{ color: 'var(--case-secondary)' }}>
                        No reviews yet for this project — leave the first one above.
                      </p>
                    ) : (
                      projectReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-xl border space-y-2"
                          style={{ borderColor: 'var(--case-line)' }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-sm font-semibold">{rev.reviewerName}</span>
                              <span className="text-xs ml-2" style={{ color: 'var(--case-secondary)' }}>
                                · {rev.reviewerRole}
                              </span>
                            </div>
                            <span className="flex items-center gap-1 font-mono-meta text-xs font-medium" style={{ color: 'var(--case-accent)' }}>
                              <Star className="w-3.5 h-3.5" style={{ color: 'var(--case-accent)', fill: 'var(--case-accent)' }} /> {rev.rating}/5
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed" style={{ color: 'var(--case-secondary)' }}>
                            {rev.comment}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Case Sheet Footer Actions */}
            <div
              className="px-6 sm:px-9 py-4 border-t flex flex-wrap items-center justify-between gap-3 shrink-0"
              style={{ borderColor: 'var(--case-line)' }}
            >
              <button
                type="button"
                onClick={() => {
                  onCollabWithProject(project);
                  onClose();
                }}
                className="px-4 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
              >
                <Handshake className="w-4 h-4" style={{ color: 'var(--case-accent)' }} />
                <span>Collaborate Similar</span>
              </button>

              <div className="flex items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border text-xs font-medium inline-flex items-center gap-2"
                    style={{ borderColor: 'var(--case-line)', color: 'var(--case-fg)' }}
                  >
                    <GithubIcon className="w-4 h-4" /> Repository
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--case-accent)', color: '#0c0c0d' }}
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
