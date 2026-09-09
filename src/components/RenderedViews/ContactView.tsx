import React, { useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { Mail, Send, Check, Copy, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../../utils/audio';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    audioEngine.playKeyPress();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    audioEngine.playSuccess();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
  };

  return (
    <div className="contact-view-wrapper p-6 md:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header */}
      <div className="border-b border-editor-border pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
          <Send className="w-4 h-4" /> Initiate Contact & Collaboration
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
          Get In <span className="text-editor-accent">Touch</span>
        </h2>
        <p className="text-sm text-editor-muted mt-2">
          Have a project in mind, job opportunity, or technical question? Drop me a line below!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Contact Form */}
        <div className="md:col-span-3 p-6 md:p-8 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-6">
          {submitted ? (
            <div className="p-8 text-center space-y-4 animate-scale-up">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-editor-fg">Message Received!</h3>
              <p className="text-sm text-editor-muted">
                Thank you for reaching out, <strong>{formData.name}</strong>. I will get back to your email ({formData.email}) shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="px-4 py-2 rounded-xl text-xs font-mono border border-editor-border hover:border-editor-accent text-editor-fg"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-editor-muted">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-2.5 rounded-xl text-xs font-mono bg-editor-bg border border-editor-border text-editor-fg placeholder-editor-muted/60 focus:outline-none focus:border-editor-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-editor-muted">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. sarah@company.com"
                  className="w-full px-4 py-2.5 rounded-xl text-xs font-mono bg-editor-bg border border-editor-border text-editor-fg placeholder-editor-muted/60 focus:outline-none focus:border-editor-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-editor-muted">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Project Inquiry / Software Engineer Role"
                  className="w-full px-4 py-2.5 rounded-xl text-xs font-mono bg-editor-bg border border-editor-border text-editor-fg placeholder-editor-muted/60 focus:outline-none focus:border-editor-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-editor-muted">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message details here..."
                  className="w-full px-4 py-2.5 rounded-xl text-xs font-mono bg-editor-bg border border-editor-border text-editor-fg placeholder-editor-muted/60 focus:outline-none focus:border-editor-accent transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-medium text-xs font-mono flex items-center justify-center gap-2 bg-editor-accent text-editor-bg hover:opacity-90 transition-all shadow-lg hover:shadow-editor-accent/20 active:scale-[0.98]"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Quick Details Sidebar */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-4">
            <h3 className="text-base font-bold font-heading text-editor-fg flex items-center gap-2">
              <Mail className="w-4 h-4 text-editor-accent" /> Direct Contact
            </h3>
            
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl border border-editor-border bg-editor-hover/30 space-y-1">
                <span className="text-[10px] text-editor-muted uppercase tracking-wider">Primary Email:</span>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-editor-fg font-semibold">{PERSONAL_INFO.email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg border border-editor-border hover:border-editor-accent text-editor-muted hover:text-editor-fg transition-colors"
                    title="Copy Email to Clipboard"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-full py-2.5 px-4 rounded-xl border border-editor-border bg-editor-hover/50 hover:bg-editor-hover text-editor-fg text-center flex items-center justify-center gap-2 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-editor-accent" /> Open Email Client
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-4">
            <h3 className="text-base font-bold font-heading text-editor-fg flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" /> Connect Online
            </h3>

            <div className="space-y-2 font-mono text-xs">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-editor-border bg-editor-hover/30 hover:border-editor-accent/40 text-editor-fg flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-2">
                  <GithubIcon className="w-4 h-4 text-editor-accent group-hover:scale-110 transition-transform" />
                  <span>GitHub Profile</span>
                </div>
                <span className="text-editor-muted">{PERSONAL_INFO.alias}</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-editor-border bg-editor-hover/30 hover:border-editor-accent/40 text-editor-fg flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-2">
                  <LinkedinIcon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn Network</span>
                </div>
                <span className="text-editor-muted">Connect</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
