export interface StoryStage {
  id: string;
  step: string;
  label: string;
  caption: string;
  detail: string;
}

export interface TransformationLevel {
  stage: string;
  title: string;
  description: string;
  emphasis?: boolean;
}

export interface BeliefPillar {
  number: string;
  word: string;
  prompt: string;
  description: string;
}

export interface PhilosophyStep {
  number: string;
  title: string;
  subtitle: string;
  points: string[];
}

export interface TeachingPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
  visualKind: 'photo' | 'diagram';
  image?: string;
  imageAlt?: string;
  diagramLabel?: string;
  diagramSteps?: string[];
}

export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface EcosystemNode {
  id: string;
  name: string;
  category: string;
  summary: string;
  path: string;
}

export interface BrandValueItem {
  number: string;
  name: string;
  principle: string;
  description: string;
}

export interface AudiencePath {
  id: string;
  audience: string;
  headline: string;
  points: string[];
  description: string;
  ctaLabel: string;
  path: string;
}

export interface FutureStage {
  stage: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export const STORY_PROGRESSION: StoryStage[] = [
  {
    id: 'curiosity',
    step: '01',
    label: 'Curiosity',
    caption: 'Every invention begins with a question.',
    detail: 'Noticing everyday technology and asking how it actually works beneath the surface.',
  },
  {
    id: 'computer',
    step: '02',
    label: 'Computer',
    caption: 'Understanding digital foundations.',
    detail: 'Moving past passive screen usage to grasp operating systems, files, and computing logic.',
  },
  {
    id: 'code',
    step: '03',
    label: 'Code',
    caption: 'Speaking the language of logic.',
    detail: 'Turning clear thinking into working Python tools, interactive scripts, and web experiences.',
  },
  {
    id: 'electronics',
    step: '04',
    label: 'Electronics',
    caption: 'Connecting software to the physical world.',
    detail: 'Exploring circuits, sensors, microcontrollers, and connected IoT automation.',
  },
  {
    id: 'robotics',
    step: '05',
    label: 'Robotics',
    caption: 'Giving code movement and perception.',
    detail: 'Combining mechanical assembly, motor control, and sensor-driven decision-making.',
  },
  {
    id: 'innovation',
    step: '06',
    label: 'Innovation',
    caption: 'Solving real-world problems.',
    detail: 'Synthesizing skills across software, hardware, and AI to build original student solutions.',
  },
];

export const UNDERSTANDING_GAPS: string[] = [
  'How computers actually process data and instructions',
  'How software applications are architected and written',
  'How websites are designed, structured, and made interactive',
  'How electronics and electrical circuits function safely',
  'How sensors measure light, rain, distance, or motion',
  'How robots are assembled, controlled, and programmed',
  'How artificial intelligence learns patterns and makes predictions',
  'How technology can be applied to solve real-world problems',
];

export const TRANSFORMATION_LADDER: TransformationLevel[] = [
  {
    stage: '01',
    title: 'Using Technology',
    description: 'Interacting with apps, screens, and devices as an everyday consumer.',
  },
  {
    stage: '02',
    title: 'Understanding Technology',
    description: 'Looking behind the interface to grasp logic, circuits, networks, and systems.',
  },
  {
    stage: '03',
    title: 'Creating Technology',
    description: 'Writing code, wiring prototypes, building websites, and programming robots.',
  },
  {
    stage: '04',
    title: 'Innovating With Technology',
    description: 'Imagining original ideas and engineering practical solutions to real challenges.',
    emphasis: true,
  },
];

export const BELIEF_PILLARS: BeliefPillar[] = [
  {
    number: '01',
    word: 'Curiosity',
    prompt: 'Ask questions.',
    description:
      'Every meaningful breakthrough starts when a student wonders how something works and feels encouraged to investigate.',
  },
  {
    number: '02',
    word: 'Creativity',
    prompt: 'Imagine possibilities.',
    description:
      'Technology is not rigid memorization—it is a creative medium for designing apps, smart devices, and original ideas.',
  },
  {
    number: '03',
    word: 'Courage',
    prompt: 'Build and experiment.',
    description:
      'Real learning happens when students test prototypes, debug unexpected outcomes, and try again with confidence.',
  },
];

export const MISSION_KEYWORDS = ['Accessible', 'Practical', 'Creative', 'Future-Ready'];

export const PHILOSOPHY_STEPS: PhilosophyStep[] = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Grasp how technology works',
    points: ['Learn the core concept clearly', 'Understand why systems behave the way they do'],
  },
  {
    number: '02',
    title: 'Explore',
    subtitle: 'Discover possibilities',
    points: ['Experiment freely with guided tools', 'Ask questions and test new ideas'],
  },
  {
    number: '03',
    title: 'Build',
    subtitle: 'Apply knowledge through projects',
    points: ['Turn abstract ideas into tangible prototypes', 'Develop practical engineering skills'],
  },
  {
    number: '04',
    title: 'Improve',
    subtitle: 'Iterate like real creators',
    points: ['Test, troubleshoot, and refine designs', 'Build resilience by trying again'],
  },
];

export const TEACHING_PILLARS: TeachingPillar[] = [
  {
    number: '01',
    title: 'Concept-First Learning',
    summary: 'Students understand the idea before using it.',
    detail:
      'Instead of rushing students to copy code or follow wiring diagrams blindly, we break down the core principle behind every sensor, algorithm, and circuit so understanding lasts.',
    visualKind: 'diagram',
    diagramLabel: 'Concept Clarity Flow',
    diagramSteps: ['Why It Matters', 'Core Principle', 'Mental Model', 'Hands-On Application'],
  },
  {
    number: '02',
    title: 'Hands-On Experience',
    summary: 'Students experiment with real tools and technologies.',
    detail:
      'Learners actively write programs, test breadboard circuits, observe sensor responses, and tune robotic motion rather than reading passively from slides.',
    visualKind: 'photo',
    image: '/src/assets/images/program_electronics_iot_1795880512045.jpg',
    imageAlt: 'Hands-on student electronics and microcontroller workbench during active experimentation',
  },
  {
    number: '03',
    title: 'Project-Based Learning',
    summary: 'Knowledge is applied through practical projects.',
    detail:
      'Every milestone connects to something real—whether a rain sensor circuit, a Python game, a responsive webpage, or an autonomous robot—giving concepts unmistakable purpose.',
    visualKind: 'photo',
    image: '/src/assets/images/project_robot_car_1795888296046.jpg',
    imageAlt: 'Student-assembled educational robot car prototype showing motors, controller, and wiring',
  },
  {
    number: '04',
    title: 'Problem-Solving',
    summary: 'Students think, investigate, and develop solutions.',
    detail:
      'When a program throws an error or a robot drifts off course, mentors guide students to form hypotheses, isolate variables, and solve challenges independently.',
    visualKind: 'diagram',
    diagramLabel: 'Engineering Debugging Cycle',
    diagramSteps: ['Observe Behavior', 'Isolate Cause', 'Adjust Logic', 'Verify Outcome'],
  },
  {
    number: '05',
    title: 'Creative Exploration',
    summary: 'Students are encouraged to ask questions and try new ideas.',
    detail:
      'Once fundamentals click, learners are invited to personalize features, combine multiple sensors, and explore "what if" questions that spark genuine ownership.',
    visualKind: 'photo',
    image: '/src/assets/images/project_smart_home_1795888296670.jpg',
    imageAlt: 'Creative miniature smart home model built with automated lighting and sensors',
  },
  {
    number: '06',
    title: 'Showcase',
    summary: 'Students present and explain what they create.',
    detail:
      'Demonstrating a finished prototype builds communication clarity and pride—helping young builders articulate how their ideas work to peers, teachers, and families.',
    visualKind: 'photo',
    image: '/src/assets/images/schools_stem_studio_1795880514165.jpg',
    imageAlt: 'Students collaborating and demonstrating technology builds in a sunlit STEM studio',
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    id: 'beyond-coding',
    title: 'Technology, Not Just Coding',
    description:
      'Students explore hardware, software, electronics, networking, IoT, robotics, and AI—understanding how the entire modern technology stack connects.',
    featured: true,
  },
  {
    id: 'real-projects',
    title: 'Real Projects',
    description:
      'Every topic is tied directly to practical activities, experiments, and tangible creations students can test and explain.',
  },
  {
    id: 'age-appropriate',
    title: 'Age-Appropriate Learning',
    description:
      'Pathways evolve naturally across Classes 6 through 12—matching each student’s curiosity, school grade, and growing technical depth.',
  },
  {
    id: 'multiple-technologies',
    title: 'Multiple Technologies',
    description:
      'Instead of treating subjects in isolation, students discover how programming powers electronics, web tools, robotics, and automation together.',
  },
  {
    id: 'creativity',
    title: 'Creativity at the Core',
    description:
      'Students are encouraged to imagine original variations and design personal projects rather than repeating identical exercises.',
  },
  {
    id: 'practical-thinking',
    title: 'Practical Thinking',
    description:
      'Hands-on testing and iterative debugging nurture analytical habits that strengthen academics and everyday problem-solving.',
  },
  {
    id: 'future-exploration',
    title: 'Future Exploration',
    description:
      'Early exposure across diverse fields helps students discover genuine interests across engineering, software, design, and emerging tech careers.',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    category: 'Digital Foundations',
    summary: 'How hardware, operating systems, logic, and digital workflows work together.',
    path: '/programs/computer-fundamentals',
  },
  {
    id: 'coding',
    name: 'Coding & Programming',
    category: 'Software Logic',
    summary: 'Algorithmic thinking, Python fundamentals, and interactive software creation.',
    path: '/programs/coding',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Digital Creation',
    summary: 'Designing responsive websites and interactive browser applications with HTML, CSS, and JavaScript.',
    path: '/programs/web-development',
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'Connected Systems',
    summary: 'Understanding how devices, protocols, and the modern internet exchange data safely.',
    path: '/programs/networking',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    category: 'Hardware Circuits',
    summary: 'Breadboards, components, sensors, and microcontroller inputs and outputs.',
    path: '/programs/electronics',
  },
  {
    id: 'iot',
    name: 'Internet of Things (IoT)',
    category: 'Smart Sensing',
    summary: 'Connecting environmental sensors and controllers to model smart everyday systems.',
    path: '/programs/electronics',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    category: 'Autonomous Motion',
    summary: 'Mechanical chassis, motor drivers, distance sensors, and programmed movement.',
    path: '/programs/robotics',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'Emerging Tech',
    summary: 'Understanding data, pattern recognition, and thoughtful AI concepts for students.',
    path: '/programs/artificial-intelligence',
  },
  {
    id: 'innovation-projects',
    name: 'Innovation Projects',
    category: 'Capstone Creation',
    summary: 'Combining software, sensors, and design thinking to solve real-world questions.',
    path: '/programs/innovation-projects',
  },
];

export const BRAND_VALUES: BrandValueItem[] = [
  {
    number: '01',
    name: 'Curiosity',
    principle: 'Encourage students to ask questions.',
    description: 'We celebrate "why" and "how" as the spark behind every discovery.',
  },
  {
    number: '02',
    name: 'Creativity',
    principle: 'Think beyond existing solutions.',
    description: 'Students are invited to invent, personalize, and imagine new possibilities.',
  },
  {
    number: '03',
    name: 'Practical Learning',
    principle: 'Learn through experience.',
    description: 'Real understanding grows when concepts are tested, wired, coded, and built.',
  },
  {
    number: '04',
    name: 'Innovation',
    principle: 'Explore new possibilities.',
    description: 'We connect foundational skills with emerging technologies and original ideas.',
  },
  {
    number: '05',
    name: 'Integrity',
    principle: 'Be honest and responsible.',
    description: 'We communicate transparently with students, parents, and schools without hype.',
  },
  {
    number: '06',
    name: 'Growth',
    principle: 'Learn continuously.',
    description: 'Every bug fixed and experiment repeated strengthens long-term confidence.',
  },
  {
    number: '07',
    name: 'Responsibility',
    principle: 'Use technology thoughtfully.',
    description: 'We encourage safe, ethical, and human-centered choices in every project.',
  },
];

export const AUDIENCE_PATHS: AudiencePath[] = [
  {
    id: 'students',
    audience: 'Students (Classes 6–12)',
    headline: 'Explore. Learn. Create. Build.',
    points: ['Discover coding, electronics, robotics & AI', 'Build working projects step by step'],
    description:
      'Whether opening a code editor for the first time or wiring an autonomous rover, students gain a supportive environment to turn curiosity into tangible creations.',
    ctaLabel: 'Explore Programs',
    path: '/programs',
  },
  {
    id: 'parents',
    audience: 'Parents & Families',
    headline: 'Support curiosity. Develop confidence.',
    points: ['Structured progression from Class 6 to Class 12', 'Meaningful screen time focused on creation'],
    description:
      'Give your child a clear, balanced path to understand modern technology—developing analytical thinking, creativity, and future-ready habits at an age-appropriate pace.',
    ctaLabel: 'View Learning Journey',
    path: '/learning-journey',
  },
  {
    id: 'schools',
    audience: 'Schools & Institutions',
    headline: 'Bring practical technology into the classroom.',
    points: ['Hands-on workshops and STEM exploration', 'Project-driven curriculum alignment'],
    description:
      'Partner with Swarnim Inotecs to inspire students on campus through structured technology sessions, robotics demonstrations, and innovation-focused learning models.',
    ctaLabel: 'Explore For Schools',
    path: '/schools',
  },
];

export const FUTURE_PILLARS = ['Learn', 'Create', 'Build', 'Connect', 'Innovate'];

export const FUTURE_AMBITION_AREAS: string[] = [
  'Technology learning programs',
  'Robotics experiences',
  'Innovation projects',
  'School partnerships',
  'Hands-on workshops',
  'Student technology clubs',
  'Interactive learning platforms',
  'Student project showcases',
  'Broader STEM experiences',
];

export const FUTURE_ROADMAP_STAGES: FutureStage[] = [
  {
    stage: 'Stage 01',
    title: 'Build Strong Foundations',
    summary:
      'Establish clear, inspiring, practical technology education across core software and hardware domains for school students.',
    focusAreas: [
      'Structured technology education programs for Classes 6–12',
      'Practical concept-first learning across coding, web, electronics, and robotics',
      'Hands-on guided projects that turn ideas into working prototypes',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'Expand Student Opportunities',
    summary:
      'Broaden access to practical experimentation through deeper project experiences, interactive workshops, and school collaborations.',
    focusAreas: [
      'Expanded multi-disciplinary project libraries across IoT, automation, and AI',
      'Collaborative school partnerships and on-campus technology sessions',
      'Focused hands-on workshops and student showcase opportunities',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Grow a Wider Innovation Ecosystem',
    summary:
      'Aspire toward a connected community where curious young learners across regions can learn, build, and share their creations together.',
    focusAreas: [
      'Connected digital learning tools and structured project guidance',
      'Student-led technology clubs and collaborative innovation challenges',
      'Broader STEM innovation experiences empowering future creators',
    ],
  },
];
