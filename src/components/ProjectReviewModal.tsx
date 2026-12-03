import React, { useState, useEffect } from 'react';
import type { Project, WorkReview } from '../types/portfolio';
import { GithubIcon } from './Icons';
import {
  X,
  ExternalLink,
  Check,
  Layers,
  Star,
  Handshake,
  MessageSquarePlus,
  Loader2
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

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

  if (!project) return null;

  const projectReviews = reviews.filter((r) => r.projectId === project.id);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim() || submitting) return;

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

    audioEngine.playSuccess();
    setReviewerName('');
    setReviewerRole('');
    setComment('');
    setSubmitMessage(
      result.persistedToDb
        ? `✓ Review published to public database for ${project.title}!`
        : result.emailSent
        ? `✓ Review logged & emailed to Fathima for ${project.title}!`
        : `✓ Review logged locally for ${project.title}.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="hud-frame w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel bg-black/95 p-6 sm:p-8 space-y-6 text-white relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg border border-white/20 hover:bg-amber-400 hover:text-black text-zinc-300 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 pr-12">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-amber-300">
            <Layers className="w-4 h-4" />
            <span>{project.category}</span>
            <span>//</span>
            <span className="text-white">{project.impactMetric}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase">
            {project.title}
          </h2>
          <p className="text-xs font-mono text-zinc-400">{project.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 border-b border-white/15 pb-3">
          <button
            onClick={() => setTab('overview')}
            className={`px-4 py-2 rounded-lg text-xs font-mono uppercase font-bold transition-colors ${
              tab === 'overview'
                ? 'bg-amber-400 text-black'
                : 'text-zinc-400 hover:text-white bg-white/5'
            }`}
          >
            Dossier &amp; Stack
          </button>
          <button
            onClick={() => setTab('review')}
            className={`px-4 py-2 rounded-lg text-xs font-mono uppercase font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'review'
                ? 'bg-amber-400 text-black'
                : 'text-zinc-400 hover:text-white bg-white/5'
            }`}
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Review ({projectReviews.length})</span>
          </button>
        </div>

        {tab === 'overview' ? (
          <div className="space-y-6">
            <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden border border-amber-400/25">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-zinc-200 bg-black/85 backdrop-blur-md px-3.5 py-2 rounded-lg border border-amber-400/30">
                {project.collabNote}
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {project.longDescription}
            </p>

            <div className="space-y-2.5">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-300">
                Engineering Specifications
              </h4>
              <ul className="space-y-2 text-sm text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-300">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded text-xs font-mono bg-white/5 border border-white/20 text-white"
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
              <div className="p-4 rounded-xl bg-amber-400/15 border border-amber-400/40 text-xs font-mono text-amber-200">
                {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4 p-5 rounded-xl bg-white/5 border border-white/15">
              <h4 className="text-sm font-heading font-bold text-white uppercase">
                Log a Work Audit &amp; Rating
              </h4>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                />
                <input
                  type="text"
                  value={reviewerRole}
                  onChange={(e) => setReviewerRole(e.target.value)}
                  placeholder="Role / Company"
                  className="px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono text-zinc-400 mr-1">Score:</span>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setRating(num)}
                      className="p-1 hover:scale-110 transition-transform"
                      aria-label={`Rate ${num} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          num <= rating ? 'text-amber-300 fill-amber-300' : 'text-zinc-600'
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
                placeholder="Share feedback on UI, 3D WebGL, architecture, or collaboration ideas..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/20 text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
              />

              <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={collabInterest}
                  onChange={(e) => setCollabInterest(e.target.checked)}
                  className="accent-amber-400"
                />
                <span>Interested in collaborating or hiring based on this work</span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-lg bg-amber-400 text-black font-bold text-xs font-mono uppercase hover:bg-amber-300 disabled:opacity-60 flex items-center gap-2 transition-colors"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{submitting ? 'Publishing...' : 'Publish Work Review'}</span>
              </button>
            </form>

            <div className="space-y-3">
              {projectReviews.length === 0 ? (
                <p className="text-xs font-mono text-zinc-500 text-center py-4">
                  No reviews yet for this build — log the first audit above.
                </p>
              ) : (
                projectReviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl bg-white/5 border border-white/15 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-bold text-white">{rev.reviewerName}</span>
                        <span className="text-xs font-mono text-zinc-400 ml-2">
                          • {rev.reviewerRole}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-mono text-amber-300 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> {rev.rating}/5
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onCollabWithProject(project);
              onClose();
            }}
            className="px-4 py-2.5 rounded-lg border border-amber-400/50 bg-amber-400/15 text-amber-300 hover:bg-amber-400 hover:text-black text-xs font-mono font-bold uppercase flex items-center gap-2 transition-all"
          >
            <Handshake className="w-4 h-4" />
            <span>Collaborate Similar</span>
          </button>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border border-white/25 hover:bg-amber-400 hover:text-black text-xs font-mono text-white flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4" /> Repository
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-amber-400 text-black font-bold text-xs font-mono uppercase flex items-center gap-2 hover:bg-amber-300 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
