export type ThemeName = 
  | 'vscode-dark' 
  | 'cyber-neon' 
  | 'one-dark' 
  | 'dracula' 
  | 'synthwave' 
  | 'obsidian-gold';

export type ViewMode = 'rendered' | 'code' | 'split';

export type ActiveSidebarTab = 
  | 'explorer' 
  | 'search' 
  | 'git' 
  | 'run' 
  | 'extensions' 
  | 'settings' 
  | 'contact';

export interface FileItem {
  id: string;
  name: string;
  extension: 'tsx' | 'ts' | 'json' | 'py' | 'md' | 'sh' | 'exe' | 'css';
  icon: string;
  path: string;
  category: 'core' | 'info' | 'projects' | 'interactive';
  description: string;
  rawCode: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: 'Full Stack' | 'Frontend / 3D' | 'AI / Machine Learning' | 'Web Apps';
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  image: string;
  stars: number;
  forks: number;
  highlights: string[];
  techStack: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    icon?: string;
    description: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Project' | 'Education';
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
  credentialUrl?: string;
  badgeColor: string;
}

export interface TerminalLog {
  id: string;
  type: 'input' | 'output' | 'error' | 'system' | 'success';
  content: string;
  timestamp: string;
}

export interface ThreeDConfig {
  enabled: boolean;
  shape: 'icosahedron' | 'torusKnot' | 'crystalGrid' | 'particleConstellation' | 'wireframeGlobe';
  speed: number;
  particleDensity: 'low' | 'medium' | 'high';
  colorMode: 'theme' | 'rainbow' | 'cyberGreen' | 'goldPulse';
  cameraAnimation: boolean;
  interactiveMouse: boolean;
}
