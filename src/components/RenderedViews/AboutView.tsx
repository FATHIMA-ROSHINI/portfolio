import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { User, Heart, Compass, Sparkles, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="about-view-wrapper p-6 md:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in text-editor-fg">
      {/* Header */}
      <div className="border-b border-editor-border pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-editor-accent uppercase tracking-wider mb-2">
          <User className="w-4 h-4" /> Personal Profile & Engineering Philosophy
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-editor-fg">
          About <span className="text-editor-accent">{PERSONAL_INFO.name}</span>
        </h2>
      </div>

      {/* Intro Card */}
      <div className="p-8 rounded-2xl border border-editor-border bg-editor-cardBg/70 backdrop-blur-md space-y-4">
        <h3 className="text-xl font-bold font-heading text-editor-fg flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" /> Professional Summary
        </h3>
        <p className="text-base leading-relaxed text-editor-muted">
          Final-year B.Tech Artificial Intelligence Engineering student at BMCE (KTU), Kerala with hands-on experience in full-stack development and machine learning. 
          Proficient in Flutter, REST APIs, Python, TensorFlow, PyTorch, and cloud deployment. 
          Currently building enterprise-grade applications as a Full Stack Developer Intern at Ozmo Innovations, Trivandrum.
        </p>
      </div>

      {/* Grid: Philosophy & Strengths */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-editor-border bg-editor-cardBg/50 backdrop-blur-sm space-y-3">
          <h4 className="font-semibold text-lg font-heading text-editor-fg flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-400" /> Core Philosophy
          </h4>
          <p className="text-sm text-editor-muted leading-relaxed italic">
            "Empowering human potential through intelligent automation, clean full-stack architecture, and intuitive user experiences."
          </p>
          <ul className="pt-3 space-y-2 text-xs font-mono text-editor-muted border-t border-editor-border">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Scalable Flutter & React applications</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sub-second AI inference & WebSockets</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Modular & maintainable codebases</li>
          </ul>
        </div>

        <div className="p-6 rounded-xl border border-editor-border bg-editor-cardBg/50 backdrop-blur-sm space-y-3">
          <h4 className="font-semibold text-lg font-heading text-editor-fg flex items-center gap-2">
            <Compass className="w-5 h-5 text-purple-400" /> What Drives Me
          </h4>
          <p className="text-sm text-editor-muted leading-relaxed">
            I enjoy building data-driven AI systems and user-centric software — combining computer vision, multi-modal LLM memory, and responsive UI interfaces.
          </p>
          <ul className="pt-3 space-y-2 text-xs font-mono text-editor-muted border-t border-editor-border">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Computer Vision & Neural Acoustics</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Intelligent Robotics & Sensor Fusion</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Hackathons & Community Leadership</li>
          </ul>
        </div>
      </div>

      {/* Real Milestone Roadmap */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-xl font-bold font-heading text-editor-fg flex items-center gap-2">
            <Award className="w-5 h-5 text-editor-accent" /> Engineering Career Milestone Roadmap
          </h3>
          <span className="text-xs font-mono text-editor-accent bg-editor-accent/10 border border-editor-accent/20 px-3 py-1 rounded-full w-fit">
            2023 — 2027 Timeline
          </span>
        </div>

        <div className="relative border-l-2 border-editor-accent/40 pl-6 ml-3 space-y-8">
          {/* Milestone 1: 2023 */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-editor-bg shadow-sm" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/20">
                2023 — Milestone 01
              </span>
              <span className="text-[11px] font-mono text-emerald-400">Completed</span>
            </div>
            <h4 className="text-base font-bold text-editor-fg flex items-center gap-2 mt-1">
              <GraduationCap className="w-4 h-4 text-emerald-400" /> B.Tech in Artificial Intelligence Started @ BMCE (KTU)
            </h4>
            <p className="text-xs text-editor-muted mt-1 leading-relaxed">
              Enrolled in Bachelor of Technology in AI at BMCE, Sasthamcotta (KTU). Built core foundation in Python, Dart, C programming, Linear Algebra, and Data Structures.
            </p>
          </div>

          {/* Milestone 2: June 2024 */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-editor-bg shadow-sm" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/20">
                June 2024 — Milestone 02
              </span>
              <span className="text-[11px] font-mono text-cyan-400">Completed</span>
            </div>
            <h4 className="text-base font-bold text-editor-fg flex items-center gap-2 mt-1">
              <Briefcase className="w-4 h-4 text-cyan-400" /> AI & Robotics Intern @ STEM Robotics Internationals
            </h4>
            <p className="text-xs text-editor-muted mt-1 leading-relaxed">
              Engineered Python scripts reducing calibration time by 40%. Built ML predictive maintenance models (88% accuracy) & OpenCV computer vision for autonomous navigation (95% obstacle detection).
            </p>
          </div>

          {/* Milestone 3: 2024-2025 */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-amber-400 border-4 border-editor-bg shadow-sm" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-amber-400 font-semibold px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                2024 — 2025 — Milestone 03
              </span>
              <span className="text-[11px] font-mono text-amber-400">Achieved</span>
            </div>
            <h4 className="text-base font-bold text-editor-fg flex items-center gap-2 mt-1">
              <Award className="w-4 h-4 text-amber-400" /> National Hackathons & Product Innovations
            </h4>
            <p className="text-xs text-editor-muted mt-1 leading-relaxed">
              Smart India Hackathon 2025 Finalist • NASA Space Apps Challenge Participant • Built AIRGUARDIAN AI drone (IEDC supported), RESP-AI acoustic classifier, and AIROB path-following bot car. Active leader in IEEE WIC & IEDC BMCE.
            </p>
          </div>

          {/* Milestone 4: May 2025 - Present */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-400 border-4 border-editor-bg shadow-sm animate-pulse" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/20">
                May 2025 — Present — Milestone 04
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase">Active Internship</span>
            </div>
            <h4 className="text-base font-bold text-editor-fg flex items-center gap-2 mt-1">
              <Briefcase className="w-4 h-4 text-emerald-400" /> Full Stack Developer Intern @ Ozmo Innovations, Trivandrum
            </h4>
            <p className="text-xs text-editor-muted mt-1 leading-relaxed">
              Building enterprise cross-platform applications using Flutter with modular architecture. Integrating REST APIs for authentication, attendance, payroll, and employee management modules in Agile sprints.
            </p>
          </div>

          {/* Milestone 5: 2027 Goal */}
          <div className="relative group">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-editor-accent border-4 border-editor-bg shadow-sm" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-editor-accent font-semibold px-2 py-0.5 rounded bg-editor-accent/10 border border-editor-accent/20">
                2027 (Expected) — Milestone 05
              </span>
              <span className="text-[11px] font-mono text-editor-accent font-semibold">Goal / Target</span>
            </div>
            <h4 className="text-base font-bold text-editor-fg flex items-center gap-2 mt-1">
              <Sparkles className="w-4 h-4 text-editor-accent" /> B.Tech AI Graduation & Full-Time AI / Full Stack Engineer Role
            </h4>
            <p className="text-xs text-editor-muted mt-1 leading-relaxed">
              Graduating with B.Tech distinction in Artificial Intelligence; stepping into full-time AI Engineering or Full Stack role to engineer scalable production AI platforms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
