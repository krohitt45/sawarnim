import type { ProgramDetailData } from '../types';

export const PROGRAM_DETAILS: Record<string, ProgramDetailData> = {
  'computer-fundamentals': {
    slug: 'computer-fundamentals',
    path: '/programs/computer-fundamentals',
    seoTitle: 'Computer Fundamentals Program',
    seoDescription:
      'Discover how computers work, explore hardware and software, understand operating systems, and build confident digital literacy for Classes 6–8 at Swarnim Inotecs.',
    name: 'Computer Fundamentals',
    category: 'Core Foundations',
    gradeRange: 'Classes 6–8',
    level: 'Beginner Foundation',
    learningFormats: ['Online Live Cohorts', 'Offline Studio Labs', 'School Programs'],
    heroHeadline: 'Understand the Technology Behind Everything.',
    heroDescription:
      'Discover how computers work, explore hardware and software, understand operating systems and develop the digital knowledge that forms the foundation of technology.',
    visualVariant: 'computer-fundamentals',
    icon: 'Monitor',
    introHeading: 'A strong digital foundation for every future technology path',
    introParagraphs: [
      'Before students write complex software or build robotic prototypes, they benefit from understanding how the machines in front of them actually work. Computer Fundamentals demystifies the architecture inside laptops, desktops, and everyday digital devices.',
      'Through guided exploration rather than rote definitions, learners examine hardware components, navigate operating systems confidently, manage files and data cleanly, and practice safe, responsible internet habits.',
    ],
    whatStudentsLearn: [
      'Computer Basics',
      'Hardware',
      'Software',
      'Operating Systems',
      'Files and Folders',
      'Internet',
      'Digital Safety',
      'Computer Components',
      'How Computers Work',
    ],
    skills: [
      'Hardware component literacy',
      'Operating system navigation',
      'Structured file & storage management',
      'Everyday troubleshooting habits',
      'Responsible digital citizenship',
      'Safe internet research workflows',
    ],
    modules: [
      {
        number: '01',
        title: 'Introduction to Computers',
        summary: 'Understand how computing machines evolved and how input, processing, memory, and output work together.',
        keyTopics: ['Input-Process-Output cycle', 'Types of computing devices', 'Everyday embedded computers'],
      },
      {
        number: '02',
        title: 'Computer Hardware',
        summary: 'Explore physical components inside a computer—from the CPU, motherboard, and RAM to power and peripherals.',
        keyTopics: ['Processor & memory roles', 'Motherboard & connectors', 'Input/output devices'],
      },
      {
        number: '03',
        title: 'Software and Operating Systems',
        summary: 'Learn the relationship between system software, operating systems, drivers, and everyday applications.',
        keyTopics: ['Role of an operating system', 'System vs application software', 'Workspace organization'],
      },
      {
        number: '04',
        title: 'Files, Storage and Data',
        summary: 'Understand how computers store text, images, and folders across local drives and cloud storage.',
        keyTopics: ['Folder hierarchies & naming', 'File extensions & formats', 'Storage devices & backups'],
      },
      {
        number: '05',
        title: 'Internet and Digital Communication',
        summary: 'Discover how browsers, websites, search engines, and email connect people and information globally.',
        keyTopics: ['Browsers & web addresses', 'Evaluating online sources', 'Structured digital communication'],
      },
      {
        number: '06',
        title: 'Digital Safety',
        summary: 'Practice essential online safety habits including strong passwords, privacy settings, and recognizing scams.',
        keyTopics: ['Account & password hygiene', 'Protecting personal privacy', 'Safe downloads & links'],
      },
      {
        number: '07',
        title: 'Understanding Computer Systems',
        summary: 'Connect hardware and software knowledge to see how complete systems boot, run programs, and manage resources.',
        keyTopics: ['Startup & boot concepts', 'Memory & storage balance', 'System performance awareness'],
      },
      {
        number: '08',
        title: 'Practical Computer Skills',
        summary: 'Apply daily technical fluency through guided workflows, keyboard efficiency, and basic troubleshooting.',
        keyTopics: ['Clean workspace setup', 'Basic system troubleshooting', 'Preparing for coding tracks'],
      },
    ],
    practicalActivities: [
      'Identify computer components and explain how each contributes to a working machine',
      'Build a basic computer knowledge model mapping input, processing, memory, and output',
      'Explore operating system settings, task views, and workspace shortcuts safely',
      'Create organized folder structures and file naming workflows for school and tech projects',
      'Learn step-by-step basic troubleshooting for everyday device and software issues',
      'Explore digital security checklists and privacy awareness scenarios',
    ],
    projectsHeading: 'Guided Exploratory Builds',
    projectsDescription:
      'Students consolidate foundational knowledge through practical mapping, workspace organization, and hardware identification activities.',
    projects: [
      {
        title: 'Interactive Computer Architecture Map',
        category: 'Hardware Literacy',
        description:
          'Students document and present how the CPU, RAM, storage, and peripherals cooperate during everyday computing tasks.',
      },
      {
        title: 'Student Digital Workspace Blueprint',
        category: 'Operating Systems & Files',
        description:
          'Build a structured project directory, backup habit checklist, and file-format reference guide ready for future coding classes.',
      },
      {
        title: 'Personal Digital Safety Playbook',
        category: 'Cyber Hygiene',
        description:
          'A practical safety reference covering account protection, phishing awareness, and responsible internet practices for young learners.',
      },
    ],
    outcomes: [
      {
        title: 'Digital Confidence',
        description: 'Students interact with computers purposefully instead of relying on guesswork.',
      },
      {
        title: 'Computer Literacy',
        description: 'Clear working understanding of hardware, software, operating systems, and data storage.',
      },
      {
        title: 'Technology Understanding',
        description: 'Ability to explain how everyday computing devices process and store information.',
      },
      {
        title: 'Problem-Solving Foundations',
        description: 'Calm, structured troubleshooting habits that prepare learners for coding and engineering.',
      },
    ],
    faqs: [
      {
        question: 'Who can join the Computer Fundamentals program?',
        answer:
          'Students in Classes 6–8 who want a clear, structured understanding of computers, hardware, operating systems, and digital safety—especially those beginning their technology journey.',
      },
      {
        question: 'Do students need prior computer or coding experience?',
        answer:
          'No prior experience is required. This track is intentionally built as a welcoming first step before moving into programming, web development, or hardware.',
      },
      {
        question: 'Which classes is this program most suitable for?',
        answer:
          'It is primarily tailored for Classes 6–7 and Class 8 beginners, though any student seeking stronger computing fundamentals can benefit from these concepts.',
      },
      {
        question: 'Are practical activities included alongside concepts?',
        answer:
          'Yes. Every module pairs clear explanations with guided hands-on activities such as component identification, workspace organization, and basic troubleshooting.',
      },
      {
        question: 'Is this program available online and for schools?',
        answer:
          'Yes. Computer Fundamentals can be explored through live online cohorts, offline studio sessions, and school technology programs. Book a free demo to discuss upcoming options.',
      },
    ],
    relatedSlugs: ['coding', 'networking', 'web-development'],
  },

  coding: {
    slug: 'coding',
    path: '/programs/coding',
    seoTitle: 'Programming & Coding Program',
    seoDescription:
      'Turn ideas into code with Python, computational thinking, algorithms, and practical programming projects for Classes 6–12 at Swarnim Inotecs.',
    name: 'Programming & Coding',
    category: 'Software Engineering',
    gradeRange: 'Classes 6–12',
    level: 'Beginner to Intermediate',
    learningFormats: ['Online Live Cohorts', 'Offline Studio Labs', 'School Programs'],
    heroHeadline: 'Turn Your Ideas Into Code.',
    heroDescription:
      'Learn how to think logically, solve problems and create programs through hands-on coding experiences designed for young learners.',
    visualVariant: 'coding',
    icon: 'Code2',
    introHeading: 'Learn to think like a software engineer, step by step',
    introParagraphs: [
      'Programming is not about memorizing syntax—it is about breaking complex challenges into clear logical steps a computer can execute. Our Programming & Coding track builds computational thinking from the ground up using beginner-friendly Python.',
      'Students move smoothly from understanding variables and decision logic to writing loops, designing reusable functions, debugging errors independently, and building real mini applications.',
    ],
    whatStudentsLearn: [
      'Computational Thinking',
      'Logic',
      'Variables',
      'Conditions',
      'Loops',
      'Functions',
      'Problem Solving',
      'Python Programming',
      'Algorithms',
    ],
    skills: [
      'Structured algorithmic reasoning',
      'Clean Python syntax & readability',
      'Control flow & conditional logic',
      'Modular function design',
      'Independent debugging techniques',
      'Building interactive console utilities',
    ],
    modules: [
      {
        number: '01',
        title: 'Introduction to Programming',
        summary: 'Discover how code instructs computers, set up a clean coding environment, and write your first working scripts.',
        keyTopics: ['How programs execute', 'Code editor fundamentals', 'Input & output basics'],
      },
      {
        number: '02',
        title: 'Computational Thinking',
        summary: 'Practice decomposing everyday problems into clear, repeatable step-by-step algorithms.',
        keyTopics: ['Decomposition & flowcharts', 'Pattern recognition', 'Step-by-step algorithm design'],
      },
      {
        number: '03',
        title: 'Variables and Data',
        summary: 'Store, transform, and combine numbers, text, and boolean values cleanly in Python.',
        keyTopics: ['Naming & storing variables', 'Core data types', 'User input & string formatting'],
      },
      {
        number: '04',
        title: 'Conditions',
        summary: 'Teach programs to evaluate scenarios and make smart decisions using conditional logic.',
        keyTopics: ['Comparison & logical operators', 'If / elif / else branches', 'Validating user choices'],
      },
      {
        number: '05',
        title: 'Loops',
        summary: 'Automate repetitive tasks efficiently using count-controlled and condition-controlled loops.',
        keyTopics: ['For and while loops', 'Iteration counters', 'Avoiding infinite loops'],
      },
      {
        number: '06',
        title: 'Functions',
        summary: 'Organize code into clean, reusable building blocks with parameters and return values.',
        keyTopics: ['Defining & calling functions', 'Parameters & return values', 'Keeping code modular'],
      },
      {
        number: '07',
        title: 'Problem Solving',
        summary: 'Combine logic, lists, and functions to tackle multi-step coding challenges and trace bugs.',
        keyTopics: ['Debugging error messages', 'Testing edge cases', 'Multi-step logic challenges'],
      },
      {
        number: '08',
        title: 'Python Projects',
        summary: 'Design, code, test, and refine complete beginner-friendly Python applications.',
        keyTopics: ['Planning program structure', 'Building & testing features', 'Presenting code clearly'],
      },
    ],
    practicalActivities: [
      'Translate everyday real-world decisions into clear logical flowcharts before coding',
      'Write and test live Python scripts with guided mentor code reviews',
      'Practice diagnosing and fixing intentional syntax and logic bugs',
      'Refactor repetitive code blocks into clean, reusable Python functions',
      'Present working mini-programs and explain design choices clearly',
    ],
    projectsHeading: 'Projects Students Explore',
    projectsDescription:
      'Every core programming concept is reinforced by building working Python tools and interactive logic games.',
    projects: [
      {
        title: 'Smart Command-Line Calculator',
        category: 'Python Fundamentals',
        description:
          'A multi-operation calculator applying functions, conditionals, input validation, and clean error handling.',
      },
      {
        title: 'Interactive Quiz Game',
        category: 'Logic & Scoring',
        description:
          'A customizable quiz engine tracking scores, evaluating responses, and giving instant feedback using loops and data structures.',
      },
      {
        title: 'Number Guessing Game',
        category: 'Algorithms & Loops',
        description:
          'An engaging logic game using random number generation, attempt counters, and dynamic higher/lower hints.',
      },
      {
        title: 'Simple Task & Study Automation Scripts',
        category: 'Python Mini Projects',
        description:
          'Beginner automation helpers such as unit converters, grade organizers, and structured text utilities.',
      },
    ],
    outcomes: [
      {
        title: 'Logical Thinking',
        description: 'Ability to break down unfamiliar challenges into clear, testable logical steps.',
      },
      {
        title: 'Coding Confidence',
        description: 'Comfort writing, reading, and debugging original code independently.',
      },
      {
        title: 'Problem Solving',
        description: 'Resilience when troubleshooting unexpected behavior and refining algorithms.',
      },
      {
        title: 'Programming Fundamentals',
        description: 'Transferable software concepts that unlock Web Development, Robotics, and AI.',
      },
    ],
    faqs: [
      {
        question: 'Do students need prior coding experience to join?',
        answer:
          'No prior programming knowledge is needed. We start with computational thinking and guide learners progressively into clean Python programming.',
      },
      {
        question: 'Which classes is the Programming & Coding program suited for?',
        answer:
          'Students across Classes 6–12 can join, with project complexity and pacing adapted to age group and comfort level.',
      },
      {
        question: 'Why does Swarnim Inotecs introduce Python early?',
        answer:
          'Python uses clear, readable syntax that lets young learners focus on logic and problem solving—while also being widely used in web backends, automation, and AI.',
      },
      {
        question: 'Are hands-on projects included?',
        answer:
          'Yes. Students reinforce every module through guided coding exercises and build practical Python mini projects such as calculators, quiz engines, and logic games.',
      },
      {
        question: 'Is this program available online and for partner schools?',
        answer:
          'Yes. It is designed to run smoothly in live online cohorts, offline studio sessions, and school curriculum partnerships.',
      },
    ],
    relatedSlugs: ['web-development', 'artificial-intelligence', 'innovation-projects'],
  },

  'web-development': {
    slug: 'web-development',
    path: '/programs/web-development',
    seoTitle: 'Web Development Program',
    seoDescription:
      'Learn HTML, CSS, responsive design, and JavaScript fundamentals to design and build interactive websites for Classes 7–12 at Swarnim Inotecs.',
    name: 'Web Development',
    category: 'Software Engineering',
    gradeRange: 'Classes 7–12',
    level: 'Beginner to Applied',
    learningFormats: ['Online Live Cohorts', 'Offline Studio Labs', 'School Programs'],
    heroHeadline: 'Build Websites. Bring Ideas Online.',
    heroDescription:
      'Explore how websites are created and learn to build your own interactive digital experiences using modern web technologies.',
    visualVariant: 'web-development',
    icon: 'Globe',
    introHeading: 'From curious web user to confident frontend creator',
    introParagraphs: [
      'Students spend hours every day on websites and apps—yet rarely get to look under the hood. Our Web Development track teaches learners how browsers turn clean HTML structure, visual CSS styling, and interactive JavaScript into responsive experiences.',
      'By combining design awareness with practical frontend engineering, students learn to plan clean layouts, adapt pages for mobile and desktop screens, and bring interactive ideas to life in the browser.',
    ],
    whatStudentsLearn: [
      'How the Web Works',
      'Semantic HTML',
      'Modern CSS Styling',
      'Page Layouts (Flexbox & Grid)',
      'Responsive Design',
      'JavaScript Fundamentals',
      'DOM Interactivity',
      'UI & Design Awareness',
      'Website Project Structure',
    ],
    skills: [
      'Clean semantic HTML5 structure',
      'Visual layout engineering with CSS',
      'Mobile-first responsive adaptation',
      'Interactive browser logic with JavaScript',
      'Typography, spacing & UI clarity',
      'Debugging with browser developer tools',
    ],
    modules: [
      {
        number: '01',
        title: 'How the Web Works',
        summary: 'Understand browsers, web servers, URLs, and how HTML, CSS, and JavaScript collaborate to render a page.',
        keyTopics: ['Client-browser rendering', 'Anatomy of a web page', 'Developer tools overview'],
      },
      {
        number: '02',
        title: 'HTML',
        summary: 'Structure clear, accessible content using semantic tags, headings, links, images, lists, and forms.',
        keyTopics: ['Semantic document hierarchy', 'Media & accessible alt text', 'Structured links & forms'],
      },
      {
        number: '03',
        title: 'CSS',
        summary: 'Style color palettes, typography, spacing, borders, and visual hierarchy with clean stylesheets.',
        keyTopics: ['Selectors & box model', 'Typography & color contrast', 'Reusable visual styles'],
      },
      {
        number: '04',
        title: 'Layouts',
        summary: 'Arrange multi-column sections, navigation bars, and balanced grids using modern CSS Flexbox and Grid.',
        keyTopics: ['Flexbox alignment', 'CSS Grid architecture', 'Spacing & visual rhythm'],
      },
      {
        number: '05',
        title: 'Responsive Design',
        summary: 'Ensure every website looks crisp and remains usable across smartphones, tablets, and desktop displays.',
        keyTopics: ['Mobile-first layouts', 'Responsive breakpoints', 'Fluid images & typography'],
      },
      {
        number: '06',
        title: 'JavaScript Fundamentals',
        summary: 'Bring programming logic into the browser with variables, functions, events, and structured state.',
        keyTopics: ['Browser scripts & console', 'Functions & events', 'Working with data cleanly'],
      },
      {
        number: '07',
        title: 'Interactivity',
        summary: 'Update page content dynamically in response to user clicks, form entries, filters, and toggles.',
        keyTopics: ['DOM selection & updates', 'Interactive forms & feedback', 'Dynamic UI state'],
      },
      {
        number: '08',
        title: 'Website Projects',
        summary: 'Plan, build, polish, and showcase complete multi-section web experiences from scratch.',
        keyTopics: ['Wireframing & planning', 'Cross-device testing', 'Presenting finished sites'],
      },
    ],
    practicalActivities: [
      'Inspect live websites using browser developer tools to understand real layout structures',
      'Wireframe page sections on paper before translating them into semantic HTML and CSS',
      'Test and refine layouts across mobile, tablet, and desktop viewport sizes',
      'Wire interactive buttons, calculators, and dynamic UI feedback using vanilla JavaScript',
    ],
    projectsHeading: 'Web Projects Students Build',
    projectsDescription:
      'Students build tangible browser projects that combine clean visual craft with functional JavaScript interactivity.',
    projects: [
      {
        title: 'Personal Portfolio Website',
        category: 'HTML & Responsive CSS',
        description:
          'A clean personal site presenting student interests, learning milestones, and engineering projects across desktop and mobile.',
      },
      {
        title: 'Modern Product Landing Page',
        category: 'UI & Layout Architecture',
        description:
          'A structured multi-section landing page practicing visual hierarchy, typography, and balanced CSS Grid sections.',
      },
      {
        title: 'Student Club or Science Fair Site',
        category: 'Multi-Section Web Design',
        description:
          'An informational website featuring structured schedules, showcase cards, and clean navigation.',
      },
      {
        title: 'Interactive Web Calculator & Mini App',
        category: 'JavaScript Interactivity',
        description:
          'A browser-based utility responding instantaneously to clicks and keyboard inputs using clean DOM event logic.',
      },
    ],
    outcomes: [
      {
        title: 'Website Creation',
        description: 'Ability to design and code structured, responsive websites independently.',
      },
      {
        title: 'Creative Thinking',
        description: 'Translating original ideas into visual digital experiences people can interact with.',
      },
      {
        title: 'UI Awareness',
        description: 'Appreciation for readability, clean spacing, accessibility, and mobile usability.',
      },
      {
        title: 'Frontend Fundamentals',
        description: 'Solid mastery of HTML, CSS, and JavaScript foundations for modern software development.',
      },
    ],
    faqs: [
      {
        question: 'Which classes can enroll in Web Development?',
        answer:
          'Students in Classes 7–12 are ideal for this track, as well as motivated Class 6 learners who already have basic computer familiarity.',
      },
      {
        question: 'Do students need to know coding before starting Web Development?',
        answer:
          'No prior coding experience is required. We begin with clear HTML structure and CSS styling before introducing JavaScript fundamentals step by step.',
      },
      {
        question: 'Will students build real websites instead of using drag-and-drop templates?',
        answer:
          'Yes. Students write genuine HTML, CSS, and JavaScript code so they truly understand how modern websites work behind the scenes.',
      },
      {
        question: 'Is this program suitable for online learning?',
        answer:
          'Absolutely. Web development is ideal for both live online cohorts and offline lab sessions, requiring only a standard laptop or desktop browser.',
      },
      {
        question: 'Can schools include Web Development in their student technology track?',
        answer:
          'Yes. Schools can integrate this track into student electives, clubs, or seasonal workshops. Book a demo or contact our schools team to learn more.',
      },
    ],
    relatedSlugs: ['coding', 'artificial-intelligence', 'innovation-projects'],
  },

  networking: {
    slug: 'networking',
    path: '/programs/networking',
    seoTitle: 'Networking Program',
    seoDescription:
      'Discover how computers communicate, how routers and IP addresses work, and how the internet connects the world for Classes 8–12 at Swarnim Inotecs.',
    name: 'Networking',
    category: 'Systems & Infrastructure',
    gradeRange: 'Classes 8–12',
    level: 'Exploratory to Applied',
    learningFormats: ['Online Live Cohorts', 'Offline Studio Labs', 'School Programs'],
    heroHeadline: 'Discover How the World Connects.',
    heroDescription:
      'Explore how computers communicate, how networks work and how the internet connects billions of devices.',
    visualVariant: 'networking',
    icon: 'Network',
    introHeading: 'Demystifying the invisible infrastructure behind modern technology',
    introParagraphs: [
      'Every message sent, video streamed, website opened, and smart sensor synced relies on computer networking. Yet most students never learn how data actually travels from one device to another.',
      'Our Networking track introduces systems thinking in an intuitive, visual, beginner-friendly way—exploring routers, local networks, IP addressing, client-server architecture, and practical digital safety.',
    ],
    whatStudentsLearn: [
      'How Networks Operate',
      'Routers, Switches & Access Points',
      'LAN vs WAN Architecture',
      'Internet Fundamentals',
      'IP Address Awareness',
      'Data Packet Flow',
      'Client-Server Concepts',
      'Network Safety & Hygiene',
    ],
    skills: [
      'Visualizing network topologies',
      'Understanding local vs global networks',
      'Tracing client-server communication',
      'IP & DNS conceptual awareness',
      'Recognizing common network security risks',
      'Systems-level analytical thinking',
    ],
    modules: [
      {
        number: '01',
        title: 'Introduction to Networks',
        summary: 'Understand why devices connect and how sharing data and resources powers modern computing.',
        keyTopics: ['Nodes & communication links', 'Wired vs wireless connectivity', 'Everyday connected devices'],
      },
      {
        number: '02',
        title: 'Network Devices',
        summary: 'Explore the roles of modems, Wi-Fi routers, switches, and servers in directing traffic reliably.',
        keyTopics: ['What a router does', 'Switches & access points', 'Home & school network hardware'],
      },
      {
        number: '03',
        title: 'LAN and WAN',
        summary: 'Compare local area networks inside homes and classrooms with wide area networks spanning cities and continents.',
        keyTopics: ['Local Area Networks (LAN)', 'Wide Area Networks (WAN)', 'How school labs connect'],
      },
      {
        number: '04',
        title: 'Internet Basics',
        summary: 'Trace how websites, domain names (DNS), and internet service providers connect global networks together.',
        keyTopics: ['Network of networks', 'Domain names & lookup', 'Web requests overview'],
      },
      {
        number: '05',
        title: 'IP Address Awareness',
        summary: 'Learn how unique digital addresses help every device identify where information comes from and where it must go.',
        keyTopics: ['Local vs public addresses', 'Device identification', 'Addressing analogies'],
      },
      {
        number: '06',
        title: 'How Data Travels',
        summary: 'Follow a digital message as it breaks into packets, navigates network hops, and reassembles accurately.',
        keyTopics: ['Packets & routing paths', 'Latency & bandwidth basics', 'Client-server requests'],
      },
      {
        number: '07',
        title: 'Network Safety',
        summary: 'Build foundational cybersecurity awareness around encrypted connections, Wi-Fi safety, and firewalls.',
        keyTopics: ['HTTPS & encryption basics', 'Public Wi-Fi awareness', 'Firewalls & safe habits'],
      },
      {
        number: '08',
        title: 'Network Experiments',
        summary: 'Apply concepts through guided topology diagrams, simulated packet flows, and safe diagnostic explorations.',
        keyTopics: ['Mapping home/lab networks', 'Client-server walkthroughs', 'Connectivity troubleshooting'],
      },
    ],
    practicalActivities: [
      'Understand routers, modems, and switches by mapping real home and classroom setups',
      'Explore connected devices and trace how laptops, phones, and IoT sensors communicate',
      'Build clean network topology diagrams illustrating LAN, WAN, and internet gateways',
      'Understand client-server concepts through visual request-and-response simulations',
      'Explore safe connectivity diagnostics and foundational network security practices',
    ],
    projectsHeading: 'Exploratory Network Models',
    projectsDescription:
      'Students visualize and document real communication architectures to turn abstract internet concepts into clear mental models.',
    projects: [
      {
        title: 'Smart Campus Network Diagram',
        category: 'LAN & Topology Design',
        description:
          'Design a structured topology showing classrooms, Wi-Fi access points, switches, printers, and an internet gateway.',
      },
      {
        title: 'Journey of a Web Request Map',
        category: 'Client-Server & DNS',
        description:
          'An illustrated technical walkthrough explaining every step from typing a URL to receiving a webpage in the browser.',
      },
      {
        title: 'Connected Home Safety Checklist',
        category: 'Network Hygiene',
        description:
          'A practical guide auditing Wi-Fi security, guest networks, encryption indicators, and connected smart device hygiene.',
      },
    ],
    outcomes: [
      {
        title: 'Technology Awareness',
        description: 'Clear understanding of how connected devices and online platforms communicate.',
      },
      {
        title: 'Network Understanding',
        description: 'Confidence explaining routers, LAN/WAN, IP addressing, and data packet flow.',
      },
      {
        title: 'Systems Thinking',
        description: 'Ability to trace cause-and-effect across multi-device architectures.',
      },
      {
        title: 'Digital Safety',
        description: 'Practical awareness of secure connections, encryption basics, and safe networking.',
      },
    ],
    faqs: [
      {
        question: 'Who is the Networking program designed for?',
        answer:
          'Curious students in Classes 8–12 who want to understand how the internet, Wi-Fi, servers, and connected systems work behind the scenes.',
      },
      {
        question: 'Is this overly technical for school students?',
        answer:
          'No. Concepts are taught through clear visual analogies, interactive diagrams, and beginner-friendly experiments tailored specifically for school learners.',
      },
      {
        question: 'Do students need special networking hardware at home?',
        answer:
          'No specialized equipment is required. Learning uses visual simulations, safe browser/system exercises, and structured diagrams.',
      },
      {
        question: 'How does Networking connect to Web Development or IoT?',
        answer:
          'Understanding client-server requests, IP addresses, and wireless connectivity gives students a stronger foundation when building web apps or connected IoT devices.',
      },
      {
        question: 'Can schools offer this module as part of a technology curriculum?',
        answer:
          'Yes. Networking pairs well with Computer Fundamentals, Coding, and Electronics & IoT in both school tracks and live online cohorts.',
      },
    ],
    relatedSlugs: ['computer-fundamentals', 'electronics', 'coding'],
  },

  electronics: {
    slug: 'electronics',
    path: '/programs/electronics',
    seoTitle: 'Electronics & IoT Program',
    seoDescription:
      'Make things smart by exploring circuits, sensors, LEDs, microcontrollers, and IoT systems for Classes 6–12 at Swarnim Inotecs.',
    name: 'Electronics & IoT',
    category: 'Hardware & Embedded',
    gradeRange: 'Classes 6–12',
    level: 'Hands-On Builder',
    learningFormats: ['Offline Studio Labs', 'Online Guided Kits & Simulations', 'School Programs'],
    heroHeadline: 'Make Things Smart.',
    heroDescription:
      'Explore electronics, circuits, sensors and connected devices while learning how technology interacts with the real world.',
    visualVariant: 'electronics',
    icon: 'Cpu',
    introHeading: 'Where software logic meets physical circuits and sensors',
    introParagraphs: [
      'Modern technology extends far beyond screens—into smart irrigation, environmental sensors, home automation, and safety monitors. Our Electronics & IoT track helps students understand how electricity, components, sensors, and microcontrollers work together.',
      'Learners build real breadboard circuits safely, read signals from environmental sensors, program Arduino-style development boards, and create practical connected prototypes that respond to the physical world.',
    ],
    whatStudentsLearn: [
      'Electricity & Safe Circuits',
      'Electronic Components',
      'LEDs & Actuators',
      'Breadboard Prototyping',
      'Environmental Sensors',
      'Microcontrollers',
      'IoT Concepts',
      'Smart Automation Logic',
    ],
    skills: [
      'Reading and wiring breadboard circuits',
      'Understanding voltage, current & resistors',
      'Interfacing input sensors with outputs',
      'Microcontroller logic & pin control',
      'Hardware troubleshooting & testing',
      'Designing practical smart prototypes',
    ],
    modules: [
      {
        number: '01',
        title: 'Introduction to Electronics',
        summary: 'Discover how electronic devices sense, process, and react—and learn safe studio handling practices.',
        keyTopics: ['Electronics in everyday life', 'Lab & component safety', 'Breadboard anatomy'],
      },
      {
        number: '02',
        title: 'Electricity and Circuits',
        summary: 'Understand closed circuits, power sources, polarity, voltage, and current through hands-on experiments.',
        keyTopics: ['Open vs closed circuits', 'Polarity & power flow', 'Series & parallel paths'],
      },
      {
        number: '03',
        title: 'Components',
        summary: 'Work directly with resistors, switches, buzzers, potentiometers, and jumper wires on a breadboard.',
        keyTopics: ['Resistors & current control', 'Push buttons & switches', 'Buzzers & indicators'],
      },
      {
        number: '04',
        title: 'LEDs',
        summary: 'Build visual feedback circuits, multi-LED indicators, and controlled lighting patterns.',
        keyTopics: ['LED polarity & protection', 'Signal indicators', 'Timed & sequential patterns'],
      },
      {
        number: '05',
        title: 'Sensors',
        summary: 'Explore how rain, soil moisture, light, temperature, and flame sensors measure real-world conditions.',
        keyTopics: ['Analog vs digital readings', 'Threshold calibration', 'Environmental sensing'],
      },
      {
        number: '06',
        title: 'Microcontrollers',
        summary: 'Introduce Arduino-style development boards to read sensor values and control physical outputs via code.',
        keyTopics: ['Digital & analog pins', 'Writing control sketches', 'Testing input-to-output logic'],
      },
      {
        number: '07',
        title: 'IoT Concepts',
        summary: 'Understand how connected sensors transmit readings, trigger remote alerts, and coordinate smart behavior.',
        keyTopics: ['How IoT devices communicate', 'Telemetry & monitoring concepts', 'Connected automation flows'],
      },
      {
        number: '08',
        title: 'Smart Systems',
        summary: 'Combine sensors, microcontrollers, and actuators into complete working smart-device prototypes.',
        keyTopics: ['System integration', 'Calibrating real prototypes', 'Demonstrating smart solutions'],
      },
    ],
    practicalActivities: [
      'Wire safe breadboard LED and resistor circuits from schematic diagrams',
      'Calibrate rain, moisture, light, and infrared flame sensors under test conditions',
      'Program microcontroller pins to trigger buzzers, relays, servos, or indicators',
      'Test and troubleshoot loose connections, polarity checks, and sensor thresholds systematically',
    ],
    projectsHeading: 'Smart Hardware Projects',
    projectsDescription:
      'Students build real sensor-driven electronics prototypes that solve everyday environmental and safety scenarios.',
    projects: [
      {
        title: 'Rain Detector',
        category: 'Sensors & Actuation',
        description:
          'Detects water droplets on a raindrop sensor plate and triggers an alert or automated protective canopy response.',
        image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
        imageAlt: 'Rain Detector prototype with angled blue raindrop sensor plate, microcontroller, and servo roof',
      },
      {
        title: 'Smart Irrigation System',
        category: 'IoT & Automation',
        description:
          'Monitors soil moisture levels with a sensor probe and activates a compact pump automatically when plants need water.',
        image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
        imageAlt: 'Smart Irrigation prototype with potted plant, moisture sensor probe, micro-pump, and microcontroller',
      },
      {
        title: 'Fire Detection Alert Prototype',
        category: 'Safety & Sensors',
        description:
          'Uses an infrared flame sensor module wired to a microcontroller, amber warning LED, and audible buzzer.',
        image: '/src/assets/images/project_fire_detection_1795881428966.jpg',
        imageAlt: 'Fire Detection breadboard prototype with flame sensor, microcontroller, amber LED, and piezo buzzer',
      },
      {
        title: 'Light Automation & Temperature Monitoring',
        category: 'Smart Systems',
        description:
          'Responsive prototypes that adapt lighting based on ambient brightness and track live environmental temperatures.',
        image: '/src/assets/images/program_electronics_iot_1795880512045.jpg',
        imageAlt: 'Overhead view of microcontroller board wired to environmental sensor and breadboard',
      },
    ],
    outcomes: [
      {
        title: 'Practical Electronics',
        description: 'Hands-on comfort wiring circuits, components, sensors, and microcontrollers safely.',
      },
      {
        title: 'Experimentation',
        description: 'Confidence testing ideas, adjusting sensor thresholds, and iterating on prototypes.',
      },
      {
        title: 'Engineering Thinking',
        description: 'Understanding how hardware and embedded code work together as a unified system.',
      },
      {
        title: 'IoT Awareness',
        description: 'Clear grasp of how smart connected devices monitor and automate real environments.',
      },
    ],
    faqs: [
      {
        question: 'Is Electronics & IoT safe for school students?',
        answer:
          'Yes. All student circuits operate on low-voltage DC power (such as 5V USB or battery packs) with guided safety practices.',
      },
      {
        question: 'Do students need prior coding or circuit experience?',
        answer:
          'No prior experience is required. We start with circuit basics and component identification before gradually introducing microcontroller programming.',
      },
      {
        question: 'Which classes is Electronics & IoT suitable for?',
        answer:
          'Students from Classes 6–12 can participate, with beginner circuit projects for younger learners and deeper microcontroller/IoT integration for older grades.',
      },
      {
        question: 'Can students explore this online or only in offline labs?',
        answer:
          'Both formats are supported—hands-on studio workbenches and school labs for offline learners, plus guided interactive circuit simulations and mentor-supported kit sessions online.',
      },
      {
        question: 'How does Electronics & IoT prepare students for Robotics?',
        answer:
          'Electronics builds the core sensor, circuit, and microcontroller intuition that makes assembling and programming autonomous robots much smoother.',
      },
    ],
    relatedSlugs: ['robotics', 'innovation-projects', 'networking'],
  },

  robotics: {
    slug: 'robotics',
    path: '/programs/robotics',
    seoTitle: 'Robotics Program',
    seoDescription:
      'Imagine it, build it, make it move. Hands-on robotics covering mechanical components, motors, sensors, and robot programming for Classes 6–12 at Swarnim Inotecs.',
    name: 'Robotics',
    category: 'Hardware & Autonomous Systems',
    gradeRange: 'Classes 6–12',
    level: 'Hands-On Engineering',
    learningFormats: ['Offline Studio Labs', 'Workshops & Camps', 'School Robotics Labs'],
    heroHeadline: 'Imagine It. Build It. Make It Move.',
    heroDescription:
      'Explore robotics through mechanical design, electronics, sensors, programming and hands-on experiments.',
    visualVariant: 'robotics',
    icon: 'Bot',
    introHeading: 'Where mechanical structure, sensors, and code unite in motion',
    introParagraphs: [
      'Robotics brings together every dimension of STEM learning at once. Students assemble physical chassis and wheel drives, connect motor drivers and ultrasonic or infrared sensors, and write decision logic that lets a machine navigate autonomously.',
      'By testing real prototypes on studio tracks, learners experience true engineering iteration—observing why a turn drifted, tuning sensor thresholds, and refining motion until their robot moves with precision.',
    ],
    whatStudentsLearn: [
      'Mechanical Chassis Design',
      'Robot Components',
      'DC & Servo Motors',
      'Motor Drivers & Power',
      'Ultrasonic & IR Sensors',
      'Robot Control Logic',
      'Programming Robots',
      'Autonomous Navigation',
    ],
    skills: [
      'Mechanical assembly & balance',
      'Motor speed & direction control',
      'Sensor-based obstacle & path detection',
      'Embedded control programming',
      'Real-world calibration & testing',
      'Collaborative hardware debugging',
    ],
    modules: [
      {
        number: '01',
        title: 'Introduction to Robotics',
        summary: 'Explore what defines a robot—sensing, decision-making, and physical actuation—across modern industries.',
        keyTopics: ['Sense-Think-Act loop', 'Types of robotic systems', 'Safety & workbench tools'],
      },
      {
        number: '02',
        title: 'Robot Components',
        summary: 'Understand frames, wheels, casters, battery packs, controllers, and wiring harnesses that form a reliable build.',
        keyTopics: ['Chassis & weight balance', 'Power management basics', 'Clean cable routing'],
      },
      {
        number: '03',
        title: 'Motors',
        summary: 'Control DC geared motors and servos using motor driver modules to drive forward, reverse, and turn smoothly.',
        keyTopics: ['DC motors vs servo motors', 'Motor driver wiring', 'Differential steering'],
      },
      {
        number: '04',
        title: 'Sensors',
        summary: 'Mount and calibrate ultrasonic distance sensors and infrared line sensors so robots perceive their surroundings.',
        keyTopics: ['Ultrasonic range measurement', 'Infrared reflectance sensing', 'Reducing sensor noise'],
      },
      {
        number: '05',
        title: 'Robot Control',
        summary: 'Connect controller outputs to drive systems and verify responsive movement across test surfaces.',
        keyTopics: ['Speed & turning control', 'Controller-to-driver signals', 'Guided motion tests'],
      },
      {
        number: '06',
        title: 'Programming Robots',
        summary: 'Write structured conditional logic and loops that transform sensor inputs into smart real-time steering.',
        keyTopics: ['Decision trees in code', 'Sensor threshold logic', 'Iterative code tuning'],
      },
      {
        number: '07',
        title: 'Automation',
        summary: 'Transition from manual control to autonomous behaviors capable of navigating courses independently.',
        keyTopics: ['Obstacle avoidance logic', 'Path tracking strategies', 'Consistent repeatable runs'],
      },
      {
        number: '08',
        title: 'Robotics Projects',
        summary: 'Assemble, program, test, and demonstrate complete student robotic machines on challenge tracks.',
        keyTopics: ['Track challenge testing', 'Troubleshooting mechanics + code', 'Live project demos'],
      },
    ],
    practicalActivities: [
      'Assemble a wheeled robot chassis with balanced wheel alignment and tidy wiring',
      'Test DC motor direction, differential turns, and servo sweep angles on the workbench',
      'Calibrate ultrasonic and infrared sensors across different surfaces and obstacle distances',
      'Iterate on autonomous navigation logic until a rover completes an obstacle course smoothly',
    ],
    projectsHeading: 'Robotics Builds Students Explore',
    projectsDescription:
      'Hands-on robotic machines engineered to sense environments, navigate paths, and execute automated routines.',
    projects: [
      {
        title: 'Obstacle Avoiding Robot',
        category: 'Autonomous Navigation',
        description:
          'A wheeled rover equipped with ultrasonic sensors that scans ahead, detects barriers, and calculates clear alternate paths.',
        image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
        imageAlt: 'Autonomous Obstacle Avoiding Robot rover with aluminum frame and ultrasonic sensors',
      },
      {
        title: 'Programmable Robot Car',
        category: 'Motion & Control',
        description:
          'A foundational dual-motor robotic vehicle built to master differential drive mechanics, speed tuning, and precision turns.',
      },
      {
        title: 'Line Following Robot',
        category: 'Infrared Sensing',
        description:
          'Uses infrared optical sensors to read high-contrast tracks and continuously adjust wheel speeds along curved courses.',
      },
      {
        title: 'Smart Sensor & Automation Robot',
        category: 'Applied Robotics',
        description:
          'Combines servo actuators, environmental sensors, and autonomous triggers to perform repeatable studio tasks.',
      },
    ],
    outcomes: [
      {
        title: 'Engineering Mindset',
        description: 'Understanding how mechanical design, electronics, and code interact in real physical systems.',
      },
      {
        title: 'Creative Problem Solving',
        description: 'Tackling open-ended movement and navigation challenges through structured testing.',
      },
      {
        title: 'Practical Learning',
        description: 'Tangible hands-on confidence with tools, sensors, motors, and controllers.',
      },
      {
        title: 'Robotics Fundamentals',
        description: 'Core skills spanning assembly, sensing, control logic, and autonomous behavior.',
      },
    ],
    faqs: [
      {
        question: 'Which classes can join the Robotics program?',
        answer:
          'Students from Classes 6–12 can participate, with mechanical complexity and programming depth adapted to each age stage.',
      },
      {
        question: 'Do students need prior electronics or coding skills?',
        answer:
          'Beginners are welcome. Essential circuit concepts, sensor wiring, and robot programming logic are introduced progressively inside the track.',
      },
      {
        question: 'Are hands-on robot builds part of the experience?',
        answer:
          'Yes. Practical experimentation—assembling components, testing sensors, and running robotic cars on real courses—is central to the Robotics program.',
      },
      {
        question: 'Can schools set up Swarnim Inotecs Robotics programs on campus?',
        answer:
          'Yes. We work with schools to run robotics workshops, term-long programs, and dedicated campus STEM studios.',
      },
      {
        question: 'Is there an online option for Robotics?',
        answer:
          'Robotics shines brightest in offline studios and school labs, while online learners can explore guided simulation environments and mentor-supported kit sessions.',
      },
    ],
    relatedSlugs: ['electronics', 'coding', 'innovation-projects'],
  },

  'artificial-intelligence': {
    slug: 'artificial-intelligence',
    path: '/programs/artificial-intelligence',
    seoTitle: 'Artificial Intelligence Program',
    seoDescription:
      'Explore the intelligence behind tomorrow—understand data, machine learning concepts, pattern recognition, and responsible AI for Classes 8–12 at Swarnim Inotecs.',
    name: 'Artificial Intelligence',
    category: 'Intelligent Systems',
    gradeRange: 'Classes 8–12',
    level: 'Conceptual to Applied',
    learningFormats: ['Online Live Cohorts', 'Offline Studio Labs', 'School Programs'],
    heroHeadline: 'Explore the Intelligence Behind Tomorrow.',
    heroDescription:
      'Discover artificial intelligence, understand how machines learn and explore practical AI applications through engaging activities and beginner-friendly projects.',
    visualVariant: 'artificial-intelligence',
    icon: 'Sparkles',
    introHeading: 'Demystifying AI from first principles for young thinkers',
    introParagraphs: [
      'Artificial intelligence already shapes search, recommendations, image recognition, and modern productivity tools. Rather than treating AI as a mysterious black box, Swarnim Inotecs helps students understand what data is, how models learn patterns, and where human judgment matters most.',
      'Through interactive visual experiments, beginner-friendly classification demonstrations, and discussions on responsible technology, learners build clear AI literacy grounded in curiosity and critical thinking.',
    ],
    whatStudentsLearn: [
      'What Artificial Intelligence Is',
      'AI in Everyday Life',
      'Data & Representation',
      'Machine Learning Concepts',
      'Pattern Recognition',
      'Real-World AI Applications',
      'Responsible & Ethical AI',
      'Beginner AI Prototyping',
    ],
    skills: [
      'Data literacy & feature observation',
      'Understanding training vs prediction',
      'Evaluating pattern recognition accuracy',
      'Critical thinking around bias & fairness',
      'Designing beginner AI demonstrations',
      'Communicating technical concepts clearly',
    ],
    modules: [
      {
        number: '01',
        title: 'What Is Artificial Intelligence?',
        summary: 'Separate real AI engineering from science fiction by exploring rule-based systems vs learning systems.',
        keyTopics: ['Human vs machine intelligence', 'Rule-based logic vs learning', 'Core branches of AI'],
      },
      {
        number: '02',
        title: 'AI in Everyday Life',
        summary: 'Examine how recommendation feeds, voice recognition, navigation, and image filters operate around us.',
        keyTopics: ['Vision, language & recommendation', 'How everyday apps use AI', 'Spotting AI limitations'],
      },
      {
        number: '03',
        title: 'Data',
        summary: 'Discover why quality, diversity, and cleanliness of data determine everything an AI system can learn.',
        keyTopics: ['Structured vs unstructured data', 'Labeling examples cleanly', 'Data quality & balance'],
      },
      {
        number: '04',
        title: 'Machine Learning Concepts',
        summary: 'Understand training datasets, features, predictions, and evaluation using intuitive visual experiments.',
        keyTopics: ['Training vs testing data', 'Classification intuition', 'Measuring prediction errors'],
      },
      {
        number: '05',
        title: 'Pattern Recognition',
        summary: 'Explore how models detect shapes, visual cues, sounds, and recurring patterns across examples.',
        keyTopics: ['Visual feature extraction', 'Comparing categories', 'Handling unfamiliar inputs'],
      },
      {
        number: '06',
        title: 'AI Applications',
        summary: 'Investigate practical AI uses across healthcare, environmental monitoring, education, and robotics.',
        keyTopics: ['Assistive technologies', 'Climate & agriculture insights', 'AI paired with sensors'],
      },
      {
        number: '07',
        title: 'Responsible AI',
        summary: 'Think critically about privacy, dataset bias, transparency, and ethical decision-making with AI tools.',
        keyTopics: ['Understanding dataset bias', 'Privacy & safe usage', 'Human accountability'],
      },
      {
        number: '08',
        title: 'AI Projects',
        summary: 'Build and test beginner-friendly AI experiments and present findings with clarity and honesty.',
        keyTopics: ['Collecting safe sample sets', 'Testing model behavior', 'Presenting experiment insights'],
      },
    ],
    practicalActivities: [
      'Audit everyday digital apps to identify where rule-based code ends and machine learning begins',
      'Curate small, balanced visual sample sets to observe how training variety affects predictions',
      'Test edge cases in beginner image classification demos to understand model confidence',
      'Explore data visualization charts and evaluate ethical case studies in group discussions',
    ],
    projectsHeading: 'Beginner-Friendly AI Explorations',
    projectsDescription:
      'Interactive experiments helping students see how datasets, pattern recognition, and responsible design work in practice.',
    projects: [
      {
        title: 'AI Image Classification Demonstration',
        category: 'Pattern Recognition',
        description:
          'Train and test a beginner visual classifier to distinguish everyday objects or hand gestures and observe how lighting and samples change accuracy.',
      },
      {
        title: 'Smart Assistant Concept Prototype',
        category: 'Applied AI Logic',
        description:
          'Design a structured intent-recognition workflow demonstrating how assistants interpret questions and route helpful actions.',
      },
      {
        title: 'Interactive Data Visualization Explorer',
        category: 'Data Literacy',
        description:
          'Organize and visualize real-world environmental or school datasets to uncover clear trends and anomalies.',
      },
      {
        title: 'Responsible AI Case Study & Experiment',
        category: 'Critical Thinking',
        description:
          'Test how imbalanced training data creates bias and document practical steps to make an AI prototype fairer and more reliable.',
      },
    ],
    outcomes: [
      {
        title: 'AI Awareness',
        description: 'Clear, realistic understanding of how modern machine learning systems work.',
      },
      {
        title: 'Critical Thinking',
        description: 'Ability to question outputs, spot bias, and use AI tools responsibly.',
      },
      {
        title: 'Data Understanding',
        description: 'Appreciation for how structured, balanced data powers accurate predictions.',
      },
      {
        title: 'Future Technology Awareness',
        description: 'Strong conceptual readiness for deeper computer science and intelligent systems.',
      },
    ],
    faqs: [
      {
        question: 'Which classes is the Artificial Intelligence program recommended for?',
        answer:
          'It is primarily designed for Classes 8–12, when students have the analytical curiosity to explore data, pattern recognition, and responsible technology.',
      },
      {
        question: 'Do students need advanced math or deep coding skills first?',
        answer:
          'No advanced calculus or university math is required. Concepts are introduced visually and intuitively, while students with Python familiarity can explore deeper coding extensions.',
      },
      {
        question: 'Does this program teach responsible and safe AI use?',
        answer:
          'Yes. Responsible AI—including privacy, verifying information, and understanding dataset bias—is a core module rather than an afterthought.',
      },
      {
        question: 'Are practical projects included in the AI track?',
        answer:
          'Yes. Students run hands-on pattern recognition experiments, data visualizations, and beginner AI demonstrations.',
      },
      {
        question: 'Is this program available online and for schools?',
        answer:
          'Yes. Artificial Intelligence is well suited for live online cohorts, offline labs, and school innovation workshops.',
      },
    ],
    relatedSlugs: ['coding', 'innovation-projects', 'web-development'],
  },

  'innovation-projects': {
    slug: 'innovation-projects',
    path: '/programs/innovation-projects',
    seoTitle: 'Innovation & Projects Program',
    seoDescription:
      'Ideas are meant to be built. Transform student curiosity into real-world prototypes across robotics, electronics, IoT, coding, web, and AI at Swarnim Inotecs.',
    name: 'Innovation & Projects',
    category: 'Applied Creation Studio',
    gradeRange: 'Classes 6–12',
    level: 'Multi-Disciplinary Project Studio',
    learningFormats: ['Offline Studio Labs', 'Online Guided Mentoring', 'School Innovation Programs'],
    heroHeadline: 'Ideas Are Meant to Be Built.',
    heroDescription:
      'Give students the opportunity to transform curiosity into real-world solutions through guided experimentation, creativity and technology.',
    visualVariant: 'innovation-projects',
    icon: 'FolderKanban',
    introHeading: 'From curious question to tested, demonstrable prototype',
    introParagraphs: [
      'Real innovation rarely sits inside a single textbook subject. Building a smart irrigation station, a fire alert system, or a student web app requires combining observation, design thinking, circuits, software logic, and patient testing.',
      'Our Innovation & Projects track guides learners through a repeatable seven-step engineering process—helping students move from spotting a meaningful problem to presenting a working solution with pride.',
    ],
    whatStudentsLearn: [
      'Problem Discovery',
      'Solution Ideation',
      'System Design',
      'Hardware & Software Prototyping',
      'Structured Testing',
      'Iterative Improvement',
      'Technical Documentation',
      'Demo Presentation Skills',
    ],
    skills: [
      'Cross-disciplinary system thinking',
      'Translating sketches into prototypes',
      'Combining sensors, code & interfaces',
      'Testing failure points calmly',
      'Documenting engineering iterations',
      'Presenting live project demos',
    ],
    modulesHeading: 'Structured Studio Milestones',
    modulesDescription:
      'Alongside our 7-step creation cycle, students practice core maker habits across ideation, prototyping, integration, and presentation.',
    modules: [
      {
        number: '01',
        title: 'Problem Discovery & Observation',
        summary: 'Learn to notice everyday school, home, and community challenges that technology can genuinely help improve.',
        keyTopics: ['Observing real needs', 'Defining clear scope', 'Evaluating feasibility'],
      },
      {
        number: '02',
        title: 'Solution Design & Architecture',
        summary: 'Sketch block diagrams deciding which sensors, software screens, or mechanical parts are needed.',
        keyTopics: ['Input-logic-output planning', 'Choosing appropriate tools', 'Simple prototyping sketches'],
      },
      {
        number: '03',
        title: 'Hands-On Prototyping & Integration',
        summary: 'Assemble circuits, write software modules, and connect hardware or web interfaces step by step.',
        keyTopics: ['Incremental building', 'Combining code + hardware', 'Keeping wiring & code tidy'],
      },
      {
        number: '04',
        title: 'Testing, Iteration & Presentation',
        summary: 'Validate reliability under real conditions, refine weak points, and present your prototype clearly.',
        keyTopics: ['Structured testing checklists', 'Refining based on feedback', 'Storytelling & live demo'],
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Discover a Problem',
        description: 'Observe real challenges in everyday life, classrooms, or the environment.',
      },
      {
        step: '02',
        title: 'Imagine a Solution',
        description: 'Brainstorm practical ways coding, sensors, robotics, or web tools can help.',
      },
      {
        step: '03',
        title: 'Design',
        description: 'Map components, software flow, and layout sketches before building.',
      },
      {
        step: '04',
        title: 'Build',
        description: 'Bring the prototype together using real circuits, code, or web interfaces.',
      },
      {
        step: '05',
        title: 'Test',
        description: 'Run real scenarios, measure behavior, and spot edge cases honestly.',
      },
      {
        step: '06',
        title: 'Improve',
        description: 'Refine wiring, tune sensor thresholds, and strengthen reliability.',
      },
      {
        step: '07',
        title: 'Present',
        description: 'Demonstrate the finished build and explain the engineering journey clearly.',
      },
    ],
    projectCategories: ['Robotics', 'Electronics', 'IoT', 'Coding', 'Web', 'AI', 'Automation'],
    practicalActivities: [
      'Conduct guided problem-spotting walks to shortlist practical project ideas',
      'Sketch clean architecture diagrams mapping sensors, logic, and user outputs',
      'Build working prototypes iteratively with mentor check-ins and debugging clinics',
      'Maintain a simple build log recording experiments, setbacks, and improvements',
      'Deliver a live project demonstration explaining how the solution works',
    ],
    projectsHeading: 'Real-World Project Examples',
    projectsDescription:
      'Students explore projects across hardware, robotics, automation, web development, and Python depending on their interests and grade level.',
    projects: [
      {
        title: 'Smart Irrigation System',
        category: 'IoT & Automation',
        description:
          'Automated soil-moisture sensing and micro-pump control designed to keep plants hydrated without wasting water.',
        image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
        imageAlt: 'Smart Irrigation prototype with potted plant, soil moisture probe, and microcontroller',
      },
      {
        title: 'Rain Detector Prototype',
        category: 'Electronics',
        description:
          'Moisture-sensing circuit paired with a motorized cover to demonstrate automated weather protection.',
        image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
        imageAlt: 'Rain Detector prototype with blue raindrop sensor plate and servo roof mechanism',
      },
      {
        title: 'Robot Car & Obstacle Rover',
        category: 'Robotics',
        description:
          'Sensor-guided wheeled rover demonstrating autonomous steering, mechanical balance, and motor control.',
        image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
        imageAlt: 'Autonomous wheeled robot car prototype with ultrasonic sensors',
      },
      {
        title: 'Fire Detection System',
        category: 'Sensors & Safety',
        description:
          'Infrared flame sensing paired with immediate visual LED and audible buzzer alerts on a clean breadboard.',
        image: '/src/assets/images/project_fire_detection_1795881428966.jpg',
        imageAlt: 'Fire Detection System breadboard circuit with infrared flame sensor and buzzer',
      },
      {
        title: 'Smart Home Automation Model',
        category: 'IoT & Smart Systems',
        description:
          'Integrated sensor lighting, environmental monitoring, and automated switching demonstrating smart building principles.',
      },
      {
        title: 'Student Website & Python Application',
        category: 'Web & Coding',
        description:
          'Custom digital portfolios, study tools, and Python utilities built from scratch to solve everyday student workflows.',
      },
    ],
    outcomes: [
      {
        title: 'Maker Confidence',
        description: 'Belief in one’s own ability to move from a blank page to a working prototype.',
      },
      {
        title: 'Iterative Resilience',
        description: 'Treating bugs and failed first attempts as normal, valuable steps in engineering.',
      },
      {
        title: 'Cross-Domain Fluency',
        description: 'Seeing how coding, electronics, robotics, web, and AI reinforce one another.',
      },
      {
        title: 'Clear Communication',
        description: 'Ability to explain technical builds clearly to parents, teachers, and peers.',
      },
    ],
    faqs: [
      {
        question: 'Who can join the Innovation & Projects track?',
        answer:
          'Students across Classes 6–12 who enjoy learning by building—whether they are drawn to robotics, electronics, coding, web design, or smart automation.',
      },
      {
        question: 'Do students need to bring a fully formed project idea before joining?',
        answer:
          'Not at all. Mentors guide students through problem discovery and structured brainstorming to select a realistic, exciting build matched to their level.',
      },
      {
        question: 'Can students combine multiple technologies in one project?',
        answer:
          'Yes. That is the core spirit of this track—pairing electronics with code, robotics with sensors, or web interfaces with practical tools.',
      },
      {
        question: 'Can schools run Innovation & Projects for exhibitions or STEM clubs?',
        answer:
          'Yes. This program adapts naturally to school innovation labs, science exhibitions, and multi-session campus workshops.',
      },
      {
        question: 'Is this available online as well as offline?',
        answer:
          'Software, web, Python, and simulated hardware projects work great online, while physical electronics and robotics builds are ideal in offline studio labs or with guided kits.',
      },
    ],
    relatedSlugs: ['robotics', 'electronics', 'coding'],
  },
};

export function getProgramDetailBySlug(slug: string): ProgramDetailData | undefined {
  return PROGRAM_DETAILS[slug];
}
