export interface ProgressionPillar {
  step: string;
  label: string;
  description: string;
}

export interface StudentTechCardItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  path: string;
  icon: 'monitor' | 'code' | 'globe' | 'network' | 'cpu' | 'bot' | 'wifi' | 'sparkles' | 'layers';
}

export interface LearningProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface BenefitCardItem {
  title: string;
  description: string;
}

export interface ParentEcosystemItem {
  id: string;
  name: string;
  focus: string;
  summary: string;
  path: string;
}

export interface ParentFaqItem {
  question: string;
  answer: string;
}

export const STUDENT_PROGRESSION_STEPS: ProgressionPillar[] = [
  {
    step: '01',
    label: 'Use',
    description: 'Start from the apps, devices, and smart tools you already interact with every day.',
  },
  {
    step: '02',
    label: 'Explore',
    description: 'Look beneath the screen to see how code, networks, sensors, and circuits respond.',
  },
  {
    step: '03',
    label: 'Understand',
    description: 'Grasp the clear logic and engineering principles powering modern systems.',
  },
  {
    step: '04',
    label: 'Build',
    description: 'Write real programs, wire safe low-voltage circuits, and assemble working prototypes.',
  },
  {
    step: '05',
    label: 'Innovate',
    description: 'Combine ideas across software and hardware to design creative solutions of your own.',
  },
];

export const STUDENT_TECH_CARDS: StudentTechCardItem[] = [
  {
    id: 'computer-fundamentals',
    title: 'Computer Fundamentals',
    category: 'Digital Foundations',
    summary: 'Discover how hardware, operating systems, files, and everyday devices actually work.',
    path: '/programs/computer-fundamentals',
    icon: 'monitor',
  },
  {
    id: 'coding-programming',
    title: 'Coding & Programming',
    category: 'Logic & Python',
    summary: 'Turn ideas into working Python programs, interactive games, and problem-solving code.',
    path: '/programs/coding',
    icon: 'code',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Frontend Creation',
    summary: 'Design and build your own responsive websites and browser tools with HTML, CSS, and JS.',
    path: '/programs/web-development',
    icon: 'globe',
  },
  {
    id: 'networking',
    title: 'Networking',
    category: 'Connected World',
    summary: 'Explore how routers, IP addresses, servers, and the internet move information safely.',
    path: '/programs/networking',
    icon: 'network',
  },
  {
    id: 'electronics',
    title: 'Electronics',
    category: 'Circuits & Sensors',
    summary: 'Experiment with safe breadboards, LEDs, buzzers, resistors, and microcontroller inputs.',
    path: '/programs/electronics',
    icon: 'cpu',
  },
  {
    id: 'robotics',
    title: 'Robotics',
    category: 'Autonomous Motion',
    summary: 'Assemble wheeled rovers, wire motors and distance sensors, and program smart movement.',
    path: '/programs/robotics',
    icon: 'bot',
  },
  {
    id: 'iot',
    title: 'Internet of Things',
    category: 'Smart Systems',
    summary: 'Connect environmental sensors with automation concepts for smart irrigation and spaces.',
    path: '/programs/electronics',
    icon: 'wifi',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'Intelligent Tech',
    summary: 'Learn how AI recognizes patterns from data and how to think responsibly about AI tools.',
    path: '/programs/artificial-intelligence',
    icon: 'sparkles',
  },
  {
    id: 'innovation-projects',
    title: 'Innovation Projects',
    category: 'Applied Creation',
    summary: 'Bring software, sensors, and creativity together to design and present original prototypes.',
    path: '/programs/innovation-projects',
    icon: 'layers',
  },
];

export const STUDENT_LEARNING_STEPS: LearningProcessStep[] = [
  {
    number: '01',
    title: 'Understand the Concept',
    description: 'Learn the core logic, circuit principle, or computing idea clearly without memorization.',
  },
  {
    number: '02',
    title: 'Explore the Technology',
    description: 'Inspect how sensors, code blocks, web elements, or motors behave in real life.',
  },
  {
    number: '03',
    title: 'Practice the Skills',
    description: 'Work through guided coding exercises, wiring tasks, and structured mini challenges.',
  },
  {
    number: '04',
    title: 'Build a Project',
    description: 'Connect your new knowledge into a working website, Python tool, circuit, or robot.',
  },
  {
    number: '05',
    title: 'Test Your Idea',
    description: 'Run live tests, see what behaves unexpectedly, and debug with calm curiosity.',
  },
  {
    number: '06',
    title: 'Improve Your Creation',
    description: 'Refine your logic, add thoughtful features, and explain how your project works.',
  },
];

export const STUDENT_BENEFITS: BenefitCardItem[] = [
  {
    title: 'Technology Understanding',
    description: 'Move beyond pressing buttons to truly knowing how digital and electronic systems operate.',
  },
  {
    title: 'Logical Thinking',
    description: 'Break tricky problems into clear, step-by-step instructions that computers and circuits follow.',
  },
  {
    title: 'Creativity',
    description: 'Use code, web design, and hardware sensors as creative tools to express original ideas.',
  },
  {
    title: 'Problem Solving',
    description: 'Treat bugs and loose wires as clues—building patience and methodical troubleshooting skills.',
  },
  {
    title: 'Practical Experience',
    description: 'Spend meaningful time actively experimenting instead of only reading static diagrams.',
  },
  {
    title: 'Project Building',
    description: 'Experience the satisfaction of planning, assembling, and demonstrating working prototypes.',
  },
  {
    title: 'Confidence in Exploring Technology',
    description: 'Feel comfortable picking up unfamiliar software, tools, or circuits and figuring them out.',
  },
  {
    title: 'Future Technology Awareness',
    description: 'Build grounded familiarity with coding, IoT, robotics, and AI shaping the world ahead.',
  },
];

export const PARENT_SPECTRUM_STAGES = [
  {
    stage: 'Stage 01',
    title: 'Consuming Technology',
    description:
      'Most students already spend hours scrolling apps, watching videos, and playing games—interacting only with polished surface screens.',
  },
  {
    stage: 'Stage 02',
    title: 'Understanding Technology',
    description:
      'Guided exploration reveals the logic, hardware, networks, and sensors operating quietly behind everyday modern devices.',
  },
  {
    stage: 'Stage 03',
    title: 'Creating Technology',
    description:
      'Hands-on projects invite students to design, code, wire, test, and explain functional solutions of their own.',
  },
];

export const PARENT_EDUCATIONAL_VALUES: string[] = [
  'Logical thinking',
  'Problem solving',
  'Creativity',
  'Experimentation',
  'Digital understanding',
  'Practical learning',
  'Curiosity',
];

export const PARENT_ECOSYSTEM_ITEMS: ParentEcosystemItem[] = [
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    focus: 'Foundational Literacy',
    summary: 'Computer systems, operating essentials, structured workflows, and responsible digital habits.',
    path: '/programs/computer-fundamentals',
  },
  {
    id: 'coding',
    name: 'Coding',
    focus: 'Computational Thinking',
    summary: 'Step-by-step algorithmic reasoning, conditions, loops, and structured problem solving.',
    path: '/programs/coding',
  },
  {
    id: 'python',
    name: 'Python',
    focus: 'Text-Based Programming',
    summary: 'Readable, widely used programming syntax for building calculators, quizzes, and utilities.',
    path: '/programs/coding',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    focus: 'Digital Creation',
    summary: 'Building clean, responsive web pages and interactive browser projects with HTML, CSS, and JavaScript.',
    path: '/programs/web-development',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    focus: 'Safe Low-Voltage Circuits',
    summary: 'Breadboards, LEDs, resistors, sensors, and microcontroller basics explored safely.',
    path: '/programs/electronics',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    focus: 'Motion & Control',
    summary: 'Chassis assembly, DC motors, motor drivers, distance sensors, and programmed navigation.',
    path: '/programs/robotics',
  },
  {
    id: 'iot',
    name: 'IoT',
    focus: 'Connected Automation',
    summary: 'Environmental sensing and smart automation prototypes like rain alerts and smart irrigation.',
    path: '/programs/electronics',
  },
  {
    id: 'ai',
    name: 'AI',
    focus: 'Emerging Tech Awareness',
    summary: 'Age-appropriate foundations in data, pattern recognition, and thoughtful, ethical AI usage.',
    path: '/programs/artificial-intelligence',
  },
  {
    id: 'innovation-projects',
    name: 'Innovation Projects',
    focus: 'Applied Synthesis',
    summary: 'Guided multi-step prototypes combining code, design thinking, and clear demonstrations.',
    path: '/programs/innovation-projects',
  },
];

export const PARENT_PROJECT_EXPLORATION_AREAS: string[] = [
  'Concepts',
  'Design',
  'Logic',
  'Components',
  'Programming',
  'Testing',
  'Problem solving',
];

export const PARENT_EXPECTATIONS: BenefitCardItem[] = [
  {
    title: 'Structured Technology Exploration',
    description:
      'A clear pathway from core computing literacy toward coding, web creation, electronics, robotics, and AI awareness.',
  },
  {
    title: 'Age-Appropriate Learning',
    description:
      'Concepts and activities scaled thoughtfully across middle school and senior secondary grades at each learner’s pace.',
  },
  {
    title: 'Practical Activities',
    description:
      'Guided hands-on exercises that reinforce conceptual understanding instead of rote textbook memorization.',
  },
  {
    title: 'Project-Based Experience',
    description:
      'Tangible software, sensor, and robotics prototypes that students can test, troubleshoot, and explain.',
  },
  {
    title: 'Skill Development',
    description:
      'Consistent practice in structured reasoning, debugging patience, clear communication, and digital fluency.',
  },
  {
    title: 'Creativity and Curiosity',
    description:
      'An encouraging environment where asking questions, experimenting safely, and iterating on ideas are celebrated.',
  },
];

export const PARENT_FAQS: ParentFaqItem[] = [
  {
    question: 'What is Swarnim Inotecs?',
    answer:
      'Swarnim Inotecs is a practical technology education initiative designed for students in Classes 6–12. We help learners explore computer fundamentals, coding, web development, networking, electronics, robotics, IoT, artificial intelligence awareness, and hands-on projects.',
  },
  {
    question: 'Which classes can students join?',
    answer:
      'Programs and learning pathways are designed for students from Class 6 through Class 12. Students do not all move at the exact same pace—starting topics are discussed according to the child’s grade, curiosity, and readiness.',
  },
  {
    question: 'Does a student need prior coding experience?',
    answer:
      'No prior coding or electronics experience is required. Beginners start with foundational concepts and guided step-by-step practice so they can build comfort naturally.',
  },
  {
    question: 'What subjects are taught?',
    answer:
      'Students can explore Computer Fundamentals, Programming & Coding (including Python), Web Development, Networking, Electronics, Robotics, Internet of Things (IoT), Artificial Intelligence Awareness, and Innovation Projects.',
  },
  {
    question: 'How does project-based learning work?',
    answer:
      'Each topic follows a concept-first rhythm: understand the core principle, explore the tools or components, practice step by step, build a working prototype, test how it responds, and refine the solution.',
  },
  {
    question: 'What types of projects can students build?',
    answer:
      'Depending on their grade and chosen track, students explore software and hardware builds such as Python mini projects, personal websites, rain detection circuits, smart irrigation concepts, robot cars, obstacle avoiding robots, smart home models, and supervised educational sensor prototypes.',
  },
  {
    question: 'How can parents understand the program?',
    answer:
      'Parents can browse our full Programs overview (/programs), review the Class 6–12 Learning Journey (/learning-journey), inspect student project examples (/projects), or request an introductory demo to discuss the learning approach directly.',
  },
  {
    question: 'Can parents request a demo?',
    answer:
      'Yes. Parents and guardians can use the Free Demo Request page (/book-demo) to share their child’s class, interests, and preferred day and time so availability can be discussed.',
  },
  {
    question: 'How can parents submit an inquiry?',
    answer:
      'Families can submit an enrollment inquiry anytime through the Enrollment Inquiry page (/enroll) with student class details, program interests, and any questions they would like addressed.',
  },
  {
    question: 'Are online and offline learning options available?',
    answer:
      'Swarnim Inotecs explores both online guided formats and offline hands-on learning options depending on the program area and local availability. You can indicate your preferred mode when submitting a demo request or enrollment inquiry so options can be clarified.',
  },
];

export const ENROLLMENT_CLASS_OPTIONS: string[] = [
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Other',
];

export const ENROLLMENT_PROGRAM_OPTIONS: string[] = [
  'Computer Fundamentals',
  'Coding & Programming',
  'Python',
  'Web Development',
  'Networking',
  'Electronics',
  'Robotics',
  'IoT',
  'Artificial Intelligence',
  'Innovation Projects',
  'Multiple Programs',
  'Not Sure Yet',
];

export const LEARNING_MODE_OPTIONS: string[] = ['Online', 'Offline', 'Not Sure'];

export const DEMO_BENEFITS: BenefitCardItem[] = [
  {
    title: 'Introduction to the Learning Approach',
    description:
      'See how Swarnim Inotecs introduces technology through concept-first explanations and practical experimentation.',
  },
  {
    title: 'Technology Program Overview',
    description:
      'Walk through the available domains across coding, web development, electronics, robotics, IoT, and AI awareness.',
  },
  {
    title: 'Example Projects',
    description:
      'Preview representative software and hardware projects students explore as they progress from beginners to builders.',
  },
  {
    title: 'Suitable Learning Pathways',
    description:
      'Discuss which starting area fits the student’s current class, prior familiarity, and curiosity.',
  },
  {
    title: 'Student Interests',
    description:
      'Give the student a relaxed opportunity to express what excites them—whether games, websites, circuits, or robots.',
  },
  {
    title: 'Parent Questions',
    description:
      'Ask open questions about learning modes, progression, beginner readiness, and next steps without pressure.',
  },
];

export const DEMO_PROGRAM_OPTIONS: string[] = [
  'Coding',
  'Python',
  'Web Development',
  'Robotics',
  'Electronics',
  'IoT',
  'AI',
  'Innovation Projects',
  'General Technology Exploration',
];

export const DEMO_DAY_OPTIONS: string[] = ['Flexible', 'Weekday', 'Weekend'];

export const DEMO_TIME_OPTIONS: string[] = ['Morning', 'Afternoon', 'Evening', 'Flexible'];
