import type { ProgramFaq, ProgramIconName } from '../types';

export interface ClassStageData {
  id: string;
  classNumber: number;
  classLabel: string;
  stageName: string;
  theme: string;
  description: string;
  topics: string[];
  activities?: string[];
  projects: string[];
  skills: string[];
  icon: ProgramIconName;
  visualCaption: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  recommendedTrackLabel: string;
  recommendedTrackPath: string;
}

export interface PhilosophyPrinciple {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface TechProgressionTrack {
  id: string;
  name: string;
  icon: ProgramIconName;
  programPath: string;
  stages: Array<{
    grades: string;
    label: string;
    level: 1 | 2 | 3;
  }>;
}

export interface SkillGroup {
  tier: string;
  grades: string;
  description: string;
  skills: Array<{
    name: string;
    detail: string;
  }>;
}

export interface ProjectEvolutionStage {
  stage: string;
  grades: string;
  title: string;
  examples: string[];
  summary: string;
  image?: string;
  imageAlt?: string;
}

export interface LearningMethodItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const LEARNING_PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Understand technology',
    description: 'Explore how computers, networks, circuits, and software operate behind everyday tools.',
  },
  {
    step: '02',
    title: 'Create',
    subtitle: 'Learn coding and logic',
    description: 'Develop structured reasoning by writing clean programs, webpages, and interactive media.',
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Work on practical projects',
    description: 'Connect sensors, microcontrollers, robots, and code into tangible working prototypes.',
  },
  {
    step: '04',
    title: 'Innovate',
    subtitle: 'Develop and improve ideas',
    description: 'Test solutions against real challenges, iterate calmly, and build a personal portfolio.',
  },
];

export const CLASS_STAGES: ClassStageData[] = [
  {
    id: 'class-6',
    classNumber: 6,
    classLabel: 'Class 6',
    stageName: 'Technology Explorer',
    theme: 'Discover the World of Computers',
    description:
      'Students begin by understanding computers, technology and the digital world around them.',
    topics: [
      'Computer Fundamentals',
      'Hardware',
      'Software',
      'Operating Systems',
      'Internet Basics',
      'Digital Safety',
      'Basic Logic',
      'Introduction to Coding',
      'Technology Exploration',
    ],
    activities: [
      'Identify computer components',
      'Explore computer systems',
      'Create simple logic activities',
      'Understand how devices work',
      'Build digital confidence',
    ],
    projects: [
      'Digital Poster',
      'Simple Scratch Animation',
      'Basic Interactive Activity',
      'Technology Presentation',
    ],
    skills: ['Digital Literacy', 'Curiosity', 'Logical Thinking', 'Computer Awareness'],
    icon: 'Monitor',
    visualCaption: 'Computing Foundations · Hardware, Operating Systems & First Logic',
    recommendedTrackLabel: 'Explore Computer Fundamentals',
    recommendedTrackPath: '/programs/computer-fundamentals',
  },
  {
    id: 'class-7',
    classNumber: 7,
    classLabel: 'Class 7',
    stageName: 'Digital Creator',
    theme: 'Start Creating With Technology',
    description:
      'Students begin creating digital content, explore programming logic and develop their first interactive projects.',
    topics: [
      'Computer Systems',
      'Programming Logic',
      'Scratch',
      'Basic Python Introduction',
      'HTML Introduction',
      'Creative Digital Projects',
      'Internet Awareness',
    ],
    activities: [
      'Create interactive animations',
      'Build simple games',
      'Explore basic coding',
      'Create simple webpages',
    ],
    projects: ['Scratch Game', 'Digital Quiz', 'Simple Website', 'Interactive Story'],
    skills: ['Creativity', 'Logical Thinking', 'Basic Programming', 'Digital Creation'],
    icon: 'Compass',
    visualCaption: 'Creative Computing · Interactive Logic, First Python & HTML Pages',
    recommendedTrackLabel: 'Explore Programming & Coding',
    recommendedTrackPath: '/programs/coding',
  },
  {
    id: 'class-8',
    classNumber: 8,
    classLabel: 'Class 8',
    stageName: 'Young Coder',
    theme: 'Learn to Think Like a Programmer',
    description:
      'Students develop programming fundamentals, learn to solve problems through code and explore the relationship between software and technology.',
    topics: [
      'Python Basics',
      'Variables',
      'Conditions',
      'Loops',
      'Functions Introduction',
      'HTML',
      'CSS',
      'Logic',
      'Introduction to Electronics',
    ],
    projects: [
      'Python Calculator',
      'Number Guessing Game',
      'Personal Webpage',
      'Simple Electronics Activity',
    ],
    skills: [
      'Programming Fundamentals',
      'Problem Solving',
      'Computational Thinking',
      'Creative Coding',
    ],
    icon: 'Code2',
    visualCaption: 'Structured Programming · Python Control Flow, Styled Web & First Circuits',
    recommendedTrackLabel: 'Explore Programming & Coding',
    recommendedTrackPath: '/programs/coding',
  },
  {
    id: 'class-9',
    classNumber: 9,
    classLabel: 'Class 9',
    stageName: 'Technology Creator',
    theme: 'Build Your First Real Technology Projects',
    description:
      'Students expand their programming knowledge and begin connecting software with electronics, sensors and real-world systems.',
    topics: [
      'Python Programming',
      'Problem Solving',
      'Web Development',
      'JavaScript Introduction',
      'Networking Basics',
      'Electronics',
      'Sensors',
      'Microcontrollers Introduction',
      'IoT Awareness',
    ],
    projects: [
      'Personal Portfolio Website',
      'Sensor-Based Project',
      'Basic Automation',
      'Python Application',
    ],
    skills: ['Programming', 'Web Development', 'Systems Thinking', 'Practical Technology'],
    icon: 'Cpu',
    visualCaption: 'Connected Systems · Web Interactivity, Networks, Sensors & Microcontrollers',
    featuredImage: '/src/assets/images/program_electronics_iot_1795880512045.jpg',
    featuredImageAlt: 'Microcontroller circuit board wired to environmental sensors and breadboard',
    recommendedTrackLabel: 'Explore Electronics & IoT',
    recommendedTrackPath: '/programs/electronics',
  },
  {
    id: 'class-10',
    classNumber: 10,
    classLabel: 'Class 10',
    stageName: 'Technology Innovator',
    theme: 'Build Solutions to Real Problems',
    description:
      'Students explore more advanced coding, robotics, automation and IoT while developing solutions to practical challenges.',
    topics: [
      'Advanced Python Fundamentals',
      'Web Development',
      'Programming Logic',
      'Electronics',
      'Sensors',
      'Robotics',
      'IoT',
      'Automation',
      'Project Design',
    ],
    projects: [
      'Obstacle Avoiding Robot',
      'Smart Irrigation',
      'Rain Detection System',
      'Web Application',
      'Automation Project',
    ],
    skills: ['Engineering Thinking', 'Design Thinking', 'Problem Solving', 'Project Development'],
    icon: 'Bot',
    visualCaption: 'Autonomous Engineering · Robotics, Smart Automation & Real-World IoT',
    featuredImage: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    featuredImageAlt: 'Autonomous Obstacle Avoiding Robot rover prototype with ultrasonic sensors',
    recommendedTrackLabel: 'Explore Robotics',
    recommendedTrackPath: '/programs/robotics',
  },
  {
    id: 'class-11',
    classNumber: 11,
    classLabel: 'Class 11',
    stageName: 'Future Engineer',
    theme: 'Explore Advanced Technology',
    description:
      'Students begin exploring advanced programming, software development, AI concepts, robotics and structured technology projects.',
    topics: [
      'Advanced Programming',
      'Software Development',
      'Web Applications',
      'Database Introduction',
      'Artificial Intelligence Awareness',
      'Machine Learning Concepts',
      'Robotics',
      'IoT',
      'Project Planning',
    ],
    projects: [
      'Advanced Web Project',
      'AI-Based Demonstration',
      'Smart Automation',
      'Software Application',
    ],
    skills: [
      'Software Thinking',
      'Advanced Problem Solving',
      'Technical Research',
      'Project Planning',
    ],
    icon: 'Sparkles',
    visualCaption: 'Intelligent Systems · Applied Software, Machine Learning Concepts & Architecture',
    recommendedTrackLabel: 'Explore Artificial Intelligence',
    recommendedTrackPath: '/programs/artificial-intelligence',
  },
  {
    id: 'class-12',
    classNumber: 12,
    classLabel: 'Class 12',
    stageName: 'Future Technologist',
    theme: 'Create Your Own Technology Portfolio',
    description:
      'Students bring together their knowledge to create independent projects, explore emerging technologies and prepare a portfolio of their work.',
    topics: [
      'Advanced Programming',
      'Software Development',
      'AI Applications',
      'Project Development',
      'Technology Research',
      'Portfolio Development',
      'Innovation',
      'Presentation',
    ],
    projects: [
      'Capstone Project',
      'AI Application',
      'IoT System',
      'Web Application',
      'Software Solution',
    ],
    skills: [
      'Independent Learning',
      'Project Ownership',
      'Technical Communication',
      'Innovation',
      'Portfolio Building',
    ],
    icon: 'FolderKanban',
    visualCaption: 'Capstone Ownership · Independent Prototypes & Documented Engineering Portfolio',
    featuredImage: '/src/assets/images/hero_stem_lab_1795880510765.jpg',
    featuredImageAlt: 'Students building and presenting advanced robotics and technology prototypes in the innovation studio',
    recommendedTrackLabel: 'Explore Innovation & Projects',
    recommendedTrackPath: '/programs/innovation-projects',
  },
];

export const TECH_PROGRESSION_TRACKS: TechProgressionTrack[] = [
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    icon: 'Monitor',
    programPath: '/programs/computer-fundamentals',
    stages: [
      { grades: 'Classes 6–7', label: 'Discover', level: 1 },
      { grades: 'Classes 8–9', label: 'Apply', level: 2 },
      { grades: 'Classes 10–12', label: 'Build & integrate', level: 3 },
    ],
  },
  {
    id: 'coding',
    name: 'Coding & Software',
    icon: 'Code2',
    programPath: '/programs/coding',
    stages: [
      { grades: 'Classes 6–7', label: 'Logic & beginner coding', level: 1 },
      { grades: 'Classes 8–9', label: 'Programming fundamentals', level: 2 },
      { grades: 'Classes 10–12', label: 'Advanced programming & projects', level: 3 },
    ],
  },
  {
    id: 'electronics',
    name: 'Electronics & IoT',
    icon: 'Cpu',
    programPath: '/programs/electronics',
    stages: [
      { grades: 'Classes 6–7', label: 'Explore', level: 1 },
      { grades: 'Classes 8–9', label: 'Basic circuits & sensors', level: 2 },
      { grades: 'Classes 10–12', label: 'Integrated systems & projects', level: 3 },
    ],
  },
  {
    id: 'robotics',
    name: 'Robotics',
    icon: 'Bot',
    programPath: '/programs/robotics',
    stages: [
      { grades: 'Classes 8–9', label: 'Introduction', level: 1 },
      { grades: 'Class 10', label: 'Building & programming', level: 2 },
      { grades: 'Classes 11–12', label: 'Advanced projects', level: 3 },
    ],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    icon: 'Sparkles',
    programPath: '/programs/artificial-intelligence',
    stages: [
      { grades: 'Classes 8–9', label: 'Awareness', level: 1 },
      { grades: 'Class 10', label: 'Applications', level: 2 },
      { grades: 'Classes 11–12', label: 'Practical exploration', level: 3 },
    ],
  },
];

export const SKILLS_PROGRESSION_GROUPS: SkillGroup[] = [
  {
    tier: 'Stage 01 · Foundations',
    grades: 'Classes 6–7',
    description: 'Building comfort, digital fluency, and curiosity around how technology works.',
    skills: [
      { name: 'Curiosity', detail: 'Asking how everyday digital devices and systems operate.' },
      { name: 'Digital Confidence', detail: 'Navigating hardware, operating systems, and tools purposefully.' },
      { name: 'Logical Thinking', detail: 'Organizing sequences, patterns, and clear step-by-step rules.' },
    ],
  },
  {
    tier: 'Stage 02 · Applied Builders',
    grades: 'Classes 8–10',
    description: 'Turning analytical thought into working code, responsive web pages, and hardware.',
    skills: [
      { name: 'Problem Solving', detail: 'Debugging unexpected behavior and testing systematic fixes.' },
      { name: 'Programming', detail: 'Writing structured Python, web logic, and embedded routines.' },
      { name: 'Design Thinking', detail: 'Framing user needs and sketching clean solutions before building.' },
      { name: 'Engineering', detail: 'Integrating circuits, sensors, mechanics, and software cleanly.' },
    ],
  },
  {
    tier: 'Stage 03 · Emerging Innovators',
    grades: 'Classes 11–12',
    description: 'Taking ownership of original prototypes, research, and clear technical storytelling.',
    skills: [
      { name: 'Innovation', detail: 'Combining multiple technologies to explore fresh real-world ideas.' },
      { name: 'Independent Learning', detail: 'Researching documentation and experimenting self-reliantly.' },
      { name: 'Technical Communication', detail: 'Presenting architecture choices and live demos clearly.' },
      { name: 'Portfolio Development', detail: 'Documenting projects, reflections, and growth over time.' },
    ],
  },
];

export const PROJECT_EVOLUTION_STAGES: ProjectEvolutionStage[] = [
  {
    stage: '01',
    grades: 'Classes 6–7',
    title: 'First Digital Creations',
    summary: 'Playful, confidence-building experiments that turn passive screen time into creation.',
    examples: ['Simple digital activities', 'Scratch animation & games', 'Basic computer projects'],
  },
  {
    stage: '02',
    grades: 'Class 8',
    title: 'Structured Code & Web',
    summary: 'Writing clean text-based code and crafting styled pages from scratch.',
    examples: ['Python mini programs', 'Personal webpages', 'Introductory circuit labs'],
  },
  {
    stage: '03',
    grades: 'Class 9',
    title: 'Interactive Web & Sensors',
    summary: 'Bridging browser interactivity with physical breadboards and environmental sensing.',
    examples: ['Web applications', 'Electronics circuits', 'Sensor-based prototypes'],
    image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
    imageAlt: 'Rain Detection System student electronics prototype',
  },
  {
    stage: '04',
    grades: 'Class 10',
    title: 'Robotics, IoT & Automation',
    summary: 'Engineering autonomous machines and connected systems that solve real scenarios.',
    examples: ['Obstacle avoiding robot', 'Smart irrigation & rain detection', 'Automation systems'],
    image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    imageAlt: 'Autonomous Obstacle Avoiding Robot student hardware build',
  },
  {
    stage: '05',
    grades: 'Classes 11–12',
    title: 'AI, Software & Capstones',
    summary: 'Independent multi-domain systems documented into a personal engineering portfolio.',
    examples: ['Advanced software & web apps', 'AI demonstrations', 'Capstone portfolio projects'],
    image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
    imageAlt: 'Smart Irrigation IoT student prototype on lab workbench',
  },
];

export const LEARNING_METHODS: LearningMethodItem[] = [
  {
    step: '01',
    title: 'Concepts',
    subtitle: 'Understand the idea',
    description: 'Clear, intuitive explanations rooted in first principles rather than memorization.',
  },
  {
    step: '02',
    title: 'Hands-On',
    subtitle: 'Experiment and practice',
    description: 'Immediate guided practice writing code, wiring components, and testing behavior.',
  },
  {
    step: '03',
    title: 'Projects',
    subtitle: 'Create something real',
    description: 'Every major topic culminates in a working digital tool, circuit, or robotic build.',
  },
  {
    step: '04',
    title: 'Challenges',
    subtitle: 'Solve problems',
    description: 'Open-ended debugging and design challenges that build calm analytical habits.',
  },
  {
    step: '05',
    title: 'Showcase',
    subtitle: 'Present your creation',
    description: 'Students demonstrate what they built and explain how it works with clarity.',
  },
];

export const PARENT_BENEFITS = [
  {
    title: 'Logical Thinking',
    description: 'Structured reasoning habits that support mathematics, science, and analytical studies.',
  },
  {
    title: 'Creativity',
    description: 'Space to turn original ideas into tangible websites, animations, circuits, and robots.',
  },
  {
    title: 'Problem Solving',
    description: 'Comfort diagnosing mistakes calmly and iterating until a solution works reliably.',
  },
  {
    title: 'Technology Awareness',
    description: 'Healthy, informed understanding of how modern computers, networks, and AI operate.',
  },
  {
    title: 'Confidence',
    description: 'Earned self-assurance from completing real projects and presenting them clearly.',
  },
  {
    title: 'Project Experience',
    description: 'Practical experience building across both software and hardware throughout school years.',
  },
];

export const JOURNEY_FAQS: ProgramFaq[] = [
  {
    question: 'Which class can students start the Swarnim Inotecs learning journey?',
    answer:
      'Students can begin at any point between Class 6 and Class 12. Each entry point is guided during a free demo session so learners start at a comfortable, engaging stage rather than feeling behind.',
  },
  {
    question: 'Does the student need previous coding or robotics experience?',
    answer:
      'No prior experience is required. Younger learners start with computing foundations and visual-to-text logic, while older beginners receive focused onboarding into Python, web basics, or electronics.',
  },
  {
    question: 'What technologies will students explore over time?',
    answer:
      'Depending on grade level and chosen tracks, students explore Computer Fundamentals, Scratch and Python programming, HTML/CSS/JavaScript web development, Networking, Electronics, IoT sensors, Robotics, and Artificial Intelligence concepts.',
  },
  {
    question: 'Can students follow this learning journey online?',
    answer:
      'Yes. Online live cohorts cover coding, computer fundamentals, web development, networking, AI concepts, and guided circuit simulations—while offline studios and school labs provide physical hardware and robotics workbenches.',
  },
  {
    question: 'Are hands-on projects included at every stage?',
    answer:
      'Yes. Practical projects grow alongside the student—from digital animations and simple websites in Classes 6–7 to Python tools, sensor circuits, autonomous robots, and capstone builds in senior classes.',
  },
  {
    question: 'How does the journey change as students grow from Class 6 to Class 12?',
    answer:
      'Early stages prioritize curiosity, computer literacy, and playful creation. Middle grades strengthen structured programming and introduce electronics and robotics. Senior grades emphasize deeper software architecture, AI literacy, and independent portfolio projects.',
  },
  {
    question: 'Are schools able to participate in this multi-year roadmap?',
    answer:
      'Yes. Partner schools can adopt grade-wise technology tracks, robotics and STEM labs, or seasonal workshops tailored to Classes 6–12. Visit our For Schools page or contact us to discuss institutional options.',
  },
];
