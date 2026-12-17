import type {
  Project,
  FreelanceService,
  SkillCategory,
  ExperienceItem,
  CertificateItem
} from '../types/portfolio';
import avatarFullImg from '../assets/avatar_full.jpg';
import avatarPortraitImg from '../assets/avatar_portrait.jpg';

export const RAIL_STOPS = [
  { id: 'intro', tag: 'Hi', label: 'Intro' },
  { id: 'services', tag: '01', label: 'Services' },
  { id: 'work', tag: '02', label: 'Work' },
  { id: 'archive', tag: '03', label: 'Archive' },
  { id: 'reviews', tag: '04', label: 'Reviews' },
  { id: 'background', tag: '05', label: 'Background' },
  { id: 'contact', tag: '06', label: 'Contact' }
] as const;

export const PERSONAL_INFO = {
  name: 'Fathima Roshini Siyad',
  shortName: 'Fathima Roshini',
  monogram: 'FR // DEV',
  roleHeadline: 'Freelance Web, App, AI/ML & Robotics Developer',
  alias: '@FATHIMA-ROSHINI',
  bio: 'Full-Stack Developer, AI/ML Engineer, and Robotics Hardware Builder. I partner with founders, creators, and teams to build fast websites, cross-platform Flutter apps, practical AI tools, and sensor-driven hardware prototypes.',
  location: 'Thiruvananthapuram, Kerala, India (Remote Worldwide)',
  email: 'rxzrosh@gmail.com',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '984e3ef2-fafb-4f01-a3ef-5621432df911',
  github: 'https://github.com/FATHIMA-ROSHINI',
  linkedin: 'https://www.linkedin.com/in/fathima-roshini-siyad-8477292b3',
  portfolioRepo: 'https://github.com/FATHIMA-ROSHINI/portfolio',
  portfolioSite: 'https://fathima-roshini.github.io/portfolio/',
  status: 'AVAILABLE FOR FREELANCE PROJECTS',
  currentRole: 'Freelance Web, App, AI/ML & Robotics Developer',
  avatarFull: avatarFullImg,
  avatarPortrait: avatarPortraitImg,
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence',
    institution: 'BMCE, Sasthamcotta (KTU), Kerala',
    period: 'Expected 2027'
  },
  stats: [
    { label: 'Years Building', value: '02+', detail: 'Web, Mobile, AI & Robotics' },
    { label: 'Projects Shipped', value: '12+', detail: 'Client Sites, Apps, AI & IoT' },
    { label: 'Core Technologies', value: '15+', detail: 'React, Three.js, Flutter, Python' },
    { label: 'Sprint Delivery', value: '1–3 WKS', detail: 'Focused Freelance Turnaround' }
  ]
};

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: 'landing-3d',
    code: '01',
    title: 'Websites & 3D Experiences',
    tagline: 'Fast, responsive sites & interactive WebGL',
    description:
      'Custom React, Next.js, and Three.js websites, event pages, and SaaS landing pages built for clarity, responsiveness, and conversion.',
    deliverables: [
      'Responsive UI & custom Three.js / Canvas scenes',
      'Clean SEO & Open Graph metadata',
      'Contact forms, booking & deployment on Vercel/Pages'
    ],
    timeline: '7–14 DAYS',
    startingAt: 'Custom Quote',
    icon: 'globe'
  },
  {
    id: 'flutter-cross',
    code: '02',
    title: 'Flutter & Full-Stack Apps',
    tagline: 'Android, iOS, Web & FastAPI / Node backends',
    description:
      'Cross-platform Flutter applications and full-stack TypeScript web platforms backed by REST APIs, WebSockets, and SQL/Supabase storage.',
    deliverables: [
      'Modular Flutter or React/Next.js frontend',
      'FastAPI / Node.js API & database integration',
      'Real-time WebSocket sync & cloud deployment'
    ],
    timeline: '2–5 WKS',
    startingAt: 'Milestone Based',
    icon: 'smartphone'
  },
  {
    id: 'ai-integration',
    code: '03',
    title: 'AI, ML & Agent Systems',
    tagline: 'Practical vision, audio, RAG & ML workflows',
    description:
      'Multi-modal vision/voice copilots, ChromaDB RAG search, PyTorch computer vision models, and explainable ML pipelines in Python.',
    deliverables: [
      'PyTorch / TensorFlow / Scikit-Learn model pipeline',
      'LLM, LangGraph & RAG inference endpoints',
      'Web or mobile UI connected to live AI APIs'
    ],
    timeline: '2–4 WKS',
    startingAt: 'Scoped Build',
    icon: 'brain'
  },
  {
    id: 'robotics-hardware',
    code: '04',
    title: 'Robotics & Embedded Hardware',
    tagline: 'ESP32, Arduino, OpenCV & BLE prototypes',
    description:
      'End-to-end hardware-software prototypes combining ESP32/Arduino firmware, ultrasonic and gas sensors, haptic actuators, and OpenCV vision.',
    deliverables: [
      'ESP32 / Arduino firmware & sensor integration',
      'BLE mobile control & real-time telemetry',
      'OpenCV obstacle detection & IoT alerts'
    ],
    timeline: '2–4 WKS',
    startingAt: 'Prototype Scope',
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
      'Deployed live on Vercel for wedding guests with mobile-first navigation',
      'Interactive Save-the-Date visual calendar with 1-click Google, Apple & Outlook sync',
      'Ambient canvas particles, photo lightbox gallery, audio player, Google Maps & RSVP'
    ],
    techStack: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'Responsive UI', 'Vercel'],
    collabNote:
      'Live client commission—good reference for custom event, brand, or editorial websites.'
  },
  {
    id: 'sense-chathuranga',
    title: 'SENSE — Assistive AI & Wearable Hardware',
    subtitle: 'ESP32 Robotics Prototype + BLE Haptic Feedback & Flutter App',
    description:
      'AI-assisted wearable prototype supporting visually impaired navigation by pairing smartphone object recognition over BLE with an ESP32 DevKit, HC-SR04 ultrasonic sensor, and haptic vibration feedback.',
    longDescription:
      'SENSE (Chathuranga AI Hardware) integrates mobile computer vision and voice guidance with embedded hardware. The Flutter mobile client sends BLE commands to an ESP32 DevKit that polls an HC-SR04 ultrasonic distance sensor and drives a vibration motor via GPIO for tactile obstacle alerts.',
    tags: ['ESP32', 'HC-SR04', 'BLE', 'Flutter', 'Robotics'],
    category: 'Hardware & IoT',
    featured: true,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/chathuranga-AI-Hardware-',
    diagramUrl:
      'https://raw.githubusercontent.com/FATHIMA-ROSHINI/chathuranga-AI-Hardware-/main/circuit-diagram.svg',
    image:
      'https://raw.githubusercontent.com/FATHIMA-ROSHINI/chathuranga-AI-Hardware-/main/IMG-20261007-WA0044.jpg',
    impactMetric: 'ESP32 + BLE + FLUTTER',
    year: '2026',
    highlights: [
      'Complete firmware, circuit diagram, hardware docs, backend, and Flutter mobile app',
      'Real-time BLE bridge between smartphone AI/voice guidance and ESP32 DevKit',
      'HC-SR04 distance sensing paired with GPIO motor driver tactile alerts'
    ],
    techStack: ['ESP32', 'C/C++ Firmware', 'BLE', 'HC-SR04', 'Flutter', 'Dart'],
    collabNote:
      'Reference build for embedded hardware prototypes, BLE wearables, and assistive robotics.'
  },
  {
    id: 'resp-ai',
    title: 'RESP-AI — Real-Time Respiratory Monitor',
    subtitle: 'Live Deployed Health Web App + CNN Acoustic AI',
    description:
      'CNN acoustic classifier paired with a cross-platform Flutter app and FastAPI WebSocket backend streaming real-time respiratory health risk alerts.',
    longDescription:
      'A full-stack healthcare prototype combining a two-stage CNN + MLP neural network trained on respiratory acoustics (92% classification accuracy) with a live Flutter web/mobile interface, SQLite patient history, PDF report generation, and FastAPI WebSocket streaming under 200ms latency.',
    tags: ['Flutter', 'FastAPI', 'PyTorch', 'WebSocket', 'Live Demo'],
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
      'Two-stage acoustic CNN + MLP achieving 92% accuracy across 4 respiratory classes',
      'FastAPI WebSocket server with SQLite persistence and PDF report generation'
    ],
    techStack: ['Flutter', 'Dart', 'Python', 'PyTorch', 'FastAPI', 'WebSocket'],
    collabNote:
      'Great reference for cross-platform Flutter apps or real-time streaming dashboards.'
  },
  {
    id: 'lumiflora-3d',
    title: 'Lumiflora — Interactive 3D Sparkling Rose',
    subtitle: 'Custom GLSL Shaders & Interactive WebGL Sculpture',
    description:
      'An interactive 3D botanical WebGL experience built with Three.js and custom GLSL shaders featuring petal-spread physics, orbit interaction, and glittering particle dynamics.',
    longDescription:
      'Lumiflora demonstrates real-time 3D web graphics directly in the browser. Built with Three.js and custom GLSL shaders, users can click, drag to orbit, scroll to zoom, and dynamically spread petals open while triggering custom glitter shader highlights.',
    tags: ['Three.js', 'GLSL Shaders', 'WebGL', 'Interactive 3D', 'JavaScript'],
    category: 'Web & 3D',
    featured: true,
    demoUrl: 'https://fathima-roshini.github.io/3Dlumifora/',
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/3Dlumifora',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'GLSL + 60 FPS WEBGL',
    year: '2026',
    highlights: [
      'Custom GLSL shader material driving dynamic glitter highlights',
      'Interactive petal-spread physics via click, Spacebar, and arrow controls',
      'Smooth camera orbit and zoom controls optimized for modern browsers'
    ],
    techStack: ['Three.js', 'GLSL', 'JavaScript', 'HTML5 Canvas', 'CSS3'],
    collabNote:
      'Ideal benchmark for bespoke 3D product showcases or interactive hero experiences.'
  },
  {
    id: 'nova-workengine',
    title: 'NOVA :: AI WorkEngine v4',
    subtitle: 'Multi-Agent SDLC Orchestrator with 3D Agent Brain',
    description:
      'Enterprise agentic platform orchestrating Architect, Coder, Reviewer, Security, and Quality agents with a Next.js + Three.js dashboard and FastAPI backend.',
    longDescription:
      'NOVA orchestrates 10+ concurrent autonomous agents across the software development lifecycle using LangGraph and FastAPI, paired with a Next.js dashboard, Zustand atomic state, React-Virtuoso log streaming, and a Three.js point-cloud Agent Brain.',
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
      'GPU-accelerated Three.js Agent Brain point cloud inside a Next.js interface',
      'Virtualized log streaming handling 10,000+ lines via React-Virtuoso',
      'LangGraph state machine with automated structural security scanning'
    ],
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'FastAPI', 'LangGraph', 'Zustand'],
    collabNote:
      'Built for teams looking to collaborate on AI SaaS dashboards, dev tools, or agent platforms.'
  },
  {
    id: 'sfscdnet-prj',
    title: 'SFSCDNet — Satellite Change Detection',
    subtitle: 'Siamese Dual-Encoder & Triple-Decoder PyTorch Network',
    description:
      'Spatial Flow-based Semantic Change Detection Network for localizing and classifying land-cover changes across bi-temporal satellite imagery.',
    longDescription:
      'SFSCDNet implements a Siamese dual-encoder and triple-decoder architecture (two semantic segmentation decoders and one binary change decoder) enhanced with spatial/channel attention and differentiable binarization for high-precision remote sensing.',
    tags: ['PyTorch', 'Computer Vision', 'Deep Learning', 'Python', 'Remote Sensing'],
    category: 'AI / ML',
    featured: true,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/SFSCDNet-PRJ',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'PYTORCH DUAL-ENCODER',
    year: '2026',
    highlights: [
      'Siamese dual-encoder extracting multi-scale features from bi-temporal imagery',
      'Triple-decoder multi-task learning jointly optimizing semantic & binary change maps',
      'Modular PyTorch training, evaluation, and inference scripts with YAML configs'
    ],
    techStack: ['Python', 'PyTorch', 'torchvision', 'Computer Vision', 'CUDA'],
    collabNote:
      'Relevant for geospatial analytics, computer vision research, or custom PyTorch pipelines.'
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
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/Explain-Anything-AI',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'VISION + VOICE + RAG',
    year: '2025',
    highlights: [
      'Fuses vision understanding (Qwen2.5-VL), voice synthesis, and text chat',
      'ChromaDB vector database for persistent session memory and context recall',
      'Adaptive Beginner, Exam, and Expert response modes with streaming UI'
    ],
    techStack: ['React', 'TypeScript', 'Python', 'Ollama', 'ChromaDB', 'FastAPI'],
    collabNote:
      'Relevant if you want an AI assistant, customer copilot, or document/image analyzer.'
  },
  {
    id: 'sentinel-fraud-engine',
    title: 'Sentinel Fraud Engine',
    subtitle: 'Real-Time Transaction Anomaly & SHAP Dashboard',
    description:
      'Real-time financial transaction fraud detection pipeline pairing Scikit-Learn Isolation Forest and WebSocket streaming with a live monitoring React interface.',
    longDescription:
      'An MLOps-focused fraud detection platform that scores transactions in real time over WebSockets (<10ms UI updates), persists history with SQLAlchemy, and includes an adversarial simulation lab for velocity attacks and data drift.',
    tags: ['React', 'Python', 'Scikit-Learn', 'FastAPI', 'Docker'],
    category: 'AI / ML',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/Sentinel-Fraud-Engine',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'ISOLATION FOREST + WS',
    year: '2025',
    highlights: [
      'Unsupervised Isolation Forest scoring transaction velocity, merchant & temporal risk',
      'Bi-directional WebSockets streaming live alerts to a React + Tailwind dashboard',
      'Containerized with Docker & Docker Compose for reproducible deployment'
    ],
    techStack: ['Python', 'Scikit-Learn', 'React', 'FastAPI', 'WebSockets', 'Docker'],
    collabNote:
      'Strong fit for fintech dashboards, analytics portals, or real-time ML monitoring.'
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
      'Open to robotics, IoT sensor dashboards, and edge-AI hardware collaborations.'
  },
  {
    id: 'voice-assistant',
    title: 'AI Voice Assistant & Gmail Automation',
    subtitle: 'Python Natural Language Command & OAuth Workflow',
    description:
      'Python-based voice assistant supporting spoken natural-language commands, desktop task automation, and secure Gmail OAuth integration.',
    longDescription:
      'Built in Python to automate everyday desktop workflows via speech recognition and natural-language parsing, including authenticated email actions powered by Google Gmail OAuth.',
    tags: ['Python', 'Speech Recognition', 'OAuth', 'Automation'],
    category: 'AI / ML',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/VOICE_ASSISTANT',
    image:
      'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'PYTHON VOICE + OAUTH',
    year: '2025',
    highlights: [
      'Hands-free desktop command execution from spoken queries',
      'Integrated Gmail OAuth workflow for authenticated email actions',
      'Modular Python architecture with dedicated security documentation'
    ],
    techStack: ['Python', 'SpeechRecognition', 'Gmail OAuth', 'NLP'],
    collabNote:
      'Useful base for custom voice automation tools and personal productivity bots.'
  },
  {
    id: 'voice-gender-recognition',
    title: 'Voice Gender Recognition ML',
    subtitle: 'Acoustic Feature Extraction & Speaker Classifier',
    description:
      'Machine learning pipeline extracting acoustic speech features from live or recorded audio to classify speaker gender with Scikit-Learn.',
    longDescription:
      'End-to-end audio ML project covering MFCC/spectral feature extraction (`feature_extraction.py`), supervised model training (`train_model.py`), and real-time microphone recording inference (`record_predict.py`).',
    tags: ['Python', 'Audio ML', 'Scikit-Learn', 'Feature Extraction'],
    category: 'AI / ML',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/VOICE_GENDER_RECOGNITION-',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'LIVE AUDIO INFERENCE',
    year: '2025',
    highlights: [
      'Custom acoustic feature extraction and preprocessing pipeline',
      'Trained Scikit-Learn classifier saved for repeatable inference',
      'Live microphone record-and-predict CLI script'
    ],
    techStack: ['Python', 'Scikit-Learn', 'Audio Signal Processing', 'NumPy'],
    collabNote:
      'Shows end-to-end audio feature engineering and lightweight ML deployment.'
  },
  {
    id: 'ai-capstone-sat',
    title: 'Satellite Land-Cover Deep Learning',
    subtitle: 'IBM AI Capstone • PyTorch & Keras Image Classifier',
    description:
      'Deep learning satellite imagery classification workflow comparing PyTorch and Keras convolutional neural networks with saved model weights.',
    longDescription:
      'Implemented for the IBM AI Capstone project using satellite land-cover datasets (`images_dataSAT`), covering data loading, augmentation, CNN training, evaluation notebooks, and PyTorch model checkpoint inference.',
    tags: ['PyTorch', 'Keras', 'CNN', 'Computer Vision'],
    category: 'AI / ML',
    featured: false,
    githubUrl: 'https://github.com/FATHIMA-ROSHINI/-AI-Capstone-project-',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80',
    impactMetric: 'PYTORCH + KERAS CNN',
    year: '2026',
    highlights: [
      'Evaluated PyTorch and Keras deep learning architectures on satellite imagery',
      'Exported trained PyTorch `state_dict` weights for reproducible inference',
      'Documented iterative experiments across 9 Jupyter notebooks'
    ],
    techStack: ['Python', 'PyTorch', 'Keras', 'Jupyter', 'Computer Vision'],
    collabNote:
      'Demonstrates applied image classification across PyTorch and TensorFlow/Keras.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Web, 3D & Cross-Platform Apps',
    icon: 'Layout',
    skills: [
      {
        name: 'React, Next.js & TypeScript',
        level: 92,
        experience: '2+ Years',
        description: 'Responsive websites, client landing pages, SaaS dashboards, and modular UIs'
      },
      {
        name: 'Three.js, WebGL & GLSL Shaders',
        level: 86,
        experience: '1.5+ Years',
        description: 'Interactive 3D hero scenes, custom glitter/particle shaders & HTML5 Canvas'
      },
      {
        name: 'Flutter, Dart & FastAPI / Node.js',
        level: 92,
        experience: '2+ Years',
        description: 'Cross-platform mobile & web apps backed by REST APIs and WebSockets'
      }
    ]
  },
  {
    title: 'AI, Machine Learning & Vision',
    icon: 'Database',
    skills: [
      {
        name: 'PyTorch, TensorFlow & Scikit-Learn',
        level: 91,
        experience: '2+ Years',
        description: 'Acoustic CNNs (92% acc), satellite change detection, and anomaly models'
      },
      {
        name: 'LLMs, LangGraph & RAG',
        level: 88,
        experience: '2 Years',
        description: 'Multi-agent orchestration, Ollama (Qwen2.5-VL), ChromaDB & Web Speech API'
      },
      {
        name: 'Audio ML & Signal Processing',
        level: 89,
        experience: '2 Years',
        description: 'MFCC/spectral extraction, real-time audio streaming & respiratory risk scoring'
      }
    ]
  },
  {
    title: 'Robotics, Embedded & Cloud',
    icon: 'Server',
    skills: [
      {
        name: 'ESP32, Arduino & BLE Hardware',
        level: 90,
        experience: '2+ Years',
        description: 'HC-SR04 ultrasonic sensing, MQ-135/MQ-7 gas fusion, GPIO motor drivers & BLE'
      },
      {
        name: 'OpenCV & Edge Computer Vision',
        level: 90,
        experience: '2 Years',
        description: 'Real-time obstacle detection (95% rate) and robotics calibration automation'
      },
      {
        name: 'Vercel, Supabase, Docker & Git',
        level: 93,
        experience: '3+ Years',
        description: 'GitHub Actions CI/CD, GitHub Pages, Vercel deployments & SQL/Supabase'
      }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'role-freelance',
    role: 'Freelance Web, App, AI & Robotics Developer',
    company: 'Independent • Remote Worldwide',
    location: 'Thiruvananthapuram, Kerala, India',
    period: '2024 – Present',
    type: 'Full-time',
    description:
      'Partnering with founders, creators, and teams to build custom websites, cross-platform Flutter apps, AI/ML tools, and hardware prototypes.',
    achievements: [
      'Shipped live client commissions on Vercel including custom interactive event sites',
      'Built full-stack AI applications combining Flutter/React frontends with FastAPI & PyTorch',
      'Developed wearable & drone robotics prototypes bridging ESP32/Arduino hardware and mobile AI'
    ],
    tech: ['React', 'Three.js', 'Flutter', 'FastAPI', 'PyTorch', 'ESP32']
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
    id: 'role-1',
    role: 'Full Stack Developer Intern (Past Internship)',
    company: 'Ozmo Innovations, Trivandrum',
    location: 'Thiruvananthapuram, Kerala, India',
    period: '2025',
    type: 'Internship',
    description:
      'Worked on cross-platform Flutter applications with modular architecture and REST API integrations.',
    achievements: [
      'Designed responsive mobile and web UIs following Material Design patterns',
      'Integrated REST APIs for authentication, attendance, leave, payroll, and employee modules',
      'Collaborated in Agile sprints using Git for feature delivery'
    ],
    tech: ['Flutter', 'Flutter Web', 'REST APIs', 'Dart', 'Git']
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
      'Robotics Developer — Built SENSE assistive wearable (ESP32) & AIRGUARDIAN AI drone (IEDC supported)',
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
