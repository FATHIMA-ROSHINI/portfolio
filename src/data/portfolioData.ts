import type {
  Project,
  FreelanceService,
  SkillCategory,
  ExperienceItem,
  CertificateItem
} from '../types/portfolio';
import avatarFullImg from '../assets/avatar_full.jpg';
import avatarPortraitImg from '../assets/avatar_portrait.jpg';

export const PERSONAL_INFO = {
  name: 'Fathima Roshini Siyad',
  shortName: 'Fathima Roshini',
  monogram: 'MARK // FR',
  roleHeadline: 'Freelance Web Builder & AI Architect',
  alias: '@FATHIMA-ROSHINI',
  bio: 'Armored in code, 3D WebGL, and AI engineering. I partner with founders, creators, and teams to build sleek minimal websites, full-stack web & Flutter apps, and intelligent products.',
  location: 'Thiruvananthapuram, Kerala, India (Remote Worldwide)',
  email: 'rxzrosh@gmail.com',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '984e3ef2-fafb-4f01-a3ef-5621432df911',
  github: 'https://github.com/FATHIMA-ROSHINI',
  linkedin: 'https://www.linkedin.com/in/fathima-roshini-siyad-8477292b3',
  portfolioRepo: 'https://github.com/FATHIMA-ROSHINI/portfolio',
  portfolioSite: 'https://fathima-roshini.github.io/portfolio/',
  status: 'ARC CORE ONLINE • AVAILABLE FOR FREELANCE',
  currentRole: 'Full Stack Developer Intern @ Ozmo Innovations',
  avatarFull: avatarFullImg,
  avatarPortrait: avatarPortraitImg,
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence',
    institution: 'BMCE, Sasthamcotta (KTU), Kerala',
    period: 'Expected 2027'
  },
  stats: [
    { label: 'Years Engineering', value: '02+', detail: 'Web, Mobile & AI Systems' },
    { label: 'Shipped Builds', value: '12+', detail: 'Live Apps, 3D WebGL & AI' },
    { label: 'Core Technologies', value: '15+', detail: 'React, Three.js, Flutter, Python' },
    { label: 'Sprint Turnaround', value: '1–3 WKS', detail: 'Precision Freelance Delivery' }
  ]
};

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: 'landing-3d',
    code: 'MK-01',
    title: '3D Interactive Landing Pages',
    tagline: 'Minimal luxury websites engineered to convert',
    description:
      'Custom React + Three.js WebGL hero assemblies, tactile HUD micro-interactions, responsive layouts, and conversion-focused architecture.',
    deliverables: [
      'Custom 3D WebGL scene & scroll choreography',
      'Minimal responsive UI & SEO metadata',
      'Direct booking, email & project brief flow'
    ],
    timeline: '7–14 DAYS',
    startingAt: 'Custom Quote',
    icon: 'globe'
  },
  {
    id: 'fullstack-web',
    code: 'MK-02',
    title: 'Full-Stack Web Apps & MVPs',
    tagline: 'Production portals, dashboards, and SaaS systems',
    description:
      'End-to-end web platforms built with TypeScript, React/Next.js, FastAPI or Node.js REST/WebSocket backends, and clean authentication.',
    deliverables: [
      'TypeScript frontend with modular design system',
      'FastAPI / Node.js API & database schema',
      'Cloud deployment & CI/CD pipeline'
    ],
    timeline: '2–4 WKS',
    startingAt: 'Milestone Based',
    icon: 'layers'
  },
  {
    id: 'flutter-cross',
    code: 'MK-03',
    title: 'Cross-Platform Flutter Apps',
    tagline: 'One unified codebase for Android, iOS & Web',
    description:
      'Enterprise-grade Flutter applications backed by REST APIs—proven across attendance, payroll, employee management, and live health telemetry.',
    deliverables: [
      'Clean modular Flutter UI & state architecture',
      'REST API & WebSocket live-sync integration',
      'Production store & web build readiness'
    ],
    timeline: '2–5 WKS',
    startingAt: 'Milestone Based',
    icon: 'smartphone'
  },
  {
    id: 'ai-integration',
    code: 'MK-04',
    title: 'AI Copilots & Smart Workflows',
    tagline: 'Jarvis-grade intelligence inside your product',
    description:
      'Multi-modal vision/voice assistants, ChromaDB vector search, predictive ML pipelines, and explainable risk dashboards powered by Python.',
    deliverables: [
      'LLM / RAG / Vision pipeline integration',
      'Streaming FastAPI inference endpoints',
      'Interactive React or Flutter control HUD'
    ],
    timeline: '2–4 WKS',
    startingAt: 'Scoped Build',
    icon: 'cpu'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'kshitiz-uzma-wedding',
    title: 'Kshitiz & Uzma — Interactive Wedding Website',
    subtitle: 'Live Client Commission • Editorial Invitation & RSVP Experience',
    description:
      'Custom-crafted client wedding invitation website featuring celestial canvas particles, interactive heart Save-the-Date calendar, Google/Apple Calendar sync, ceremony timings, venue map, and RSVP.',
    longDescription:
      'A bespoke freelance client website built for Kshitiz & Uzma. Designed with editorial serif & script typography, a celestial stardust HTML5 canvas, an interactive Save-the-Date heart calendar with one-click Google/Apple/Outlook calendar integration, ceremony timings, Google Maps venue pin, lightbox photo moments, romantic audio, and guest RSVP.',
    tags: ['Client Work', 'HTML5 Canvas', 'Editorial UI', 'Live Demo', 'Vercel'],
    category: 'Web & 3D',
    featured: true,
    demoUrl: 'https://kshitiz-uzma-wedding.vercel.app',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'LIVE CLIENT SITE • VERCEL',
    year: '2026',
    highlights: [
      'Deployed live on Vercel for real wedding guests with mobile-first glass navigation',
      'Interactive Save-the-Date visual calendar with 1-click Google, Apple & Outlook calendar sync',
      'Ambient celestial canvas particles, photo lightbox gallery, audio player, Google Maps & RSVP'
    ],
    techStack: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'Responsive UI', 'Vercel'],
    collabNote:
      'Live proof of freelance client web building—ideal if you want a custom event, luxury brand, or editorial landing page.'
  },
  {
    id: 'lumiflora-3d',
    title: 'Lumiflora — Interactive 3D Sparkling Rose',
    subtitle: 'Custom GLSL Shaders & Interactive WebGL Sculpture',
    description:
      'An interactive 3D botanical WebGL experience built with Three.js and custom GLSL shaders featuring petal-spread physics, orbit interaction, and glittering particle dynamics.',
    longDescription:
      'Lumiflora demonstrates precision 3D web engineering directly in the browser. Built with Three.js and custom GLSL shaders, users can click, drag to orbit, scroll to zoom, and dynamically spread petals open while igniting custom glitter shaders.',
    tags: ['Three.js', 'GLSL Shaders', 'WebGL', 'Interactive 3D', 'JavaScript'],
    category: 'Web & 3D',
    featured: true,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/3Dlumifora',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'GLSL + 60 FPS WebGL',
    year: '2026',
    highlights: [
      'Custom GLSL shader material driving dynamic glitter highlights',
      'Interactive petal-spread physics via click, Spacebar, and arrow controls',
      'Smooth camera orbit and zoom controls optimized for responsive browsers'
    ],
    techStack: ['Three.js', 'GLSL', 'JavaScript', 'HTML5 Canvas', 'CSS3'],
    collabNote:
      'Ideal benchmark if you want bespoke 3D product showcases, hero assemblies, or interactive brand experiences.'
  },
  {
    id: 'resp-ai',
    title: 'RESP-AI — Real-Time Respiratory Monitor',
    subtitle: 'Live Deployed Health Web App + CNN Acoustic AI',
    description:
      'CNN acoustic classifier paired with a cross-platform Flutter app and FastAPI WebSocket backend streaming real-time respiratory health alerts.',
    longDescription:
      'A full-stack healthcare innovation combining a Convolutional Neural Network trained on respiratory acoustics (92% classification accuracy) with a live Flutter web/mobile interface and FastAPI WebSocket streaming under 200ms latency.',
    tags: ['Flutter', 'FastAPI', 'CNN', 'WebSocket', 'Live Demo'],
    category: 'Full Stack',
    featured: true,
    demoUrl: 'https://respi-ai-sooty.vercel.app',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/RESPI-AI',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'LIVE ON VERCEL • <200MS',
    year: '2025',
    highlights: [
      'Live deployed web application accessible on Vercel for instant testing',
      'CNN classifier trained on acoustic samples achieving 92% accuracy across 4 classes',
      'FastAPI WebSocket server designed for 50+ concurrent live audio streams'
    ],
    techStack: ['Flutter', 'Dart', 'Python', 'TensorFlow', 'FastAPI', 'WebSocket'],
    collabNote:
      'Great reference if you need a cross-platform Flutter app or live streaming telemetry dashboard.'
  },
  {
    id: 'nova-workengine',
    title: 'NOVA :: AI WorkEngine v4',
    subtitle: 'Multi-Agent SDLC Orchestrator with 3D Agent Brain',
    description:
      'Enterprise agentic mesh platform orchestrating Architect, Coder, Reviewer, Security, and Quality agents with a Next.js + Three.js HUD and FastAPI backend.',
    longDescription:
      'NOVA orchestrates 10+ concurrent autonomous agents across the software development lifecycle using LangGraph and FastAPI, paired with a high-contrast Next.js dashboard, Zustand atomic state, React-Virtuoso log streaming, and a Three.js point-cloud Agent Brain.',
    tags: ['Next.js', 'Three.js', 'FastAPI', 'LangGraph', 'Zustand'],
    category: 'Full Stack',
    featured: true,
    githubUrl:
      'https://github.com/FATHIMA-ROSHINI/AI-WorkEngine-Enterprise-Productivity-AI-Platform',
    image:
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80',
    impactMetric: '10+ CONCURRENT AGENTS',
    year: '2026',
    highlights: [
      'GPU-accelerated Three.js Agent Brain point cloud inside a Next.js HUD',
      'Virtualized log telemetry handling 10,000+ streaming lines via React-Virtuoso',
      'Decentralized LangGraph state machine with Deep Structural Security Scans'
    ],
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'FastAPI', 'LangGraph', 'Zustand'],
    collabNote:
      'Built for teams looking to collaborate on AI SaaS dashboards, dev tools, or agentic platforms.'
  },
  {
    id: 'explain-anything-ai',
    title: 'Explain Anything AI — Multi-Modal Tutor',
    subtitle: 'Vision (Qwen2.5-VL), Voice & Vector Memory Assistant',
    description:
      'Multi-modal AI assistant fusing vision (Ollama Qwen2.5-VL), Web Speech voice interaction, and ChromaDB persistent memory across Beginner, Exam, and Expert modes.',
    longDescription:
      'An adaptive learning and explanation web application powered by React, Python, Ollama (Qwen2.5-VL), ChromaDB, and the Web Speech API. Users upload images or ask questions by voice and receive depth-tailored streaming explanations.',
    tags: ['React', 'Ollama Qwen2.5-VL', 'ChromaDB', 'Web Speech API', 'Python'],
    category: 'AI / ML',
    featured: true,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/Explain-Anything-AI',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    impactMetric: '3 ADAPTIVE MODES',
    year: '2025',
    highlights: [
      'Fuses vision understanding (Qwen2.5-VL), voice synthesis, and text chat',
      'ChromaDB vector database for persistent session memory and context recall',
      'Adaptive Beginner, Exam, and Expert response modes with streaming UI'
    ],
    techStack: ['React', 'TypeScript', 'Python', 'Ollama', 'ChromaDB', 'FastAPI'],
    collabNote:
      'Relevant if you want an AI assistant, customer copilot, or document/image analyzer on your site.'
  },
  {
    id: 'sentinel-fraud-engine',
    title: 'Sentinel Fraud Engine',
    subtitle: 'Explainable Real-Time Transaction Risk Dashboard',
    description:
      'Real-time financial transaction fraud detection pipeline pairing Scikit-Learn + SHAP explainability with a live monitoring React interface.',
    longDescription:
      'An MLOps-focused fraud detection platform that scores transactions in real time and surfaces exact SHAP feature attributions on a live React dashboard so analysts immediately understand why a transaction was flagged.',
    tags: ['React', 'Python', 'SHAP', 'MLOps', 'Scikit-Learn'],
    category: 'AI / ML',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/Sentinel-Fraud-Engine',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'SHAP EXPLAINABILITY',
    year: '2025',
    highlights: [
      'Per-transaction SHAP explainability showing exact risk feature contributions',
      'Live React risk-monitoring interface with alert triage and model metrics',
      'Low-latency Python inference pipeline ready for webhook integration'
    ],
    techStack: ['Python', 'SHAP', 'Scikit-Learn', 'React', 'FastAPI', 'TailwindCSS'],
    collabNote:
      'Strong fit for fintech dashboards, analytics portals, or explainable ML products.'
  },
  {
    id: 'airguardian-drone',
    title: 'AIRGUARDIAN — AI Air Quality Drone',
    subtitle: 'IEDC-Supported Computer Vision & IoT Hardware Build',
    description:
      'Autonomous environmental-monitoring drone integrating OpenCV obstacle detection (95% detection rate) and Arduino MQ-135 / MQ-7 gas sensor fusion.',
    longDescription:
      'Supported by IEDC BMCE, AIRGUARDIAN bridges embedded hardware and computer vision. Multi-gas telemetry from MQ-135 and MQ-7 sensors streams over Arduino serial protocols under 5-second latency while OpenCV guides autonomous navigation.',
    tags: ['OpenCV', 'Arduino', 'IoT', 'Python', 'Computer Vision'],
    category: 'Hardware & IoT',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
    impactMetric: '95% OBSTACLE LOCK',
    year: '2024',
    highlights: [
      'OpenCV obstacle detection pipeline achieving 95% detection accuracy',
      'Multi-sensor fusion across 4 streams with <5s gas leak alert latency',
      'Hardware-software integration built with IEDC innovation support'
    ],
    techStack: ['Python', 'OpenCV', 'Arduino', 'IoT Sensors', 'NumPy'],
    collabNote:
      'Open to robotics, IoT telemetry dashboards, and edge-AI hardware collaborations.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Web Building, 3D & Frontend',
    icon: 'Layout',
    skills: [
      {
        name: 'React, TypeScript & TailwindCSS',
        level: 92,
        experience: '2+ Years',
        description: 'High-converting landing pages, SaaS dashboards, and modular design systems'
      },
      {
        name: 'Three.js, WebGL & GLSL Shaders',
        level: 86,
        experience: '1.5+ Years',
        description: 'Interactive 3D hero assemblies, custom shaders, particle fields & parallax'
      },
      {
        name: 'Flutter & Flutter Web',
        level: 92,
        experience: '2+ Years',
        description: 'Enterprise cross-platform mobile & web apps shipped in Agile sprints'
      }
    ]
  },
  {
    title: 'Backend, APIs & Deployment',
    icon: 'Server',
    skills: [
      {
        name: 'FastAPI, Node.js & REST APIs',
        level: 89,
        experience: '2+ Years',
        description: 'Auth flows, attendance/payroll modules, WebSocket real-time streaming'
      },
      {
        name: 'MySQL, SQLite, Firebase & ChromaDB',
        level: 86,
        experience: '2+ Years',
        description: 'Relational data modeling, cloud sync, and vector embedding search'
      },
      {
        name: 'Git, GitHub Actions, Vercel & Linux',
        level: 93,
        experience: '3+ Years',
        description: 'CI/CD pipelines, GitHub Pages, Vercel deployments, and Agile collaboration'
      }
    ]
  },
  {
    title: 'AI, Machine Learning & Vision',
    icon: 'Database',
    skills: [
      {
        name: 'TensorFlow, PyTorch & Scikit-Learn',
        level: 91,
        experience: '2+ Years',
        description: 'Acoustic CNNs (92% acc), predictive maintenance (88% acc), SHAP explainability'
      },
      {
        name: 'LLMs, LangGraph & Multi-Modal AI',
        level: 88,
        experience: '2 Years',
        description: 'Ollama (Qwen2.5-VL), multi-agent orchestration, RAG & Web Speech API'
      },
      {
        name: 'OpenCV & Robotics Telemetry',
        level: 90,
        experience: '2 Years',
        description: 'Real-time obstacle detection (95% rate) and Arduino IoT sensor fusion'
      }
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
    type: 'Internship',
    description:
      'Building enterprise-grade cross-platform applications using Flutter with modular architecture and REST API integrations.',
    achievements: [
      'Designed responsive mobile and web UIs following Material Design & modern UX patterns',
      'Integrated REST APIs for authentication, attendance, leave, payroll, and employee management',
      'Collaborated in Agile sprints using Git for production feature delivery'
    ],
    tech: ['Flutter', 'Flutter Web', 'REST APIs', 'Dart', 'Git', 'Agile']
  },
  {
    id: 'role-2',
    role: 'AI & Robotics Intern',
    company: 'STEM Robotics Internationals, Trivandrum',
    location: 'Thiruvananthapuram, Kerala, India',
    period: 'June 2024',
    type: 'Internship',
    description:
      'Engineered Python automation scripts, predictive ML models, and OpenCV vision pipelines for robotics systems.',
    achievements: [
      'Developed Python automation reducing robotic calibration time by 40%',
      'Built predictive maintenance ML models achieving 88% accuracy on sensor failures',
      'Implemented OpenCV computer vision enabling 95% obstacle detection rate'
    ],
    tech: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'IoT Sensors']
  },
  {
    id: 'role-3',
    role: 'B.Tech in Artificial Intelligence',
    company: 'BMCE, Sasthamcotta (KTU), Kerala',
    location: 'Kerala, India',
    period: '2023 – Expected 2027',
    type: 'Education',
    description:
      'Specializing in Artificial Intelligence, Machine Learning, Computer Vision, and Full-Stack Software Engineering.',
    achievements: [
      'Robotics Developer — Built AIRGUARDIAN AI drone (IEDC supported) & AIROB bot car',
      'NASA Space Apps Challenge — Global hackathon participant',
      'Active Member — IEDC BMCE & IEEE Women in Computing (WIC)'
    ],
    tech: ['AI/ML', 'Computer Vision', 'Deep Learning', 'Python', 'React', 'Dart']
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'IBM Deep Learning Specialization',
    issuer: 'IBM',
    date: '2025',
    credentialId: 'IBM-DL-9941'
  },
  {
    id: 'cert-2',
    title: 'MLOps for Generative AI',
    issuer: 'Google Cloud',
    date: '2025',
    credentialId: 'GCP-MLOPS-8820'
  },
  {
    id: 'cert-3',
    title: 'ChatGPT Prompt Engineering for Developers',
    issuer: 'DeepLearning.AI',
    date: '2024',
    credentialId: 'DLAI-PROMPT-1102'
  },
  {
    id: 'cert-4',
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'VERTEX-AI-5519'
  },
  {
    id: 'cert-5',
    title: 'Machine Learning with Python',
    issuer: 'IBM SkillsBuild',
    date: '2024',
    credentialId: 'IBM-ML-3301'
  }
];
