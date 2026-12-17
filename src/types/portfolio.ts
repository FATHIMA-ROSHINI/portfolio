export type ThemeName = 'light' | 'dark';

export type ProjectCategory =
  | 'All'
  | 'Web & 3D'
  | 'Full Stack'
  | 'AI / ML'
  | 'Hardware & IoT';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  diagramUrl?: string;
  image: string;
  impactMetric: string;
  year: string;
  highlights: string[];
  techStack: string[];
  collabNote: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingAt: string;
  code: string;
  icon: 'globe' | 'layers' | 'smartphone' | 'brain' | 'cpu';
}

export interface WorkReview {
  id: string;
  projectId: string;
  projectTitle: string;
  reviewerName: string;
  reviewerRole: string;
  rating: number;
  focusArea: 'UI/UX & 3D' | 'Architecture' | 'AI Depth' | 'Business Impact' | 'Collaboration';
  comment: string;
  collabInterest: boolean;
  createdAt: string;
}

export interface CollabDraft {
  mode: 'freelance' | 'collab' | 'review';
  serviceIds: string[];
  timeline: string;
  budgetTier: string;
  referenceProject?: string;
  summaryText: string;
}

export interface SkillCategory {
  title: string;
  icon: 'Layout' | 'Server' | 'Database';
  skills: {
    name: string;
    level: number;
    experience: string;
    description: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship' | 'Education';
  description: string;
  achievements: string[];
  tech: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}
