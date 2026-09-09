import React from 'react';
import { CERTIFICATES } from '../../data/portfolioData';
import { Award, ShieldCheck, ExternalLink, Calendar, CheckCircle } from 'lucide-react';

export const CertificatesView: React.FC = () => {
  return (
    <div className="certificates-view-wrapper p-6 md:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header */}
      <div className="border-b border-editor-border pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
          <Award className="w-4 h-4" /> Verified Credentials & Honors
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
          Certificates & <span className="text-editor-accent">Badges</span>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="p-6 rounded-2xl border border-editor-border bg-editor-cardBg/60 backdrop-blur-md space-y-4 hover:border-editor-accent/40 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div 
                  className="p-2.5 rounded-xl border border-white/10 text-white flex items-center justify-center shadow-md"
                  style={{ backgroundColor: cert.badgeColor }}
                >
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono text-editor-muted flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Issued {cert.date}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-heading text-editor-fg">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-editor-accent mt-1">
                  {cert.issuer}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-editor-border/40 flex items-center justify-between text-xs font-mono">
              <span className="text-editor-muted flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Verified ID: {cert.credentialId || 'AUTHENTICATED'}
              </span>

              <button 
                onClick={() => window.open('https://github.com/FATHIMA-ROSHINI', '_blank')}
                className="hover:text-editor-accent transition-colors flex items-center gap-1 text-editor-muted"
              >
                <span>Verify</span> <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
