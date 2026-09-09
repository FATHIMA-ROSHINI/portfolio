import type { FileItem, Project, SkillCategory, ExperienceItem, CertificateItem } from '../types/portfolio';
import avatarFullImg from '../assets/avatar_full.jpg';
import avatarPortraitImg from '../assets/avatar_portrait.jpg';

export const PERSONAL_INFO = {
  name: 'Fathima Roshini Siyad',
  title: 'AI Engineer Student | Full Stack Developer',
  alias: '@FATHIMA-ROSHINI',
  bio: 'Final-year B.Tech AI Engineering student & Full Stack Developer Intern at Ozmo Innovations. Proficient in Flutter, React, REST APIs, Python, TensorFlow, and AI/ML model deployment.',
  location: 'Thiruvananthapuram, Kerala, India',
  email: 'roshni.m.k.s20@gmail.com',
  phone: '+91 85474 39733',
  github: 'https://github.com/FATHIMA-ROSHINI',
  linkedin: 'https://www.linkedin.com/in/fathima-roshini-siyad-8477292b3',
  portfolioRepo: 'https://github.com/FATHIMA-ROSHINI/portfolio',
  portfolioSite: 'https://fathimaroshini.github.io/portfolio',
  status: 'Full Stack Developer Intern @ Ozmo Innovations',
  avatarFull: avatarFullImg,
  avatarPortrait: avatarPortraitImg,
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence',
    institution: 'BMCE, Sasthamcotta (KTU), Kerala',
    period: 'Expected 2027'
  },
  stats: {
    yearsExp: '2+',
    projectsCompleted: '10+',
    technologiesMastered: '15+',
    githubCommits: '650+'
  }
};

export const INITIAL_FILES: FileItem[] = [
  {
    id: 'overview',
    name: 'Overview.tsx',
    extension: 'tsx',
    icon: 'Atom',
    path: 'src/components/Overview.tsx',
    category: 'core',
    description: 'Hero, introduction, real bio, and interactive dashboard',
    rawCode: `import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const OverviewComponent: React.FC = () => {
  return (
    <div className="overview-container">
      <header className="hero-banner">
        <span className="status-badge">{PERSONAL_INFO.status}</span>
        <h1 className="hero-name">{PERSONAL_INFO.name}</h1>
        <h2 className="hero-title">{PERSONAL_INFO.title}</h2>
        <p className="hero-bio">{PERSONAL_INFO.bio}</p>
      </header>

      <div className="contact-meta">
        <span>Email: {PERSONAL_INFO.email}</span>
        <span>Phone: {PERSONAL_INFO.phone}</span>
        <span>Location: {PERSONAL_INFO.location}</span>
      </div>
    </div>
  );
};`
  },
  {
    id: 'aboutme',
    name: 'AboutMe.ts',
    extension: 'ts',
    icon: 'User',
    path: 'src/info/AboutMe.ts',
    category: 'info',
    description: 'Detailed bio, education, hackathons & community leadership',
    rawCode: `export interface EngineerProfile {
  name: string;
  role: string;
  location: string;
  education: {
    degree: string;
    institution: string;
    period: string;
  };
  summary: string;
  activities: string[];
}

export const fathimaRoshini: EngineerProfile = {
  name: "Fathima Roshini Siyad",
  role: "AI Engineer Student & Full Stack Developer Intern",
  location: "Thiruvananthapuram, Kerala, India",
  education: {
    degree: "Bachelor of Technology in Artificial Intelligence",
    institution: "BMCE, Sasthamcotta (KTU), Kerala",
    period: "Expected 2027"
  },
  summary: "Final-year B.Tech AI Engineering student with hands-on experience in full-stack development and machine learning. Proficient in Flutter, REST APIs, Python, TensorFlow, and cloud deployment. Currently building enterprise-grade applications at Ozmo Innovations.",
  activities: [
    "Robotics Developer — Built AIRGUARDIAN AI drone (IEDC supported) & AIROB path-following bot car",
    "NASA Space Apps Challenge — Global hackathon participant",
    "AIROB (IEEE SB College of Engineering Karunagappally) — Built AI-powered path-following bot car",
    "Member, IEDC — Innovation & Entrepreneurship Development Centre, BMCE",
    "Member, IEEE Student Branch — WIC"
  ]
};`
  },
  {
    id: 'skills',
    name: 'Skills.json',
    extension: 'json',
    icon: 'Code2',
    path: 'src/config/Skills.json',
    category: 'info',
    description: 'Technical proficiencies: AI/ML, Frontend, Backend & Tools',
    rawCode: `{
  "languages": ["Python", "Dart", "JavaScript", "SQL", "C", "HTML", "CSS"],
  "frontend": ["Flutter", "Flutter Web", "React", "Responsive UI", "Material Design", "TailwindCSS"],
  "backend_apis": ["REST APIs", "FastAPI", "Node.js", "Authentication", "JSON", "API Integration"],
  "databases": ["MySQL", "SQLite", "Firebase", "ChromaDB"],
  "ai_ml": ["TensorFlow", "PyTorch", "OpenCV", "Scikit-learn", "Pandas", "NumPy", "Computer Vision", "NLP", "SHAP", "Ollama Qwen2.5-VL"],
  "tools": ["Git", "GitHub", "VS Code", "Postman", "Google Colab", "Jupyter Notebook", "Linux", "Arduino"]
}`
  },
  {
    id: 'projects',
    name: 'Projects.tsx',
    extension: 'tsx',
    icon: 'FolderGit2',
    path: 'src/showcase/Projects.tsx',
    category: 'projects',
    description: 'Explain Anything AI, RESP-AI, AIRGUARDIAN & Sentinel Fraud Engine',
    rawCode: `import React from 'react';

export const ProjectsShowcase: React.FC = () => {
  return (
    <div className="projects-grid">
      {/* 
        Featured Real Projects:
        1. Explain Anything AI — Multi-Modal AI Assistant
        2. RESP-AI — Real-Time Respiratory Health Monitor
        3. AIRGUARDIAN — AI-Powered Air Quality Drone
        4. Sentinel Fraud Engine — Real-Time Transaction Fraud Detector
      */}
    </div>
  );
};`
  },
  {
    id: 'experience',
    name: 'Experience.py',
    extension: 'py',
    icon: 'Briefcase',
    path: 'src/career/Experience.py',
    category: 'info',
    description: 'Full Stack Developer Intern @ Ozmo & AI/Robotics Intern @ STEM',
    rawCode: `class FathimaCareerHistory:
    def __init__(self):
        self.experiences = [
            {
                "role": "Full Stack Developer Intern",
                "company": "Ozmo Innovations, Trivandrum",
                "period": "May 2025 – Present",
                "highlights": [
                    "Built enterprise-grade cross-platform applications using Flutter with modular architecture",
                    "Integrated REST APIs for authentication, attendance, leave, payroll, and employee management",
                    "Collaborated in Agile sprints using Git for feature development and production deployment"
                ]
            },
            {
                "role": "AI & Robotics Intern",
                "company": "STEM Robotics Internationals, Trivandrum",
                "period": "June 2024",
                "highlights": [
                    "Developed Python automation scripts reducing robotic calibration time by 40%",
                    "Built ML models for predictive maintenance achieving 88% accuracy",
                    "Implemented OpenCV computer vision enabling autonomous navigation with 95% obstacle detection"
                ]
            }
        ]
`
  },
  {
    id: 'certificates',
    name: 'Certificates.md',
    extension: 'md',
    icon: 'Award',
    path: 'docs/Certificates.md',
    category: 'info',
    description: 'IBM Deep Learning, Google MLOps, Vertex AI, Prompt Engineering',
    rawCode: `# Fathima Roshini Siyad — Verified Certifications 🏆

* 📜 **IBM Deep Learning Specialization** — IBM
* 📜 **MLOps for Generative AI** — Google Cloud
* 📜 **ChatGPT Prompt Engineering for Developers** — DeepLearning.AI
* 📜 **Prompt Design in Vertex AI** — Google Cloud
* 📜 **Machine Learning with Python** — IBM SkillsBuild
`
  },
  {
    id: 'contact',
    name: 'Contact.sh',
    extension: 'sh',
    icon: 'Terminal',
    path: 'scripts/Contact.sh',
    category: 'interactive',
    description: 'Send direct message or email to Fathima',
    rawCode: `#!/bin/bash
NAME="Fathima Roshini Siyad"
EMAIL="roshni.m.k.s20@gmail.com"
PHONE="+91 85474 39733"
LOCATION="Thiruvananthapuram, Kerala, India"
GITHUB="https://github.com/FATHIMA-ROSHINI"
LINKEDIN="https://linkedin.com/in/fathima-roshini-siyad-8477292b3"
PORTFOLIO="https://fathimaroshini.github.io/portfolio"
`
  },
  {
    id: 'terminal',
    name: 'Terminal.exe',
    extension: 'exe',
    icon: 'SquareTerminal',
    path: 'bin/Terminal.exe',
    category: 'interactive',
    description: 'Interactive CLI shell simulator',
    rawCode: `// Type 'help' in terminal`
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'explain-anything-ai',
    title: 'Explain Anything AI — Multi-Modal AI Assistant',
    description: 'Multi-modal AI assistant integrating vision (Qwen2.5-VL), voice (Web Speech API), and text chat with ChromaDB persistent memory.',
    longDescription: 'An advanced multi-modal AI assistant powered by Ollama (Qwen2.5-VL), Python, Web Speech API, ChromaDB, and React. Enables image-based explanations across three adaptive modes (Beginner, Exam, Expert) tailored to user knowledge levels with persistent session history and real-time streaming output.',
    tags: ['Python', 'Ollama (Qwen2.5-VL)', 'React', 'ChromaDB', 'Web Speech API'],
    category: 'AI / Machine Learning',
    featured: true,
    demoUrl: 'https://github.com/FATHIMA-ROSHINI',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI',
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80',
    stars: 64,
    forks: 18,
    highlights: [
      'Multi-modal interaction fusing vision (Qwen2.5-VL), voice synthesis, and text chat',
      '3 adaptive explanation modes: Beginner, Exam, and Expert tailored to user depth',
      'ChromaDB vector database integration for persistent session memory and context recall',
      'Sub-second real-time streaming response for live image analysis'
    ],
    techStack: ['Python', 'Ollama', 'ChromaDB', 'React', 'Web Speech API', 'FastAPI']
  },
  {
    id: 'resp-ai',
    title: 'RESP-AI — Real-Time Respiratory Monitor',
    description: 'CNN acoustic classifier & cross-platform Flutter app streaming live respiratory health alerts via WebSocket server.',
    longDescription: 'A comprehensive medical mini-project featuring a Convolutional Neural Network trained on respiratory acoustic samples achieving 92% classification accuracy. Coupled with a cross-platform Flutter mobile/web app and FastAPI WebSocket server supporting 50+ concurrent streams with under 200ms latency.',
    tags: ['CNN', 'Flutter', 'FastAPI', 'Python', 'WebSocket'],
    category: 'AI / Machine Learning',
    featured: true,
    demoUrl: 'https://github.com/FATHIMA-ROSHINI',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    stars: 58,
    forks: 15,
    highlights: [
      'CNN classifier trained on sound acoustics achieving 92% accuracy across 4 classes',
      'Cross-platform Flutter application with sub-second health warning alerts',
      'FastAPI WebSocket server handling 50+ concurrent live audio streams with <200ms latency'
    ],
    techStack: ['Python', 'CNN (TensorFlow)', 'Flutter', 'FastAPI', 'WebSocket', 'Librosa']
  },
  {
    id: 'airguardian-drone',
    title: 'AIRGUARDIAN — AI-Powered Air Quality Drone',
    description: 'Autonomous drone with OpenCV computer vision pipeline, IoT gas sensor fusion (MQ-135/MQ-7), and Arduino integration.',
    longDescription: 'IEDC Supported hardware-software innovation combining computer vision and IoT sensor fusion. Integrates MQ-135 and MQ-7 gas sensors with Arduino for multi-gas data acquisition, coupled with an OpenCV obstacle detection pipeline enabling autonomous drone flight.',
    tags: ['Computer Vision', 'OpenCV', 'IoT', 'Arduino', 'Python', 'Sensor Fusion'],
    category: 'AI / Machine Learning',
    featured: true,
    demoUrl: 'https://github.com/FATHIMA-ROSHINI',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    stars: 72,
    forks: 22,
    highlights: [
      'OpenCV obstacle detection pipeline achieving 95% detection rate for autonomous navigation',
      'Multi-sensor fusion algorithm achieving under 5-second gas leak latency across 4 streams',
      'Real-time multi-gas data acquisition using Arduino with MQ-135 & MQ-7 sensors'
    ],
    techStack: ['Python', 'OpenCV', 'Arduino', 'IoT Sensors', 'NumPy', 'Serial Protocol']
  },
  {
    id: 'sentinel-fraud-engine',
    title: 'Sentinel Fraud Engine',
    description: 'Real-time financial transaction fraud detection pipeline with SHAP explainability & live React dashboard.',
    longDescription: 'An enterprise MLOps solution for real-time transaction fraud detection. Integrates SHAP (SHapley Additive exPlanations) for model interpretability, linked to a live React monitoring dashboard displaying fraud alerts and model performance metrics.',
    tags: ['Python', 'SHAP', 'MLOps', 'React', 'Scikit-Learn'],
    category: 'Full Stack',
    featured: false,
    demoUrl: 'https://github.com/FATHIMA-ROSHINI',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    stars: 45,
    forks: 11,
    highlights: [
      'SHAP-based model interpretability explaining exact feature contributions per transaction',
      'Real-time React dashboard displaying live fraud warnings and transaction metrics',
      'Low-latency MLOps pipeline for high-throughput stream inference'
    ],
    techStack: ['Python', 'SHAP', 'Scikit-Learn', 'React', 'FastAPI', 'TailwindCSS']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'AI, Machine Learning & Data Science',
    icon: 'Layout',
    skills: [
      { name: 'TensorFlow & PyTorch', level: 92, experience: '2+ Years', description: 'Deep learning CNNs, Neural acoustics, Computer vision models' },
      { name: 'OpenCV & Computer Vision', level: 90, experience: '2 Years', description: 'Real-time obstacle detection (95% accuracy), Image preprocessing' },
      { name: 'Ollama, NLP & LLMs', level: 88, experience: '2 Years', description: 'Qwen2.5-VL multi-modal vision, ChromaDB vector search, Web Speech API' },
      { name: 'SHAP & MLOps', level: 85, experience: '2 Years', description: 'Model interpretability, Feature explainability, Pipeline deployment' },
      { name: 'Scikit-Learn, Pandas, NumPy', level: 94, experience: '3 Years', description: 'Data preprocessing, Feature engineering, Predictive maintenance' }
    ]
  },
  {
    title: 'Frontend & Mobile Engineering',
    icon: 'Server',
    skills: [
      { name: 'Flutter & Flutter Web', level: 92, experience: '2+ Years', description: 'Cross-platform mobile/web apps, Material Design, Modular state management' },
      { name: 'React.js & TypeScript', level: 90, experience: '2+ Years', description: 'Hooks, Component systems, 3D WebGL integration, TailwindCSS' },
      { name: 'Responsive UI & CSS3', level: 95, experience: '3+ Years', description: 'Clean editorial layouts, Micro-interactions, Accessible styling' }
    ]
  },
  {
    title: 'Backend, Databases & Tools',
    icon: 'Database',
    skills: [
      { name: 'REST APIs & FastAPI / Node.js', level: 88, experience: '2+ Years', description: 'WebSocket streaming (<200ms latency), Auth, Employee management modules' },
      { name: 'MySQL, SQLite, Firebase, ChromaDB', level: 86, experience: '2+ Years', description: 'Relational schemas, Vector embeddings, Real-time cloud sync' },
      { name: 'Git, GitHub, Postman, Linux, Arduino', level: 94, experience: '3+ Years', description: 'Agile sprints, Hardware IoT sensor fusion, Linux CLI tools' }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'role-1',
    role: 'Full Stack Developer Intern',
    company: 'Ozmo Innovations, Trivandrum',
    location: 'Thiruvananthapuram, Kerala, India',
    period: 'May 2025 – Present',
    type: 'Full-time',
    description: 'Building enterprise-grade cross-platform applications using Flutter with modular architecture and optimized state management.',
    achievements: [
      'Designed responsive mobile and web UIs following Material Design principles & modern UI/UX patterns',
      'Integrated REST APIs for authentication, attendance, leave, payroll, and employee management modules',
      'Collaborated with backend developers using Git and Agile sprints for feature deployment'
    ],
    tech: ['Flutter', 'Flutter Web', 'REST APIs', 'Dart', 'Git', 'Agile', 'Material Design']
  },
  {
    id: 'role-2',
    role: 'AI & Robotics Intern',
    company: 'STEM Robotics Internationals, Trivandrum',
    location: 'Thiruvananthapuram, Kerala, India',
    period: 'June 2024',
    type: 'Contract',
    description: 'Engineered Python automation scripts and machine learning models for robotic control systems and sensor telemetry.',
    achievements: [
      'Developed Python automation scripts reducing robotic control calibration time by 40%',
      'Built ML models for predictive maintenance achieving 88% accuracy on sensor failure prediction',
      'Implemented OpenCV computer vision system enabling autonomous navigation with 95% obstacle detection rate'
    ],
    tech: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'IoT Sensors', 'Predictive ML']
  },
  {
    id: 'role-3',
    role: 'Bachelor of Technology in Artificial Intelligence',
    company: 'BMCE, Sasthamcotta (KTU), Kerala',
    location: 'Kerala, India',
    period: 'Expected 2027',
    type: 'Education',
    description: 'Specializing in Artificial Intelligence, Machine Learning, Neural Networks, Computer Vision, and Software Engineering.',
    achievements: [
      'Robotics Developer — Engineered AIRGUARDIAN AI drone (IEDC supported) & AIROB bot car',
      'NASA Space Apps Challenge — Global hackathon participant',
      'AIROB (IEEE SB College of Engineering Karunagappally) — Built AI path-following bot car',
      'Active Member in IEDC (Innovation & Entrepreneurship Centre) & IEEE Student Branch WIC'
    ],
    tech: ['AI/ML', 'Computer Vision', 'Deep Learning', 'Data Structures', 'Python', 'Dart']
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'IBM Deep Learning Specialization',
    issuer: 'IBM',
    date: '2025',
    credentialId: 'IBM-DL-9941',
    badgeColor: '#3b82f6'
  },
  {
    id: 'cert-2',
    title: 'MLOps for Generative AI',
    issuer: 'Google Cloud',
    date: '2025',
    credentialId: 'GCP-MLOPS-8820',
    badgeColor: '#4285f4'
  },
  {
    id: 'cert-3',
    title: 'ChatGPT Prompt Engineering for Developers',
    issuer: 'DeepLearning.AI',
    date: '2024',
    credentialId: 'DLAI-PROMPT-1102',
    badgeColor: '#10b981'
  },
  {
    id: 'cert-4',
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'VERTEX-AI-5519',
    badgeColor: '#ea4335'
  },
  {
    id: 'cert-5',
    title: 'Machine Learning with Python',
    issuer: 'IBM SkillsBuild',
    date: '2024',
    credentialId: 'IBM-ML-3301',
    badgeColor: '#8b5cf6'
  }
];
