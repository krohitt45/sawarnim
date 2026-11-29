import type { ProgramIconName } from '../types';

export interface HeroEcosystemNode {
  id: string;
  label: string;
  shortTag: string;
  summary: string;
  path: string;
  icon: ProgramIconName;
  desktopPos: { x: number; y: number };
  floatDelay: number;
}

export interface ValueStripItem {
  number: string;
  title: string;
  description: string;
  icon: 'BookOpen' | 'Wrench' | 'Compass' | 'Rocket';
}

export interface HomeProgramCardItem {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: ProgramIconName;
}

export interface LearningStageItem {
  id: string;
  stageNumber: string;
  grades: string;
  role: string;
  topics: string[];
  icon: ProgramIconName;
}

export interface WhyPillarItem {
  number: string;
  title: string;
  description: string;
}

export const HERO_ECOSYSTEM_NODES: HeroEcosystemNode[] = [
  {
    id: 'coding',
    label: 'Coding',
    shortTag: '</>',
    summary: 'Structured programming, logic, and real software problem-solving',
    path: '/programs/coding',
    icon: 'Code2',
    desktopPos: { x: 16, y: 14 },
    floatDelay: 0,
  },
  {
    id: 'ai',
    label: 'AI',
    shortTag: 'AI',
    summary: 'Machine learning foundations, data intuition, and intelligent tools',
    path: '/programs/artificial-intelligence',
    icon: 'Sparkles',
    desktopPos: { x: 82, y: 13 },
    floatDelay: 0.4,
  },
  {
    id: 'robotics',
    label: 'Robotics',
    shortTag: 'BOT',
    summary: 'Autonomous rovers, motion control, and sensor-driven mechanics',
    path: '/programs/robotics',
    icon: 'Bot',
    desktopPos: { x: 88, y: 47 },
    floatDelay: 0.8,
  },
  {
    id: 'iot',
    label: 'IoT',
    shortTag: 'IoT',
    summary: 'Connected sensors, automated telemetry, and smart environments',
    path: '/programs/electronics',
    icon: 'Cpu',
    desktopPos: { x: 76, y: 81 },
    floatDelay: 1.1,
  },
  {
    id: 'electronics',
    label: 'Electronics',
    shortTag: 'PCB',
    summary: 'Breadboards, microcontrollers, circuits, and hardware prototyping',
    path: '/programs/electronics',
    icon: 'Wrench',
    desktopPos: { x: 25, y: 82 },
    floatDelay: 0.6,
  },
  {
    id: 'web-development',
    label: 'Web Dev',
    shortTag: 'WEB',
    summary: 'Modern responsive web applications built from scratch',
    path: '/programs/web-development',
    icon: 'Globe',
    desktopPos: { x: 11, y: 49 },
    floatDelay: 1.3,
  },
  {
    id: 'networking',
    label: 'Networking',
    shortTag: 'NET',
    summary: 'How protocols, servers, and the global internet communicate',
    path: '/programs/networking',
    icon: 'Network',
    desktopPos: { x: 50, y: 9 },
    floatDelay: 0.2,
  },
];

export const VALUE_STRIP_ITEMS: ValueStripItem[] = [
  {
    number: '01',
    title: 'Learn Technology',
    description: 'Understand how technology works.',
    icon: 'BookOpen',
  },
  {
    number: '02',
    title: 'Build Real Projects',
    description: 'Turn ideas into working projects.',
    icon: 'Wrench',
  },
  {
    number: '03',
    title: 'Explore Innovation',
    description: 'Discover coding, robotics, AI and electronics.',
    icon: 'Compass',
  },
  {
    number: '04',
    title: 'Prepare For The Future',
    description: 'Develop skills for tomorrow.',
    icon: 'Rocket',
  },
];

export const HOME_PROGRAM_CARDS: HomeProgramCardItem[] = [
  {
    id: 'computer-fundamentals',
    title: 'Computer Fundamentals',
    description:
      'Discover computers, hardware, software and the technology behind everyday devices.',
    path: '/programs/computer-fundamentals',
    icon: 'Monitor',
  },
  {
    id: 'coding',
    title: 'Programming & Coding',
    description: 'Learn logic, solve problems and bring ideas to life through code.',
    path: '/programs/coding',
    icon: 'Code2',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Create websites and understand how the modern web works.',
    path: '/programs/web-development',
    icon: 'Globe',
  },
  {
    id: 'networking',
    title: 'Networking',
    description: 'Explore how computers communicate and how the internet connects the world.',
    path: '/programs/networking',
    icon: 'Network',
  },
  {
    id: 'electronics',
    title: 'Electronics & IoT',
    description: 'Build smart systems using circuits, sensors and connected devices.',
    path: '/programs/electronics',
    icon: 'Cpu',
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'Design, program and experiment with intelligent machines.',
    path: '/programs/robotics',
    icon: 'Bot',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description: 'Discover AI, machine learning concepts and the technology shaping tomorrow.',
    path: '/programs/artificial-intelligence',
    icon: 'Sparkles',
  },
  {
    id: 'innovation-projects',
    title: 'Innovation & Projects',
    description: 'Turn curiosity into real-world creations through hands-on projects.',
    path: '/programs/innovation-projects',
    icon: 'FolderKanban',
  },
];

export const LEARNING_JOURNEY_STAGES: LearningStageItem[] = [
  {
    id: 'stage-1',
    stageNumber: '01',
    grades: 'Class 6–7',
    role: 'Technology Explorer',
    topics: [
      'Computer fundamentals',
      'Digital awareness',
      'Logic & basic coding',
      'Simple technology experiments',
    ],
    icon: 'Monitor',
  },
  {
    id: 'stage-2',
    stageNumber: '02',
    grades: 'Class 8–9',
    role: 'Young Creator',
    topics: ['Python programming', 'Web development', 'Electronics basics', 'Mini hands-on projects'],
    icon: 'Code2',
  },
  {
    id: 'stage-3',
    stageNumber: '03',
    grades: 'Class 10',
    role: 'Technology Innovator',
    topics: ['Advanced coding', 'Robotics systems', 'Connected IoT', 'Real-world projects'],
    icon: 'Bot',
  },
  {
    id: 'stage-4',
    stageNumber: '04',
    grades: 'Class 11–12',
    role: 'Future Technologist',
    topics: [
      'Artificial intelligence',
      'Software development',
      'Advanced engineering builds',
      'Portfolio & innovation',
    ],
    icon: 'Sparkles',
  },
];

export const WHY_SWARNIM_INOTECS_PILLARS: WhyPillarItem[] = [
  {
    number: '01',
    title: 'Engineering First, Never Rote Coaching',
    description:
      'Students learn why systems behave the way they do by writing code, wiring circuits, and testing ideas rather than memorizing slide decks.',
  },
  {
    number: '02',
    title: 'Software Meets Physical Hardware',
    description:
      'One cohesive learning environment connecting computer fundamentals, programming, and web development directly with electronics, IoT, and robotics.',
  },
  {
    number: '03',
    title: 'Age-Calibrated Depth for Classes 6–12',
    description:
      'Every stage matches student readiness—building foundational confidence in middle school and real engineering portfolios in high school.',
  },
  {
    number: '04',
    title: 'Guided Mentorship & Practical Outcomes',
    description:
      'Mentors walk learners through debugging, iteration, and live project demonstrations so curiosity grows into lasting technical fluency.',
  },
];

export const SCHOOL_PARTNERSHIP_POINTS = [
  'Structured STEM, coding, robotics, and AI curriculum for Classes 6–12',
  'Hands-on campus innovation lab design with curated hardware and sensor kits',
  'Interactive workshops, faculty orientation, and student project exhibitions',
];

export const LEARNING_MODES = [
  {
    id: 'online',
    label: 'Online Learning',
    eyebrow: 'Live Interactive Cohorts',
    summary:
      'Mentor-guided live sessions designed for active coding, interactive circuit simulations, debugging reviews, and structured weekly builds from home.',
    highlights: [
      'Small live batches with real-time mentor feedback',
      'Ideal for Coding, Web Development, Networking, Fundamentals & AI',
      'Flexible schedules aligned with school calendars',
    ],
    ctaLabel: 'Explore Online Learning',
    path: '/online-learning',
    icon: 'Monitor' as ProgramIconName,
  },
  {
    id: 'offline',
    label: 'Offline Learning',
    eyebrow: 'Hands-On Studio Labs',
    summary:
      'Dedicated physical workbenches where students wire breadboards, calibrate sensors, assemble robots, and collaborate side-by-side with engineering mentors.',
    highlights: [
      'Direct access to microcontrollers, robotics kits, and test tools',
      'Ideal for Electronics, IoT, Robotics & campus maker builds',
      'Available at learning studios and partner school labs',
    ],
    ctaLabel: 'Explore Offline Learning',
    path: '/offline-learning',
    icon: 'Cpu' as ProgramIconName,
  },
];
