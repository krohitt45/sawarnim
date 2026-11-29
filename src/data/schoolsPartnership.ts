export interface SchoolBenefitItem {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  linkPath: string;
  icon: 'code' | 'bot' | 'cpu' | 'brain' | 'layers' | 'lightbulb';
}

export interface SchoolEcosystemItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  programPath: string;
}

export interface SchoolProjectPreviewItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  route: string;
  image: string;
  imageAlt: string;
  safetyDisclaimer?: string;
}

export interface SchoolProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface CollaborationOpportunity {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  path: string;
}

export interface SchoolFaqItem {
  question: string;
  answer: string;
}

export interface SchoolProgramCategoryDetail {
  id: string;
  number: string;
  name: string;
  category: string;
  whatStudentsExplore: string;
  importantConcepts: string[];
  exampleActivities: string[];
  suitableProgression: string;
  exampleProjects: string[];
  programPath: string;
  programLabel: string;
}

export interface RoboticsLabArea {
  title: string;
  description: string;
}

export interface SchoolWorkshopConcept {
  id: string;
  number: string;
  topic: string;
  summary: string;
  whatStudentsExplore: string[];
  exampleActivity: string;
  suitableLevel: string;
  relatedProgramPath: string;
}

export interface PartnershipModelApproach {
  number: string;
  title: string;
  summary: string;
  description: string;
  suitableFor: string[];
}

export const SCHOOL_BENEFITS: SchoolBenefitItem[] = [
  {
    id: 'coding-thinking',
    title: 'Coding & Computational Thinking',
    description:
      'Develop structured reasoning, logic, and problem decomposition as students move from foundational concepts to writing real programs.',
    linkLabel: 'Explore Coding Program',
    linkPath: '/programs/coding',
    icon: 'code',
  },
  {
    id: 'robotics-automation',
    title: 'Robotics & Automation',
    description:
      'Connect software logic to physical motion through motors, sensors, and programmable robot prototypes.',
    linkLabel: 'Explore Robotics Program',
    linkPath: '/programs/robotics',
    icon: 'bot',
  },
  {
    id: 'electronics-iot',
    title: 'Electronics & IoT',
    description:
      'Introduce circuits, microcontrollers, and environmental sensors so learners understand how everyday smart devices work.',
    linkLabel: 'Explore Electronics & IoT',
    linkPath: '/programs/electronics',
    icon: 'cpu',
  },
  {
    id: 'ai-awareness',
    title: 'Artificial Intelligence Awareness',
    description:
      'Help students explore how AI models recognize patterns, how data shapes outputs, and how to use AI responsibly.',
    linkLabel: 'Explore AI Program',
    linkPath: '/programs/artificial-intelligence',
    icon: 'brain',
  },
  {
    id: 'real-world-projects',
    title: 'Real-World Project Learning',
    description:
      'Reinforce classroom theory through practical builds that encourage testing, troubleshooting, and clear explanations.',
    linkLabel: 'Browse Student Projects',
    linkPath: '/projects',
    icon: 'layers',
  },
  {
    id: 'creativity-problem-solving',
    title: 'Creativity & Problem Solving',
    description:
      'Build lasting analytical curiosity, teamwork, and confidence by inviting students to design solutions to everyday questions.',
    linkLabel: 'Explore Innovation Track',
    linkPath: '/programs/innovation-projects',
    icon: 'lightbulb',
  },
];

export const SCHOOL_ECOSYSTEM_ITEMS: SchoolEcosystemItem[] = [
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    category: 'Digital Foundations',
    summary: 'Systems, operating basics, digital literacy, and responsible computing workflows.',
    programPath: '/programs/computer-fundamentals',
  },
  {
    id: 'programming-coding',
    name: 'Programming & Coding',
    category: 'Logic & Python',
    summary: 'Algorithmic thinking, Python programming, and interactive software utilities.',
    programPath: '/programs/coding',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Frontend Creation',
    summary: 'Semantic HTML, responsive CSS design, and JavaScript browser interactivity.',
    programPath: '/programs/web-development',
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'Connected Systems',
    summary: 'How local networks, protocols, and the modern internet move information safely.',
    programPath: '/programs/networking',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    category: 'Circuits & Sensors',
    summary: 'Safe low-voltage breadboard circuits, inputs, outputs, and controller logic.',
    programPath: '/programs/electronics',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    category: 'Motion & Control',
    summary: 'Chassis assembly, motor drivers, distance sensing, and autonomous navigation.',
    programPath: '/programs/robotics',
  },
  {
    id: 'iot',
    name: 'Internet of Things',
    category: 'Smart Systems',
    summary: 'Sensor-driven environmental monitoring and connected automation prototypes.',
    programPath: '/programs/electronics',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'Emerging Tech',
    summary: 'Foundational AI literacy, data reasoning, and thoughtful real-world applications.',
    programPath: '/programs/artificial-intelligence',
  },
  {
    id: 'innovation-projects',
    name: 'Innovation Projects',
    category: 'Applied Creation',
    summary: 'Multi-disciplinary student prototypes combining code, hardware, and design.',
    programPath: '/programs/innovation-projects',
  },
];

export const SCHOOL_PROJECT_CARDS: SchoolProjectPreviewItem[] = [
  {
    slug: 'rain-detection',
    name: 'Rain Detection System',
    category: 'Electronics · IoT · Automation',
    description:
      'An educational moisture-sensing circuit demonstrating how water droplets become signals that trigger visual or audible responses.',
    route: '/projects/rain-detection',
    image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
    imageAlt: 'Educational Rain Detection System with rain sensor plate and microcontroller circuit',
  },
  {
    slug: 'fire-detection',
    name: 'Fire Detection Prototype',
    category: 'Electronics · Sensors · Automation',
    description:
      'A supervised classroom prototype introducing infrared detection thresholds and automated LED/buzzer alerting logic.',
    route: '/projects/fire-detection',
    image: '/src/assets/images/project_fire_detection_1795881428966.jpg',
    imageAlt: 'Educational Fire Detection prototype with sensor module, breadboard, LED, and piezo buzzer',
    safetyDisclaimer:
      'Educational learning prototype only — not a certified fire safety or alarm device.',
  },
  {
    slug: 'obstacle-avoiding-robot',
    name: 'Obstacle Avoiding Robot',
    category: 'Robotics · Coding · Electronics',
    description:
      'An autonomous wheeled rover using distance sensing and conditional code to detect barriers and steer smoothly around them.',
    route: '/projects/obstacle-avoiding-robot',
    image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    imageAlt: 'Autonomous Obstacle Avoiding Robot rover prototype with ultrasonic distance sensor',
  },
  {
    slug: 'smart-irrigation',
    name: 'Smart Irrigation System',
    category: 'IoT · Electronics · Automation',
    description:
      'A sustainability-focused prototype exploring soil moisture measurement and automated watering indicator concepts.',
    route: '/projects/smart-irrigation',
    image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
    imageAlt: 'Smart Irrigation educational prototype with potted plant and soil moisture probe',
  },
  {
    slug: 'robot-car',
    name: 'Robot Car',
    category: 'Robotics · Electronics · Coding',
    description:
      'A foundational mobile robotics build combining mechanical chassis assembly, motor drivers, and programmable movement.',
    route: '/projects/robot-car',
    image: '/src/assets/images/project_robot_car_1795888296046.jpg',
    imageAlt: 'Four-wheel educational Robot Car with acrylic chassis, DC motors, and controller board',
  },
  {
    slug: 'smart-home',
    name: 'Smart Home Automation',
    category: 'IoT · Electronics · Automation',
    description:
      'A safe low-voltage model exploring motion detection, automatic room lighting, and temperature monitoring concepts.',
    route: '/projects/smart-home',
    image: '/src/assets/images/project_smart_home_1795888296670.jpg',
    imageAlt: 'Miniature architectural Smart Home Automation model with low-voltage LEDs and sensors',
  },
];

export const SCHOOL_LEARNING_PROCESS: SchoolProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Spark curiosity by observing how everyday technology works.',
  },
  {
    number: '02',
    title: 'Understand',
    description: 'Learn the core logic, circuit, or computing principle clearly.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Sketch system steps, layouts, and wiring plans before building.',
  },
  {
    number: '04',
    title: 'Build',
    description: 'Assemble prototypes, write code, and connect inputs to outputs.',
  },
  {
    number: '05',
    title: 'Test',
    description: 'Run live trials and observe how the system behaves under real conditions.',
  },
  {
    number: '06',
    title: 'Improve',
    description: 'Troubleshoot issues, calibrate thresholds, and refine designs.',
  },
  {
    number: '07',
    title: 'Present',
    description: 'Explain the working project confidently to peers and teachers.',
  },
];

export const COLLABORATION_OPPORTUNITIES: CollaborationOpportunity[] = [
  {
    id: 'tech-programs',
    label: 'Option A',
    title: 'School Technology Programs',
    description:
      'Explore structured, age-appropriate practical technology learning pathways across coding, web, networking, electronics, robotics, and AI.',
    highlights: [
      'Designed for progressive learning across Classes 6–12',
      'Aligned around concepts, guided practice, and projects',
    ],
    ctaLabel: 'Explore Programs',
    path: '/schools/technology-programs',
  },
  {
    id: 'robotics-lab',
    label: 'Option B',
    title: 'Robotics & Innovation Activities',
    description:
      'Discuss a hands-on robotics, electronics, and innovation lab concept where students experiment with sensors, microcontrollers, and prototypes.',
    highlights: [
      'Explore circuits, sensors, robotics, and IoT concepts',
      'Adaptable concept discussed according to school space and goals',
    ],
    ctaLabel: 'Explore Robotics Lab',
    path: '/schools/robotics-lab',
  },
  {
    id: 'workshops',
    label: 'Option C',
    title: 'Technology Workshops',
    description:
      'Introduce students to emerging technology themes through engaging, activity-led exploration sessions and guided mini prototypes.',
    highlights: [
      'Covers coding, robotics, electronics, IoT, AI awareness & innovation',
      'Suitable for school tech days, clubs, or exploratory introductions',
    ],
    ctaLabel: 'Explore Workshops',
    path: '/schools/workshops',
  },
  {
    id: 'institutional-collaboration',
    label: 'Option D',
    title: 'Long-Term Institutional Collaboration',
    description:
      'Work with our team to discuss a tailored technology education approach matched to your school’s facilities, student groups, and academic vision.',
    highlights: [
      'Collaborative requirement discovery before finalizing scope',
      'Flexible discussion across delivery format, schedule, and focus areas',
    ],
    ctaLabel: 'Discuss Partnership',
    path: '/schools/partnership-model',
  },
];

export const WHO_CAN_COLLABORATE: { title: string; detail: string }[] = [
  {
    title: 'Schools',
    detail: 'Primary, middle, and senior secondary schools exploring practical STEM and computing.',
  },
  {
    title: 'Educational Institutions',
    detail: 'Multi-campus trusts, academies, and learning centers planning modern tech initiatives.',
  },
  {
    title: 'Academic Management Teams',
    detail: 'Principals, directors, and curriculum leads evaluating progressive Class 6–12 pathways.',
  },
  {
    title: 'School Administrators',
    detail: 'Operations and leadership teams planning structured programs or campus workshops.',
  },
  {
    title: 'Computer Science Departments',
    detail: 'Faculty looking to complement theoretical CS topics with hands-on software and hardware.',
  },
  {
    title: 'STEM & Innovation Coordinators',
    detail: 'Educators organizing innovation clubs, tinkering activities, and student showcases.',
  },
];

export const PARTNERSHIP_WORKFLOW_STEPS: SchoolProcessStep[] = [
  {
    number: '01',
    title: 'Initial Discussion',
    description:
      'Share your school’s context and areas of interest through an introductory conversation.',
  },
  {
    number: '02',
    title: 'Understand School Requirements',
    description:
      'Review student grade levels, existing computer facilities, available time, and institutional goals.',
  },
  {
    number: '03',
    title: 'Explore Suitable Programs',
    description:
      'Identify relevant technology themes, workshops, or project tracks suited to your learners.',
  },
  {
    number: '04',
    title: 'Discuss Implementation',
    description:
      'Collaboratively evaluate delivery mode, coordination responsibilities, and practical logistics.',
  },
  {
    number: '05',
    title: 'Plan Next Steps',
    description:
      'Agree on a clear, transparent mutual roadmap only after all scope details are confirmed.',
  },
];

export const SCHOOL_MAIN_FAQS: SchoolFaqItem[] = [
  {
    question: 'What is Swarnim Inotecs?',
    answer:
      'Swarnim Inotecs is a technology education initiative focused on helping school students in Classes 6–12 explore coding, web development, networking, electronics, IoT, robotics, artificial intelligence, and practical real-world projects.',
  },
  {
    question: 'Which classes can participate?',
    answer:
      'Our learning progression is designed for students from Class 6 through Class 12, with concepts and project complexity adapted to match each age group’s curiosity and foundational readiness.',
  },
  {
    question: 'What technology subjects are covered?',
    answer:
      'Schools can explore Computer Fundamentals, Programming & Coding, Web Development, Networking, Electronics, Robotics, Internet of Things (IoT), Artificial Intelligence Awareness, and Innovation Projects.',
  },
  {
    question: 'Are programs suitable for beginners?',
    answer:
      'Yes. Every area starts from clear conceptual fundamentals so students with no prior coding or electronics background can build confidence step by step.',
  },
  {
    question: 'Can schools explore robotics and electronics activities?',
    answer:
      'Yes. Schools can discuss introductory electronics, sensor prototypes, robotics explorations, or a broader robotics and innovation lab concept tailored to their institutional goals.',
  },
  {
    question: 'Can a school request a customized discussion?',
    answer:
      'Absolutely. Every institution has unique facilities, schedules, and student priorities. School management can request an introductory consultation to discuss suitable options before any commitment.',
  },
  {
    question: 'How can school management contact Swarnim Inotecs?',
    answer:
      'Principals, directors, academic coordinators, and STEM leads can use the School Partnership Inquiry page (/schools/contact) to organize their requirements and start a conversation.',
  },
  {
    question: 'Are programs available online or offline?',
    answer:
      'Both online guided formats and offline hands-on approaches can be explored depending on the technology topics chosen, school infrastructure, and location—final delivery arrangements are discussed and confirmed individually.',
  },
];

export const SCHOOL_TECHNOLOGY_PROGRAMS_LIST: SchoolProgramCategoryDetail[] = [
  {
    id: 'computer-fundamentals',
    number: '01',
    name: 'Computer Fundamentals',
    category: 'Digital Foundations',
    whatStudentsExplore:
      'How computer systems operate beneath everyday interfaces—hardware architecture, file organization, operating systems, and responsible digital habits.',
    importantConcepts: [
      'Input, processing, storage, and output systems',
      'Operating systems and structured file workflows',
      'Digital safety and responsible technology usage',
    ],
    exampleActivities: [
      'Hardware component mapping exercises',
      'Structured productivity and documentation tasks',
    ],
    suitableProgression: 'Ideal starting foundation for Classes 6–7',
    exampleProjects: ['Interactive Digital Guide', 'System Architecture Presentation'],
    programPath: '/programs/computer-fundamentals',
    programLabel: 'View Computer Fundamentals Program',
  },
  {
    id: 'programming-coding',
    number: '02',
    name: 'Programming & Coding',
    category: 'Computational Thinking',
    whatStudentsExplore:
      'Breaking real problems into logical steps and building interactive applications using beginner-friendly programming languages such as Python.',
    importantConcepts: [
      'Variables, data types, and expressions',
      'Conditionals, loops, and modular functions',
      'Algorithmic debugging and structured logic',
    ],
    exampleActivities: [
      'Flowchart-to-code logic challenges',
      'Interactive terminal quizzes and logic games',
    ],
    suitableProgression: 'Progresses smoothly across Classes 6–12',
    exampleProjects: ['Python Mini Projects', 'Interactive Quiz & Utility Tools'],
    programPath: '/programs/coding',
    programLabel: 'View Coding Program',
  },
  {
    id: 'web-development',
    number: '03',
    name: 'Web Development',
    category: 'Digital Product Creation',
    whatStudentsExplore:
      'Designing and coding responsive, interactive web pages from scratch to understand how modern websites and browser apps are built.',
    importantConcepts: [
      'Semantic HTML structure and accessibility',
      'Modern CSS grids, typography, and responsive layouts',
      'Event-driven JavaScript interactivity',
    ],
    exampleActivities: [
      'Wireframing and responsive page layout sprints',
      'Building interactive browser calculators and profiles',
    ],
    suitableProgression: 'Well suited for Classes 7–12',
    exampleProjects: ['Student Portfolio Site', 'Interactive Web Applications'],
    programPath: '/programs/web-development',
    programLabel: 'View Web Development Program',
  },
  {
    id: 'networking',
    number: '04',
    name: 'Networking',
    category: 'Connected Systems',
    whatStudentsExplore:
      'How computers, servers, routers, and everyday devices exchange information reliably and safely across local networks and the internet.',
    importantConcepts: [
      'IP addressing, packets, and client–server models',
      'How websites load across DNS and HTTP',
      'Foundational cybersecurity and safe network practices',
    ],
    exampleActivities: [
      'Visual packet-routing classroom simulations',
      'Mapping home and school network topologies',
    ],
    suitableProgression: 'Recommended for Classes 8–12',
    exampleProjects: ['Network Topology Model', 'Web Request Flow Explainer'],
    programPath: '/programs/networking',
    programLabel: 'View Networking Program',
  },
  {
    id: 'electronics',
    number: '05',
    name: 'Electronics',
    category: 'Circuits & Hardware',
    whatStudentsExplore:
      'Safe low-voltage circuits, breadboard prototyping, electronic components, and how microcontrollers turn electrical signals into actions.',
    importantConcepts: [
      'Voltage, current, resistance, and safe circuit paths',
      'LEDs, resistors, buzzers, switches, and breadboards',
      'Analog and digital sensor inputs with controllers',
    ],
    exampleActivities: [
      'Solderless breadboard LED and buzzer experiments',
      'Calibrating light, rain, and threshold sensors',
    ],
    suitableProgression: 'Engaging hands-on bridge for Classes 7–12',
    exampleProjects: ['Rain Detection System', 'Fire Detection Prototype (Educational)'],
    programPath: '/programs/electronics',
    programLabel: 'View Electronics Program',
  },
  {
    id: 'robotics',
    number: '06',
    name: 'Robotics',
    category: 'Mechanics & Autonomy',
    whatStudentsExplore:
      'Combining mechanical chassis assembly, DC motors, motor drivers, distance sensors, and programming logic to create moving, responsive machines.',
    importantConcepts: [
      'Mechanical assembly, torque, and balance',
      'Motor drivers, directional control, and speed modulation',
      'Sense–decide–act autonomous navigation loops',
    ],
    exampleActivities: [
      'Guided wheeled robot assembly and path calibration',
      'Tabletop obstacle-navigation logic challenges',
    ],
    suitableProgression: 'Structured progression across Classes 7–12',
    exampleProjects: ['Robot Car', 'Obstacle Avoiding Robot'],
    programPath: '/programs/robotics',
    programLabel: 'View Robotics Program',
  },
  {
    id: 'iot',
    number: '07',
    name: 'Internet of Things',
    category: 'Connected Automation',
    whatStudentsExplore:
      'How environmental sensors, controllers, and automated responses come together in smart agriculture, weather monitoring, and smart room prototypes.',
    importantConcepts: [
      'Continuous environmental sensing and data thresholds',
      'Automated feedback loops and relay switching concepts',
      'Systems thinking across sensors, logic, and connected outputs',
    ],
    exampleActivities: [
      'Soil moisture threshold measurement trials',
      'Low-voltage smart room lighting automation models',
    ],
    suitableProgression: 'Ideal for Classes 8–12',
    exampleProjects: ['Smart Irrigation System', 'Smart Home Automation'],
    programPath: '/programs/electronics',
    programLabel: 'View Electronics & IoT Program',
  },
  {
    id: 'artificial-intelligence',
    number: '08',
    name: 'Artificial Intelligence',
    category: 'Data & Emerging Tech',
    whatStudentsExplore:
      'Understanding what AI really is, how machine learning recognizes patterns from data, and how to think critically and ethically about intelligent systems.',
    importantConcepts: [
      'Data collection, pattern recognition, and decision logic',
      'Difference between rule-based programs and trained models',
      'Responsible, transparent, and human-centered AI usage',
    ],
    exampleActivities: [
      'Interactive pattern-classification classroom experiments',
      'Evaluating real-world AI use cases and limitations',
    ],
    suitableProgression: 'Adapted thoughtfully for Classes 8–12',
    exampleProjects: ['Pattern Classification Explorer', 'AI Concept Showcase'],
    programPath: '/programs/artificial-intelligence',
    programLabel: 'View AI Program',
  },
  {
    id: 'innovation-projects',
    number: '09',
    name: 'Innovation Projects',
    category: 'Cross-Disciplinary Creation',
    whatStudentsExplore:
      'Defining original everyday problems, designing prototypes across code and hardware, iterating through tests, and presenting solutions confidently.',
    importantConcepts: [
      'Design thinking and user-centered problem framing',
      'Integrating software logic with physical sensors or web UIs',
      'Documentation, iterative refinement, and clear demos',
    ],
    exampleActivities: [
      'Problem-spotting brainstorms and rapid prototyping',
      'School exhibition demonstrations and peer reviews',
    ],
    suitableProgression: 'Capstone culmination for Classes 8–12',
    exampleProjects: ['Smart Campus Concepts', 'Student Innovation Prototypes'],
    programPath: '/programs/innovation-projects',
    programLabel: 'View Innovation Projects Program',
  },
];

export const ROBOTICS_LAB_LEARNING_AREAS: RoboticsLabArea[] = [
  {
    title: 'Electronics Fundamentals',
    description:
      'Safe low-voltage circuits, breadboard organization, polarity awareness, LEDs, resistors, and clean wiring habits.',
  },
  {
    title: 'Sensors & Components',
    description:
      'Exploring rain, distance, motion, light, temperature, and soil moisture sensors as bridges to the physical world.',
  },
  {
    title: 'Robotics',
    description:
      'Mechanical chassis construction, geared DC motors, motor driver control, and coordinated wheeled motion.',
  },
  {
    title: 'Microcontrollers',
    description:
      'Understanding how compact programmable controller boards read sensor inputs and coordinate outputs reliably.',
  },
  {
    title: 'IoT',
    description:
      'Connecting environmental measurements with automated responses to model smart gardens and responsive spaces.',
  },
  {
    title: 'Automation',
    description:
      'Designing threshold-driven behaviors where systems observe conditions and act thoughtfully without manual switches.',
  },
  {
    title: 'Programming',
    description:
      'Translating logical steps into clean conditional statements, loops, and modular functions that drive hardware.',
  },
];

export const ROBOTICS_LAB_PROCESS: SchoolProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Grasp the electrical, mechanical, or sensing principle behind the challenge.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Plan component placement, pin maps, and logical flow before wiring.',
  },
  {
    number: '03',
    title: 'Assemble',
    description: 'Mount mechanical parts and build tidy low-voltage breadboard circuits.',
  },
  {
    number: '04',
    title: 'Program',
    description: 'Write readable code to interpret sensor inputs and coordinate responses.',
  },
  {
    number: '05',
    title: 'Test',
    description: 'Run structured trials to observe real-world sensor behavior and motion.',
  },
  {
    number: '06',
    title: 'Improve',
    description: 'Calibrate sensitivity, refine logic, and share lessons learned.',
  },
];

export const ROBOTICS_LAB_ENVIRONMENT: { title: string; description: string }[] = [
  {
    title: 'Collaborative Workstations',
    description:
      'Organized student tables designed for small teams to sketch diagrams, code on laptops, and assemble prototypes together.',
  },
  {
    title: 'Basic Electronics Exploration',
    description:
      'Dedicated low-voltage prototyping space where learners build confidence with breadboards, sensors, and circuit debugging.',
  },
  {
    title: 'Robotics Experiments',
    description:
      'Clear floor or tabletop testing areas where students calibrate turns, measure obstacle distances, and verify movement.',
  },
  {
    title: 'Project Building Zones',
    description:
      'Structured space for iterative prototypes spanning weather alerts, smart irrigation, and autonomous navigation.',
  },
  {
    title: 'Collaborative Learning Culture',
    description:
      'An encouraging studio rhythm emphasizing teamwork, documentation, safety awareness, and peer demonstrations.',
  },
];

export const ROBOTICS_LAB_FAQS: SchoolFaqItem[] = [
  {
    question: 'Does Swarnim Inotecs already operate physical labs inside schools?',
    answer:
      'This page presents our Robotics & Innovation Lab concept for schools interested in exploring hands-on technology spaces. Scope, room readiness, and collaboration structure are discussed individually with each institution.',
  },
  {
    question: 'Do students need prior robotics or soldering experience?',
    answer:
      'No. Concepts are designed around safe, beginner-friendly low-voltage breadboards, modular sensors, and guided step-by-step assembly suitable for school learners.',
  },
  {
    question: 'Which classes can explore robotics and electronics lab activities?',
    answer:
      'Activities can be tailored across Classes 6–12—starting with simple visual circuits and guided rovers in middle school and growing into sensor-driven automation and IoT projects in senior classes.',
  },
  {
    question: 'Are specific equipment inventories or setup costs fixed in advance?',
    answer:
      'No. Because every school has different existing facilities, student numbers, and priorities, requirements and implementation scope are explored collaboratively rather than imposed as fixed packages.',
  },
  {
    question: 'Are prototypes like fire detection safe for classroom learning?',
    answer:
      'Classroom sensor prototypes are strictly educational demonstrations operated under supervision using safe low-voltage components and must never be treated as certified fire safety equipment.',
  },
];

export const SCHOOL_WORKSHOPS: SchoolWorkshopConcept[] = [
  {
    id: 'coding-exploration',
    number: '01',
    topic: 'Coding Exploration',
    summary:
      'An engaging introduction to programming logic, Python fundamentals, and interactive coding challenges.',
    whatStudentsExplore: [
      'How algorithms turn everyday decisions into clear code',
      'Variables, loops, conditionals, and debugging mindset',
      'Building a small interactive Python tool or logic game',
    ],
    exampleActivity: 'Code and test a customized Number Guessing or Quiz game in Python.',
    suitableLevel: 'Classes 6–10 (Beginner friendly)',
    relatedProgramPath: '/programs/coding',
  },
  {
    id: 'robotics-exploration',
    number: '02',
    topic: 'Robotics Exploration',
    summary:
      'Hands-on discovery of how motors, chassis, sensors, and programmed control make robots move and respond.',
    whatStudentsExplore: [
      'Core parts of a wheeled educational robot',
      'How motor drivers connect software commands to wheels',
      'Introduction to obstacle sensing and autonomous logic',
    ],
    exampleActivity: 'Explore motor movement logic and test distance-sensor obstacle responses.',
    suitableLevel: 'Classes 7–12',
    relatedProgramPath: '/programs/robotics',
  },
  {
    id: 'electronics-exploration',
    number: '03',
    topic: 'Electronics Exploration',
    summary:
      'Demystify everyday circuits through safe low-voltage breadboards, LEDs, buzzers, and responsive sensors.',
    whatStudentsExplore: [
      'How electrical circuits, polarity, and resistors work',
      'Building tidy solderless breadboard prototypes',
      'Connecting a sensor input to an instant output alert',
    ],
    exampleActivity: 'Assemble and test a guided Rain Detection alert circuit concept.',
    suitableLevel: 'Classes 7–12',
    relatedProgramPath: '/programs/electronics',
  },
  {
    id: 'iot-exploration',
    number: '04',
    topic: 'IoT Exploration',
    summary:
      'Explore how connected sensors gather environmental data and power thoughtful real-world automation.',
    whatStudentsExplore: [
      'How soil, light, motion, and temperature sensors read the world',
      'Threshold-based automation logic in everyday spaces',
      'Connecting sustainability challenges with smart sensing',
    ],
    exampleActivity: 'Experiment with soil moisture thresholds or smart lighting automation logic.',
    suitableLevel: 'Classes 8–12',
    relatedProgramPath: '/programs/electronics',
  },
  {
    id: 'ai-awareness',
    number: '05',
    topic: 'Artificial Intelligence Awareness',
    summary:
      'Clarify what AI actually does behind the scenes through interactive pattern activities and responsible usage discussions.',
    whatStudentsExplore: [
      'How rule-based software differs from machine learning patterns',
      'Why data quality matters in intelligent predictions',
      'Thinking critically, ethically, and safely about AI tools',
    ],
    exampleActivity: 'Participate in a guided pattern-recognition and AI decision-making workshop.',
    suitableLevel: 'Classes 7–12',
    relatedProgramPath: '/programs/artificial-intelligence',
  },
  {
    id: 'innovation-project-workshop',
    number: '06',
    topic: 'Innovation Project Workshop',
    summary:
      'Guide student teams from noticing an everyday problem to designing, prototyping, and presenting a creative solution.',
    whatStudentsExplore: [
      'Design thinking: observe, brainstorm, and sketch solutions',
      'Combining software, electronics, or web ideas into a prototype',
      'Presenting how an idea works clearly to peers and teachers',
    ],
    exampleActivity: 'Team rapid-prototyping challenge culminating in mini student showcases.',
    suitableLevel: 'Classes 8–12',
    relatedProgramPath: '/programs/innovation-projects',
  },
];

export const PARTNERSHIP_MODELS: PartnershipModelApproach[] = [
  {
    number: 'Model 01',
    title: 'Structured Technology Learning',
    summary: 'Explore an organized, grade-wise practical technology pathway for students.',
    description:
      'Discuss how coding, computer fundamentals, web creation, electronics, and AI literacy can be introduced progressively across Classes 6–12 alongside existing school academics.',
    suitableFor: [
      'Schools seeking year-round conceptual progression',
      'Computer Science departments expanding hands-on practice',
    ],
  },
  {
    number: 'Model 02',
    title: 'Project-Based Learning',
    summary: 'Connect classroom concepts with tangible, testable student builds.',
    description:
      'Focus student energy on guided build cycles—moving from problem discovery and design sketches to working prototypes and school exhibitions.',
    suitableFor: [
      'STEM clubs and science exhibition preparation',
      'Project-driven enrichment blocks for Classes 7–12',
    ],
  },
  {
    number: 'Model 03',
    title: 'Workshops & Special Activities',
    summary: 'Introduce students to emerging technology themes through focused interactive sessions.',
    description:
      'Start with targeted exploratory workshops in coding, robotics, electronics, IoT, or AI awareness to spark student curiosity before planning deeper collaboration.',
    suitableFor: [
      'Annual tech fests, innovation days, and introductory sessions',
      'Schools piloting practical technology education first',
    ],
  },
  {
    number: 'Model 04',
    title: 'Robotics & Innovation Initiatives',
    summary: 'Discuss opportunities for robotics, electronics, and dedicated innovation spaces.',
    description:
      'Collaborate on a tailored vision for introducing robotics prototypes, sensor kits, and hands-on experimentation suited to your campus infrastructure and student goals.',
    suitableFor: [
      'Schools exploring a Robotics & Innovation Lab concept',
      'Institutions strengthening practical engineering exposure',
    ],
  },
];

export const REQUIREMENT_DISCUSSION_TOPICS: { title: string; detail: string }[] = [
  {
    title: 'Student Age Groups & Classes Involved',
    detail: 'Which grades (from Classes 6–12) the institution wishes to engage initially.',
  },
  {
    title: 'Existing Computer & Campus Facilities',
    detail: 'Current computer labs, classrooms, projectors, or maker spaces available on campus.',
  },
  {
    title: 'Available Learning Time',
    detail: 'How practical sessions fit naturally into weekly periods, club hours, or special events.',
  },
  {
    title: 'School Objectives',
    detail: 'Key academic, STEM, exhibition, or skill-building priorities set by school leadership.',
  },
  {
    title: 'Areas of Technology Interest',
    detail: 'Priority themes such as Python coding, web development, electronics, robotics, IoT, or AI.',
  },
  {
    title: 'Preferred Implementation Approach',
    detail: 'Whether online, offline, workshop-led, or phased collaboration makes the most sense.',
  },
];

export const PARTNERSHIP_COLLABORATION_WORKFLOW: SchoolProcessStep[] = [
  {
    number: '01',
    title: 'Initial Inquiry',
    description: 'School management shares introductory details and areas of interest.',
  },
  {
    number: '02',
    title: 'Discussion',
    description: 'An open conversation to explore vision, goals, and institutional context.',
  },
  {
    number: '03',
    title: 'Requirement Understanding',
    description: 'Review student grades, facilities, technology interests, and schedule preferences.',
  },
  {
    number: '04',
    title: 'Program Recommendation',
    description: 'Outline relevant learning areas, workshops, or project approaches to consider.',
  },
  {
    number: '05',
    title: 'Implementation Planning',
    description: 'Confirm final scope, delivery mode, timelines, and mutual responsibilities separately.',
  },
];

export const INQUIRY_INTEREST_OPTIONS: string[] = [
  'Technology Education Programs',
  'Coding & Programming',
  'Robotics & Innovation Lab',
  'Technology Workshops',
  'Electronics & IoT',
  'AI Education',
  'Institutional Partnership',
  'Other',
];
