export type ProjectCategory =
  | 'All Projects'
  | 'Robotics'
  | 'Electronics'
  | 'IoT'
  | 'Coding'
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Automation';

export type ProjectDifficulty =
  | 'All Levels'
  | 'Beginner'
  | 'Beginner–Intermediate'
  | 'Intermediate'
  | 'Advanced';

export type ProjectDiagramNodeIcon =
  | 'droplets'
  | 'flame'
  | 'cpu'
  | 'bell'
  | 'cog'
  | 'wheels'
  | 'sprout'
  | 'radar'
  | 'home'
  | 'code'
  | 'globe'
  | 'sliders'
  | 'sparkles';

export interface ProjectDiagramNode {
  id: string;
  label: string;
  sublabel: string;
  icon: ProjectDiagramNodeIcon;
  signalNote: string;
}

export interface ProjectStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectComponentItem {
  name: string;
  role: string;
}

export interface ProjectLearningItem {
  title: string;
  description: string;
}

export interface ProjectFaqItem {
  question: string;
  answer: string;
}

export interface ProjectDetailData {
  slug: string;
  route: string;
  name: string;
  shortName: string;
  heroHeadline: string;
  heroDescription: string;
  overviewTitle: string;
  overviewDescription: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  difficulty: Exclude<ProjectDifficulty, 'All Levels'>;
  recommendedClasses: string;
  shortDescription: string;
  technologies: string[];
  searchKeywords: string[];
  image: string;
  imageAlt: string;
  galleryVariant: 'wide' | 'tall' | 'standard' | 'compact';
  problemIdea: {
    heading: string;
    summary: string;
    explorationPoints: string[];
  };
  howItWorks: {
    summary: string;
    steps: ProjectStep[];
    diagramCaption: string;
    diagramNodes: ProjectDiagramNode[];
  };
  componentsSectionTitle: string;
  componentsSectionSubtitle: string;
  componentsDisclaimer: string;
  components: ProjectComponentItem[];
  projectExamples?: {
    heading: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  buildProcess: ProjectStep[];
  learningOutcomes: ProjectLearningItem[];
  possibleApplications: {
    heading: string;
    items: { title: string; description: string }[];
  };
  safetyNote?: string;
  relatedProjectSlugs: string[];
  relatedProgramPath: string;
  relatedProgramLabel: string;
  faqs: ProjectFaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Robotics',
  'Electronics',
  'IoT',
  'Coding',
  'Web Development',
  'Artificial Intelligence',
  'Automation',
];

export const PROJECT_DIFFICULTIES: ProjectDifficulty[] = [
  'All Levels',
  'Beginner',
  'Beginner–Intermediate',
  'Intermediate',
  'Advanced',
];

export const PROJECTS_CATALOG: ProjectDetailData[] = [
  {
    slug: 'rain-detection',
    route: '/projects/rain-detection',
    name: 'Rain Detection System',
    shortName: 'Rain Detection',
    heroHeadline: 'When Rain Becomes a Signal.',
    heroDescription:
      'Explore how a rain sensor detects water and how electronic systems can respond to environmental changes.',
    overviewTitle: 'Turning Weather Into Electronic Feedback',
    overviewDescription:
      'A rain detection system introduces students to environmental sensing and automated electronic outputs. By connecting a conductive raindrop sensor pad to a controller circuit, learners see firsthand how physical water droplets become measurable electrical signals that trigger indicators or protective actions.',
    categoryLabel: 'Electronics · IoT · Automation',
    categories: ['Electronics', 'IoT', 'Automation'],
    difficulty: 'Beginner',
    recommendedClasses: 'Classes 8–12 (or guided Classes 6–7 exploration)',
    shortDescription:
      'Build a simple system that detects rain using a sensor and responds to environmental changes.',
    technologies: ['Rain Sensor', 'Electronics', 'Microcontroller Concepts', 'Automation'],
    searchKeywords: [
      'rain',
      'water',
      'sensor',
      'weather',
      'led',
      'buzzer',
      'breadboard',
      'circuit',
      'iot',
      'electronics',
      'automation',
    ],
    image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
    imageAlt:
      'Student-built Rain Detection System featuring a raindrop sensor plate with water droplets, microcontroller board, breadboard circuit, and LED indicator',
    galleryVariant: 'wide',
    problemIdea: {
      heading: 'How Do Electronic Systems Notice the Weather?',
      summary:
        'Rain detection can be explored through sensors that respond when water interacts with a sensing surface. Instead of manually checking outdoor conditions, simple electronic circuits can sense moisture immediately and notify a user or activate a response.',
      explorationPoints: [
        'How sensors detect environmental conditions like moisture and water droplets',
        'How an electronic signal is generated when conductivity changes across a sensor pad',
        'How a controller reads incoming sensor values and compares them to a threshold',
        'How everyday automation works by linking an input signal to a clear output response',
      ],
    },
    howItWorks: {
      summary:
        'Follow how a single droplet of water travels through the system as an electronic signal—from physical sensing to programmed decision-making and visual or audio feedback.',
      diagramCaption: 'Interactive Signal Flow: Rain Sensor → Controller → Alert Output',
      diagramNodes: [
        {
          id: 'rain-sensor',
          label: 'Rain Sensor',
          sublabel: 'Detects water droplets',
          icon: 'droplets',
          signalNote:
            'Water droplets bridge the exposed conductive traces on the sensor board, lowering electrical resistance.',
        },
        {
          id: 'signal-stage',
          label: 'Signal Input',
          sublabel: 'Voltage level shifts',
          icon: 'sliders',
          signalNote:
            'The change in resistance alters the analog or digital signal sent along the jumper wire to the controller pin.',
        },
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Evaluates threshold',
          icon: 'cpu',
          signalNote:
            'Student-written logic continuously reads the input pin and checks whether moisture has crossed the set threshold.',
        },
        {
          id: 'alert',
          label: 'Alert Output',
          sublabel: 'LED or buzzer response',
          icon: 'bell',
          signalNote:
            'Once rain is confirmed by the program, the controller powers an LED indicator, piezo buzzer, or demonstration mechanism.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Water interacts with the rain sensor',
          description:
            'Droplets land on the nickel-plated sensing grid, creating conductive paths across the sensor tracks.',
        },
        {
          number: '02',
          title: 'The sensor changes its output',
          description:
            'As surface conductivity increases, the sensor module outputs a shifted voltage level reflecting moisture presence.',
        },
        {
          number: '03',
          title: 'The controller receives a signal',
          description:
            'The microcontroller reads the incoming signal through its analog or digital input pin in real time.',
        },
        {
          number: '04',
          title: 'The program interprets the signal',
          description:
            'Conditional code compares the sensor reading against a dry-versus-wet threshold calibrated during testing.',
        },
        {
          number: '05',
          title: 'An output such as an LED or alert responds',
          description:
            'The circuit turns on an indicator LED, sounds a buzzer alert, or drives a demonstration shade mechanism.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'Students learn how each electronic element contributes to a complete input–process–output circuit.',
    componentsDisclaimer:
      'Illustrative educational components only. Exact components depend on the learning track and activity setup and are not guaranteed as supplied hardware.',
    components: [
      {
        name: 'Rain Sensor Module',
        role: 'Sensing surface that responds when water droplets contact the conductive tracks.',
      },
      {
        name: 'Controller Board',
        role: 'Reads incoming sensor values and runs student logic to decide when to activate outputs.',
      },
      {
        name: 'LED Indicator',
        role: 'Provides an immediate visual signal when moisture is detected on the plate.',
      },
      {
        name: 'Piezo Buzzer',
        role: 'Generates a gentle audible alert when rain detection crosses the programmed threshold.',
      },
      {
        name: 'Breadboard',
        role: 'Solderless prototyping board used to arrange components safely and test circuit layouts.',
      },
      {
        name: 'Jumper Wires & Resistors',
        role: 'Connect power, ground, and signal paths while protecting LEDs from excess current.',
      },
    ],
    buildProcess: [
      {
        number: '01',
        title: 'Explore the Sensor',
        description:
          'Inspect how the raindrop plate is structured and understand open versus closed conductive paths.',
      },
      {
        number: '02',
        title: 'Plan the Circuit',
        description:
          'Map power, ground, sensor input pins, and output pins before wiring components onto the breadboard.',
      },
      {
        number: '03',
        title: 'Wire Inputs & Outputs',
        description:
          'Connect the rain sensor, LED with current-limiting resistor, and optional buzzer to the controller.',
      },
      {
        number: '04',
        title: 'Write Threshold Logic',
        description:
          'Program clear conditional rules so the controller distinguishes dry air from active water droplets.',
      },
      {
        number: '05',
        title: 'Test With Controlled Droplets',
        description:
          'Apply a drop of water carefully onto the sensor pad, observe serial readings, and refine sensitivity.',
      },
      {
        number: '06',
        title: 'Extend & Demonstrate',
        description:
          'Present how the prototype works and brainstorm practical extensions such as automated covers.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Environmental Sensors',
        description:
          'Understand how physical changes like water droplets translate into measurable electrical behavior.',
      },
      {
        title: 'Foundational Circuits',
        description:
          'Practice clean breadboard wiring, polarity awareness, power rails, and resistor usage.',
      },
      {
        title: 'Inputs & Outputs',
        description:
          'Grasp the core architecture behind almost every modern device: sensing, processing, and acting.',
      },
      {
        title: 'Basic Programming Logic',
        description:
          'Write readable conditional statements and calibrate sensor thresholds using live observations.',
      },
      {
        title: 'Automation Thinking',
        description:
          'Design systems that react reliably to changing surroundings without constant human monitoring.',
      },
      {
        title: 'Structured Experimentation',
        description:
          'Test hypotheses, troubleshoot loose connections, and refine sensitivity step by step.',
      },
    ],
    possibleApplications: {
      heading: 'Project Extensions & Real-World Inspirations',
      items: [
        {
          title: 'Rain Alert System',
          description:
            'Notify a room or outdoor drying area the moment light drizzle begins.',
        },
        {
          title: 'Automatic Window Concept',
          description:
            'Pair moisture detection with a small demonstration motor to model weather-responsive shutters.',
        },
        {
          title: 'Weather Monitoring Station',
          description:
            'Combine rain sensing with temperature and humidity readings to log local weather patterns.',
        },
        {
          title: 'Smart Agriculture Concept',
          description:
            'Pause automated garden watering automatically when natural rainfall is already detected.',
        },
      ],
    },
    relatedProjectSlugs: ['smart-irrigation', 'fire-detection', 'smart-home'],
    relatedProgramPath: '/programs/electronics',
    relatedProgramLabel: 'Explore Electronics & IoT Program',
    faqs: [
      {
        question: 'What will students learn by exploring the Rain Detection System?',
        answer:
          'Students learn how sensors respond to environmental moisture, how to build safe breadboard circuits, how inputs connect to controller logic, and how basic automation systems trigger visual or audio responses.',
      },
      {
        question: 'Which classes can explore this project?',
        answer:
          'This project is well suited for students in Classes 8–12 and can also be introduced with structured guidance to curious learners in Classes 6–7.',
      },
      {
        question: 'Is previous electronics or coding experience required?',
        answer:
          'No prior experience is required. Because the circuit and logic are clear and beginner-friendly, it works well as an early hands-on introduction to sensors and microcontrollers.',
      },
      {
        question: 'Are the hardware components automatically included as a kit?',
        answer:
          'The components listed on this page illustrate how the educational concept works. Exact hardware usage depends on the specific learning mode or workshop format chosen.',
      },
      {
        question: 'Is this project suitable for school STEM demonstrations?',
        answer:
          'Yes. Its clear cause-and-effect demonstration makes it easy for students to explain environmental sensing and automation during school exhibitions or lab sessions.',
      },
    ],
    seoTitle: 'Rain Detection Project for Students | Swarnim Inotecs',
    seoDescription:
      'Explore a rain detection educational project and learn about sensors, electronics, automation and programming through practical technology learning.',
  },
  {
    slug: 'fire-detection',
    route: '/projects/fire-detection',
    name: 'Fire Detection System',
    shortName: 'Fire Detection',
    heroHeadline: 'Detect. Alert. Understand.',
    heroDescription:
      'Explore sensor-based detection and electronic alert systems through a beginner-friendly technology project.',
    overviewTitle: 'Understanding Automated Alert Systems Through Sensors',
    overviewDescription:
      'The Fire Detection System educational prototype helps students explore how infrared or heat-responsive sensors identify sudden environmental signals and trigger instant visual and audible alerts. Learners examine signal thresholds, false-trigger prevention, and clear output signaling.',
    categoryLabel: 'Electronics · Sensors · Automation',
    categories: ['Electronics', 'Automation'],
    difficulty: 'Beginner–Intermediate',
    recommendedClasses: 'Classes 8–12',
    shortDescription:
      'Explore how sensors can detect environmental conditions and trigger an alert or warning system.',
    technologies: ['Sensors', 'Electronics', 'Buzzer', 'Microcontroller'],
    searchKeywords: [
      'fire',
      'flame',
      'sensor',
      'alert',
      'buzzer',
      'led',
      'warning',
      'electronics',
      'automation',
      'microcontroller',
    ],
    image: '/src/assets/images/project_fire_detection_1795881428966.jpg',
    imageAlt:
      'Educational Fire Detection System prototype showing an infrared sensor module, microcontroller board, breadboard wiring, warning LED, and piezo buzzer',
    galleryVariant: 'tall',
    safetyNote:
      'This is an educational prototype only. It is not a certified fire safety device and must never replace professional fire detection or safety equipment.',
    problemIdea: {
      heading: 'How Do Alert Systems Respond Within Milliseconds?',
      summary:
        'Rapid detection is a cornerstone of modern sensing technology. In this educational prototype, students explore how a sensor monitors its surroundings continuously and signals a controller the instant a threshold condition is crossed.',
      explorationPoints: [
        'How optical or thermal sensors distinguish normal ambient conditions from abnormal spikes',
        'Why continuous polling loops allow controllers to react without delay',
        'How dual-mode outputs (light + sound) make electronic alerts unmistakable',
        'Why real-world engineering requires calibration, testing, and clear safety boundaries',
      ],
    },
    howItWorks: {
      summary:
        'At a high level, the prototype continuously monitors an environmental sensor input, evaluates the reading inside a controller program, and triggers an unmistakable visual and audible alert when triggered.',
      diagramCaption: 'Interactive Signal Flow: Sensor → Controller → Alert',
      diagramNodes: [
        {
          id: 'flame-sensor',
          label: 'Sensor',
          sublabel: 'Monitors infrared/heat cue',
          icon: 'flame',
          signalNote:
            'The sensing module continuously measures light wavelength or thermal conditions within its detection field.',
        },
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Evaluates input signal',
          icon: 'cpu',
          signalNote:
            'The microcontroller reads the sensor pin repeatedly and checks whether the signal exceeds the calibrated threshold.',
        },
        {
          id: 'alert-output',
          label: 'Alert',
          sublabel: 'Buzzer & LED activate',
          icon: 'bell',
          signalNote:
            'When triggered, the program activates both an audible piezo buzzer and a high-visibility indicator LED.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Sensor detects a condition',
          description:
            'The sensor module observes the environment and converts detected infrared or thermal energy into an electrical signal.',
        },
        {
          number: '02',
          title: 'Controller receives input',
          description:
            'The controller board reads the sensor pin hundreds of times per second inside its main loop.',
        },
        {
          number: '03',
          title: 'Program evaluates the input',
          description:
            'Conditional code verifies whether the measured reading crosses the safe baseline threshold.',
        },
        {
          number: '04',
          title: 'An alert output is activated',
          description:
            'The controller turns on an LED indicator and pulses the piezo buzzer until conditions return to normal.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'A focused set of sensing, processing, and signaling parts demonstrates alert-system fundamentals.',
    componentsDisclaimer:
      'These components illustrate the classroom prototype architecture only and are not certified safety hardware or guaranteed supplied kits.',
    components: [
      {
        name: 'Detection Sensor Module',
        role: 'Monitors environmental infrared or heat cues and outputs a measurable signal.',
      },
      {
        name: 'Controller Board',
        role: 'Processes live sensor readings and manages alert state logic.',
      },
      {
        name: 'Piezo Buzzer',
        role: 'Produces an audible tone when the alert condition is active.',
      },
      {
        name: 'Indicator LED',
        role: 'Delivers clear visual confirmation paired with the audio signal.',
      },
      {
        name: 'Electronic Circuit & Breadboard',
        role: 'Connects power, protective resistors, and signal pathways cleanly for testing.',
      },
    ],
    buildProcess: [
      {
        number: '01',
        title: 'Review Safety & Scope',
        description:
          'Establish safe adult-supervised demonstration guidelines and understand prototype limitations.',
      },
      {
        number: '02',
        title: 'Study Sensor Baseline',
        description:
          'Connect the sensor alone first and observe normal ambient readings in typical room lighting.',
      },
      {
        number: '03',
        title: 'Assemble Alert Circuit',
        description:
          'Wire the indicator LED, resistor, and piezo buzzer to dedicated output pins on the controller.',
      },
      {
        number: '04',
        title: 'Program Alert Logic',
        description:
          'Write clear threshold checks and debounce logic so brief ambient flickers do not cause false alerts.',
      },
      {
        number: '05',
        title: 'Verify Under Supervision',
        description:
          'Test the sensor response safely under mentor guidance and confirm clean reset behavior.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Sensor Calibration',
        description:
          'Understand how ambient conditions influence sensor readings and how thresholds are tuned.',
      },
      {
        title: 'Inputs & Outputs',
        description:
          'Coordinate a live input sensor with synchronized visual and audio output actuators.',
      },
      {
        title: 'Automation Concepts',
        description:
          'See how continuous monitoring loops power real-time responsive systems.',
      },
      {
        title: 'Programming Logic',
        description:
          'Apply conditional branching, timing delays, and state resets in embedded code.',
      },
      {
        title: 'Electronic Circuits',
        description:
          'Strengthen breadboard organization, pin mapping, and electrical debugging skills.',
      },
    ],
    possibleApplications: {
      heading: 'Educational Concepts & Engineering Perspectives',
      items: [
        {
          title: 'Threshold Monitoring Demonstrations',
          description:
            'Explore how industrial and laboratory monitors convert sensor values into clear alerts.',
        },
        {
          title: 'Multi-Sensor Verification Concepts',
          description:
            'Discuss how combining heat, smoke, and light sensors reduces false alarms in real engineering.',
        },
        {
          title: 'Visual & Audible Accessibility',
          description:
            'Learn why combining LED indicators with buzzers ensures alerts remain accessible.',
        },
      ],
    },
    relatedProjectSlugs: ['rain-detection', 'smart-home', 'smart-irrigation'],
    relatedProgramPath: '/programs/electronics',
    relatedProgramLabel: 'Explore Electronics & IoT Program',
    faqs: [
      {
        question: 'Is this Fire Detection System safe to use as a real home alarm?',
        answer:
          'No. This is strictly an educational prototype designed to teach sensors, circuits, and alert logic. It is not a certified fire safety device and must never replace professional fire detection equipment.',
      },
      {
        question: 'What concepts will students learn from this project?',
        answer:
          'Students learn sensor signal reading, threshold comparison, embedded programming logic, electronic circuit wiring, and how automated alert systems combine visual and audio outputs.',
      },
      {
        question: 'Which classes is this project best suited for?',
        answer:
          'It is recommended for students in Classes 8–12 who want to move from basic LEDs into responsive sensor-driven automation.',
      },
      {
        question: 'Do students need prior microcontroller experience?',
        answer:
          'Basic familiarity with circuits or coding is helpful, though beginners can also explore the system step by step with mentor guidance.',
      },
      {
        question: 'Can this project be demonstrated safely in a school classroom?',
        answer:
          'Yes, when built and demonstrated under teacher or mentor supervision using safe educational test methods rather than open hazards.',
      },
    ],
    seoTitle: 'Fire Detection System Project for Students | Swarnim Inotecs',
    seoDescription:
      'Explore an educational fire detection prototype to learn sensor-based detection, electronic circuits, alert outputs, and automation logic at Swarnim Inotecs.',
  },
  {
    slug: 'robot-car',
    route: '/projects/robot-car',
    name: 'Robot Car',
    shortName: 'Robot Car',
    heroHeadline: 'Give Your Ideas Wheels.',
    heroDescription:
      'Explore how motors, controllers, mechanical components and programming work together to make a robot move.',
    overviewTitle: 'Where Code Meets Mechanical Motion',
    overviewDescription:
      'Building a Robot Car is one of the most memorable milestones in STEM learning. Students assemble a wheeled chassis, wire a motor driver to manage electrical current safely, and write movement commands that turn software instructions into forward motion, crisp turns, and controlled stops.',
    categoryLabel: 'Robotics · Electronics · Coding',
    categories: ['Robotics', 'Electronics', 'Coding'],
    difficulty: 'Beginner–Intermediate',
    recommendedClasses: 'Classes 7–11',
    shortDescription:
      'Discover how motors, electronic components and control systems work together to create a moving robot.',
    technologies: ['Motors', 'Motor Driver', 'Controller', 'Robotics'],
    searchKeywords: [
      'robot',
      'car',
      'rover',
      'wheels',
      'motors',
      'motor driver',
      'chassis',
      'robotics',
      'electronics',
      'coding',
    ],
    image: '/src/assets/images/project_robot_car_1795888296046.jpg',
    imageAlt:
      'Four-wheel student educational Robot Car prototype with acrylic chassis, geared DC motors, motor driver module, microcontroller, and battery holder',
    galleryVariant: 'standard',
    problemIdea: {
      heading: 'How Does Software Make Physical Wheels Turn?',
      summary:
        'Microcontrollers speak in tiny low-power digital signals, while motors require stronger electrical current to spin wheels across a floor. A Robot Car teaches students how hardware bridges and programmed logic translate simple instructions into controlled movement.',
      explorationPoints: [
        'Why a microcontroller cannot power DC motors directly and needs a motor driver',
        'How reversing polarity across a motor spins wheels backward or pivots the chassis',
        'How mechanical balance, wheel alignment, and battery placement affect steering accuracy',
        'How modular functions in code (moveForward, turnLeft, stop) simplify robotics control',
      ],
    },
    howItWorks: {
      summary:
        'Your program sends directional control signals from the controller board into a motor driver module, which routes battery power cleanly to the left and right motors to drive the wheels.',
      diagramCaption: 'Interactive Drive Architecture: Controller → Motor Driver → Motors & Movement',
      diagramNodes: [
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Runs movement code',
          icon: 'cpu',
          signalNote:
            'The controller executes programmed movement sequences and outputs directional HIGH/LOW or PWM speed signals.',
        },
        {
          id: 'motor-driver',
          label: 'Motor Driver',
          sublabel: 'Manages motor power',
          icon: 'cog',
          signalNote:
            'Acts as an electronic bridge that takes tiny logic signals and safely switches battery current for the motors.',
        },
        {
          id: 'motors',
          label: 'DC Motors',
          sublabel: 'Spin left & right wheels',
          icon: 'wheels',
          signalNote:
            'Geared DC motors convert electrical energy into torque, spinning wheels forward, backward, or in opposing directions to turn.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Power feeds the drive system',
          description:
            'A dedicated battery pack supplies the energy needed for both logic control and motor rotation.',
        },
        {
          number: '02',
          title: 'Controller sends directional logic',
          description:
            'Student code sets output pins to specify forward drive, reverse, left turn, right turn, or brake.',
        },
        {
          number: '03',
          title: 'Motor driver amplifies control signals',
          description:
            'The driver module routes current safely to each motor pair according to the controller inputs.',
        },
        {
          number: '04',
          title: 'Motors rotate the wheels',
          description:
            'Coordinated wheel speed and direction translate software commands into smooth physical motion.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'Mechanical structure, electrical power management, and programmable intelligence unite in one platform.',
    componentsDisclaimer:
      'Component list is for educational reference only. Specific chassis and electronics vary across learning programs and are not guaranteed as supplied items.',
    components: [
      {
        name: 'Robot Chassis',
        role: 'Lightweight structural frame that holds motors, battery pack, and circuit boards.',
      },
      {
        name: 'Geared DC Motors & Wheels',
        role: 'Provide balanced torque and traction for smooth forward and turning motion.',
      },
      {
        name: 'Motor Driver Module',
        role: 'Controls motor direction and speed safely using H-bridge circuitry.',
      },
      {
        name: 'Controller Board',
        role: 'Stores and executes the student program governing every maneuver.',
      },
      {
        name: 'Battery Pack',
        role: 'Supplies portable power for untethered testing on tables or floors.',
      },
      {
        name: 'Jumper Wires & Fasteners',
        role: 'Keep mechanical mounts secure and electrical signals neatly organized.',
      },
    ],
    buildProcess: [
      {
        number: '01',
        title: 'Understand the Robot',
        description:
          'Review every mechanical and electronic part and map how power and logic flow separately.',
      },
      {
        number: '02',
        title: 'Assemble Components',
        description:
          'Mount the geared motors, wheels, caster or 4WD axles, and spacers onto the chassis frame.',
      },
      {
        number: '03',
        title: 'Connect Electronics',
        description:
          'Wire the motor driver to the motors, controller pins, and battery power with common ground.',
      },
      {
        number: '04',
        title: 'Explore Motor Control',
        description:
          'Verify wheel rotation directions individually before running full multi-wheel maneuvers.',
      },
      {
        number: '05',
        title: 'Program Movement',
        description:
          'Write clean movement functions for driving straight, turning corners, and stopping on cue.',
      },
      {
        number: '06',
        title: 'Test and Improve',
        description:
          'Run timed path challenges, fine-tune motor balance, and prepare the chassis for future sensors.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Mechanical Assembly',
        description:
          'Develop spatial reasoning by mounting motors, wheels, and boards with clean weight distribution.',
      },
      {
        title: 'Motor Control Systems',
        description:
          'Understand H-bridge motor drivers, polarity reversal, and speed modulation concepts.',
      },
      {
        title: 'Power Management',
        description:
          'Learn why motor loads require proper power planning and shared ground references.',
      },
      {
        title: 'Modular Robotics Code',
        description:
          'Structure reusable functions that turn complex driving patterns into clean readable programs.',
      },
      {
        title: 'Iterative Debugging',
        description:
          'Diagnose swapped wires, drifting turns, and timing adjustments through hands-on trials.',
      },
    ],
    possibleApplications: {
      heading: 'Project Extensions & Next Steps',
      items: [
        {
          title: 'Forward & Precision Turning',
          description:
            'Navigate marked tabletop routes using calibrated movement functions.',
        },
        {
          title: 'Speed Control',
          description:
            'Explore pulse-width modulation (PWM) to vary driving speed smoothly.',
        },
        {
          title: 'Remote Control Concepts',
          description:
            'Introduce wireless communication modules to steer the rover interactively.',
        },
        {
          title: 'Obstacle Awareness',
          description:
            'Upgrade the same chassis with a front-mounted distance sensor to build an autonomous rover.',
        },
      ],
    },
    relatedProjectSlugs: ['obstacle-avoiding-robot', 'smart-home', 'python-projects'],
    relatedProgramPath: '/programs/robotics',
    relatedProgramLabel: 'Explore Robotics Program',
    faqs: [
      {
        question: 'What will students learn while building a Robot Car?',
        answer:
          'Students explore mechanical assembly, DC motors, motor driver circuitry, battery power management, and how programming translates directly into physical movement.',
      },
      {
        question: 'Which classes can explore the Robot Car project?',
        answer:
          'Students from Classes 7–11 typically enjoy this project, with difficulty scaled from basic programmed paths to speed control and sensor upgrades.',
      },
      {
        question: 'Is previous robotics experience required?',
        answer:
          'No prior robotics experience is needed. The build progresses step by step from understanding individual components to testing coordinated motion.',
      },
      {
        question: 'Can this Robot Car be upgraded into an Obstacle Avoiding Robot later?',
        answer:
          'Yes! The Robot Car forms the mechanical and drive foundation that students can later extend with distance sensors and decision-making code.',
      },
      {
        question: 'Is this project practical for school workshops and clubs?',
        answer:
          'Yes. It naturally encourages teamwork, troubleshooting, and friendly navigation challenges in classroom and STEM lab settings.',
      },
    ],
    seoTitle: 'Robot Car Project for Students | Swarnim Inotecs',
    seoDescription:
      'Discover how motors, motor drivers, controllers, and programming work together in an educational Robot Car project for Classes 6–12 at Swarnim Inotecs.',
  },
  {
    slug: 'smart-irrigation',
    route: '/projects/smart-irrigation',
    name: 'Smart Irrigation System',
    shortName: 'Smart Irrigation',
    heroHeadline: 'Technology That Helps Plants Grow.',
    heroDescription:
      'Explore how soil sensors and automation concepts can support smarter watering systems.',
    overviewTitle: 'Connecting Environmental Data to Sustainable Automation',
    overviewDescription:
      'The Smart Irrigation System demonstrates how IoT and sensor-driven automation can solve everyday ecological challenges. Students explore how soil moisture readings inform real-time decisions—activating a demonstration watering indicator or micro-pump only when soil dryness calls for hydration.',
    categoryLabel: 'IoT · Electronics · Automation',
    categories: ['IoT', 'Electronics', 'Automation'],
    difficulty: 'Intermediate',
    recommendedClasses: 'Classes 8–12',
    shortDescription:
      'Explore how soil conditions can be monitored and used to support automated irrigation concepts.',
    technologies: ['Soil Moisture Sensor', 'Electronics', 'Automation', 'IoT'],
    searchKeywords: [
      'irrigation',
      'plant',
      'soil',
      'moisture',
      'sensor',
      'water',
      'pump',
      'relay',
      'iot',
      'agriculture',
      'automation',
    ],
    image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
    imageAlt:
      'Smart Irrigation System educational prototype with a potted green plant, soil moisture probe, relay module, compact micro-pump, and controller board',
    galleryVariant: 'compact',
    problemIdea: {
      heading: 'Why Does Blind Watering Waste Resources?',
      summary:
        'Plants require suitable soil conditions to thrive, yet manual watering on fixed guesses may overwater damp soil or overlook dry roots. Students explore how sensors can measure real soil conditions and how an automated system can respond thoughtfully.',
      explorationPoints: [
        'How moisture content changes the electrical properties measured in soil',
        'How numeric sensor data replaces guesswork with repeatable decision thresholds',
        'How relay modules safely separate controller logic from higher-current actuators',
        'How small-scale environmental prototypes mirror real-world sustainable agriculture',
      ],
    },
    howItWorks: {
      summary:
        'A soil probe continuously monitors moisture conditions, sends numeric data to the controller, and triggers a demonstration watering output or status indicator only when moisture falls below a chosen level.',
      diagramCaption: 'Interactive Automation Loop: Soil Sensor → Controller → Watering Output',
      diagramNodes: [
        {
          id: 'soil-sensor',
          label: 'Soil Sensor',
          sublabel: 'Measures moisture level',
          icon: 'sprout',
          signalNote:
            'Placed in the plant pot, the probe detects whether the surrounding soil is dry, damp, or saturated.',
        },
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Evaluates threshold data',
          icon: 'cpu',
          signalNote:
            'The program reads moisture values and checks if the soil is below the dry threshold while preventing rapid cycling.',
        },
        {
          id: 'relay-output',
          label: 'Watering Output',
          sublabel: 'Pump concept or indicator',
          icon: 'droplets',
          signalNote:
            'A relay switch activates a compact demonstration pump or LED watering indicator until moisture recovers.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Sensor measures soil condition',
          description:
            'The moisture probe samples the soil around the plant roots and produces a proportional electrical signal.',
        },
        {
          number: '02',
          title: 'Controller receives data',
          description:
            'The microcontroller converts the analog sensor reading into a numeric value that students can inspect.',
        },
        {
          number: '03',
          title: 'Program evaluates moisture level',
          description:
            'Logic compares the live value against calibrated dry and wet limits to decide if watering is needed.',
        },
        {
          number: '04',
          title: 'Output controls demonstration pump or indicator',
          description:
            'Through a relay module, the controller activates a small demonstration water pump or indicator light.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'Students examine sensing probes, switching relays, and responsible power layout around water.',
    componentsDisclaimer:
      'Components listed are educational examples only and are not guaranteed as supplied hardware kits.',
    components: [
      {
        name: 'Soil Moisture Sensor',
        role: 'Measures dryness or dampness in potted soil and sends live feedback.',
      },
      {
        name: 'Controller Board',
        role: 'Interprets moisture readings and coordinates automated switching logic.',
      },
      {
        name: 'Relay Module',
        role: 'Acts as an electrically isolated switch controlled by a low-power pin.',
      },
      {
        name: 'Demonstration Water Pump Concept',
        role: 'Models controlled water delivery (or can be substituted with an indicator LED in dry labs).',
      },
      {
        name: 'Power Supply & Wiring',
        role: 'Provides separate, well-organized power routing kept safely clear of water reservoirs.',
      },
    ],
    buildProcess: [
      {
        number: '01',
        title: 'Observe Dry vs. Wet Readings',
        description:
          'Connect the soil sensor to the controller and record numeric outputs in dry and damp soil samples.',
      },
      {
        number: '02',
        title: 'Design Threshold Hysteresis',
        description:
          'Set separate turn-on and turn-off thresholds so the output does not flicker rapidly.',
      },
      {
        number: '03',
        title: 'Test Switching With an LED First',
        description:
          'Verify automation logic safely using an indicator LED before introducing a relay or pump.',
      },
      {
        number: '04',
        title: 'Integrate Relay & Output',
        description:
          'Connect the relay module cleanly and verify timing intervals and moisture cutoff behavior.',
      },
      {
        number: '05',
        title: 'Evaluate & Document Results',
        description:
          'Log how moisture readings respond over time and discuss water-conservation improvements.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Sensors & Calibration',
        description:
          'Learn how real environmental variables are sampled and mapped to meaningful thresholds.',
      },
      {
        title: 'Data-Driven Decisions',
        description:
          'Use measured numbers rather than guesswork to guide automated behavior.',
      },
      {
        title: 'Automation & Relays',
        description:
          'Understand how low-voltage microcontrollers safely control external loads via relay modules.',
      },
      {
        title: 'Programming Logic',
        description:
          'Write clean feedback loops with timers and threshold bands to avoid rapid switching.',
      },
      {
        title: 'IoT & Environmental Awareness',
        description:
          'Connect practical engineering concepts with sustainable resource management.',
      },
    ],
    possibleApplications: {
      heading: 'Possible Applications & Extensions',
      items: [
        {
          title: 'Classroom Potted Plant Monitor',
          description:
            'Alert students visually when a classroom plant needs water without requiring a pump.',
        },
        {
          title: 'Rain-Aware Irrigation Concept',
          description:
            'Combine a soil probe with a rain sensor so watering pauses automatically on rainy days.',
        },
        {
          title: 'IoT Moisture Logging',
          description:
            'Explore how connected agricultural systems track soil trends across days and seasons.',
        },
      ],
    },
    relatedProjectSlugs: ['rain-detection', 'smart-home', 'fire-detection'],
    relatedProgramPath: '/programs/electronics',
    relatedProgramLabel: 'Explore Electronics & IoT Program',
    faqs: [
      {
        question: 'What do students learn from building a Smart Irrigation System?',
        answer:
          'Students explore soil sensing, reading analog data, threshold logic, relay switching, and how IoT automation supports smarter environmental care.',
      },
      {
        question: 'Which classes is this project recommended for?',
        answer:
          'It is designed as an intermediate project ideal for Classes 8–12, especially after students have explored basic circuits and sensor inputs.',
      },
      {
        question: 'Can the project be explored without using water in a classroom?',
        answer:
          'Yes. Students can first test moisture thresholds with a damp sponge and use an LED indicator to model pump activation cleanly before demonstrating a water pump concept.',
      },
      {
        question: 'Does Swarnim Inotecs sell or guarantee specific irrigation kits?',
        answer:
          'No hardware checkout or fixed kit bundle is offered here. Components shown represent the educational concepts students explore during guided learning.',
      },
      {
        question: 'Is this project suitable for science and STEM exhibitions?',
        answer:
          'Yes. Its connection to sustainability and water conservation makes it an engaging, relatable showcase topic for school projects.',
      },
    ],
    seoTitle: 'Smart Irrigation System Project for Students | Swarnim Inotecs',
    seoDescription:
      'Explore a Smart Irrigation educational project teaching soil moisture sensors, IoT automation, relay concepts, and environmental problem-solving at Swarnim Inotecs.',
  },
  {
    slug: 'obstacle-avoiding-robot',
    route: '/projects/obstacle-avoiding-robot',
    name: 'Obstacle Avoiding Robot',
    shortName: 'Obstacle Avoiding Robot',
    heroHeadline: 'A Robot That Explores Its Surroundings.',
    heroDescription:
      'Discover how distance sensors, programming logic and motor control can help a robot respond to obstacles.',
    overviewTitle: 'From Remote Movement to Autonomous Decision-Making',
    overviewDescription:
      'The Obstacle Avoiding Robot takes mobile robotics to the next level by adding perception and autonomy. Equipped with a front-facing distance sensor, the robot continuously measures clear space ahead, detects approaching barriers, pauses to decide a new route, and steers smoothly around obstacles on its own.',
    categoryLabel: 'Robotics · Coding · Electronics',
    categories: ['Robotics', 'Coding', 'Electronics', 'Automation'],
    difficulty: 'Intermediate',
    recommendedClasses: 'Classes 8–12',
    shortDescription:
      'Explore how a robot can detect nearby obstacles and respond through sensors and programmed logic.',
    technologies: ['Distance Sensor', 'Motors', 'Robotics', 'Programming'],
    searchKeywords: [
      'obstacle',
      'avoiding',
      'robot',
      'autonomous',
      'rover',
      'ultrasonic',
      'distance',
      'sensor',
      'motors',
      'robotics',
      'programming',
    ],
    image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    imageAlt:
      'Autonomous Obstacle Avoiding Robot rover prototype featuring an ultrasonic distance sensor, aluminum chassis, wheels, and microcontroller board',
    galleryVariant: 'wide',
    problemIdea: {
      heading: 'How Does a Machine Navigate Without a Human Driver?',
      summary:
        'Autonomous vehicles and warehouse robots rely on a continuous cycle of sensing, deciding, and acting. Students discover how even a single distance sensor paired with thoughtful decision code lets a small rover explore a room independently.',
      explorationPoints: [
        'How ultrasonic distance sensors measure space using timed sound-wave reflections',
        'How raw echo timing converts into readable centimeter measurements in code',
        'How conditional branching lets the robot choose stop, reverse, or turn maneuvers',
        'How real-world friction, angle of reflection, and turning duration require iterative tuning',
      ],
    },
    howItWorks: {
      summary:
        'In a fast, repeating feedback loop, the front distance sensor measures open space ahead, the controller checks whether an object is too close, and the motor driver immediately steers the rover onto a clear path.',
      diagramCaption: 'Autonomous Control Loop: Distance Sensor → Controller → Motor Response',
      diagramNodes: [
        {
          id: 'distance-sensor',
          label: 'Distance Sensor',
          sublabel: 'Measures space ahead',
          icon: 'radar',
          signalNote:
            'Emits high-frequency ultrasonic pulses and measures how long the echo takes to bounce back from nearby objects.',
        },
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Processes & decides',
          icon: 'cpu',
          signalNote:
            'Converts echo duration into distance and evaluates: Is path clear? If blocked, select a turning maneuver.',
        },
        {
          id: 'motor-driver',
          label: 'Motor Driver',
          sublabel: 'Routes drive commands',
          icon: 'cog',
          signalNote:
            'Translates the controller decision into forward drive, reverse, or opposing-wheel rotation signals.',
        },
        {
          id: 'motor-response',
          label: 'Motor Response',
          sublabel: 'Steers around barrier',
          icon: 'wheels',
          signalNote:
            'The wheels brake, pivot away from the detected barrier, and resume exploring once the path ahead is clear.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Distance sensor gathers information',
          description:
            'The front sensor continuously checks how many centimeters of open space exist ahead of the rover.',
        },
        {
          number: '02',
          title: 'Controller processes input',
          description:
            'The microcontroller calculates distance from the sensor pulse timing in real time.',
        },
        {
          number: '03',
          title: 'Program evaluates conditions',
          description:
            'If distance exceeds the safety margin, the robot drives forward; if an obstacle is detected, it enters avoidance mode.',
        },
        {
          number: '04',
          title: 'Robot responds through motor control',
          description:
            'The motor driver halts forward motion, backs up slightly, pivots to a clearer heading, and continues moving.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'Combines a wheeled robotics chassis with active distance sensing and autonomous decision logic.',
    componentsDisclaimer:
      'Illustrative educational components only. Actual hardware configurations vary across programs and are not guaranteed supplied kits.',
    components: [
      {
        name: 'Robot Chassis',
        role: 'Stable platform supporting drive wheels, electronics, and a front sensor mount.',
      },
      {
        name: 'Motors & Wheels',
        role: 'Execute forward travel, braking, and differential turning maneuvers.',
      },
      {
        name: 'Motor Driver',
        role: 'Bridges controller outputs to battery power for independent left/right motor control.',
      },
      {
        name: 'Distance Sensor (Ultrasonic)',
        role: 'Measures proximity to walls, boxes, or tabletop barriers without physical contact.',
      },
      {
        name: 'Controller Board',
        role: 'Runs the sense–decide–act loop at the heart of autonomous navigation.',
      },
      {
        name: 'Power Pack',
        role: 'Provides dependable portable voltage for both sensing and motor movement.',
      },
    ],
    buildProcess: [
      {
        number: '01',
        title: 'Verify Drive Chassis First',
        description:
          'Confirm forward, reverse, left, and right motor functions work reliably before adding sensors.',
      },
      {
        number: '02',
        title: 'Mount & Test the Distance Sensor',
        description:
          'Position the ultrasonic sensor at the front bumper and verify accurate distance readouts.',
      },
      {
        number: '03',
        title: 'Write Avoidance Logic',
        description:
          'Implement clear conditional rules linking safe distance thresholds to motor actions.',
      },
      {
        number: '04',
        title: 'Build a Tabletop Obstacle Course',
        description:
          'Arrange everyday boxes or books to test straight barriers, corners, and narrow turns.',
      },
      {
        number: '05',
        title: 'Tune Turning & Stopping Margins',
        description:
          'Refine braking distance, turn duration, and sensor mounting angle through repeated trials.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Distance Sensing',
        description:
          'Understand echo-based distance calculation and real-world sensor field-of-view limits.',
      },
      {
        title: 'Autonomous Programming Logic',
        description:
          'Design closed-loop algorithms that make independent decisions based on live inputs.',
      },
      {
        title: 'Motor Control Coordination',
        description:
          'Synchronize braking, reversing, and differential turning smoothly.',
      },
      {
        title: 'Systems Integration',
        description:
          'Debug hardware and software together when mechanical, electrical, and logic layers interact.',
      },
      {
        title: 'Structured Problem Solving',
        description:
          'Handle edge cases like tight corners or angled surfaces through methodical iteration.',
      },
    ],
    possibleApplications: {
      heading: 'Real-World Connections & Extensions',
      items: [
        {
          title: 'Scanning Sensor Head',
          description:
            'Mount the distance sensor on a servo motor so the robot looks left and right before choosing a turn.',
        },
        {
          title: 'Autonomous Delivery Concepts',
          description:
            'Connect student robotics logic with how warehouse and campus delivery robots avoid barriers.',
        },
        {
          title: 'Multi-Sensor Navigation',
          description:
            'Combine obstacle sensing with line-following sensors for guided path navigation.',
        },
      ],
    },
    relatedProjectSlugs: ['robot-car', 'smart-home', 'python-projects'],
    relatedProgramPath: '/programs/robotics',
    relatedProgramLabel: 'Explore Robotics Program',
    faqs: [
      {
        question: 'How is this different from the basic Robot Car project?',
        answer:
          'While the Robot Car focuses on assembly and programmed movement paths, the Obstacle Avoiding Robot adds an active distance sensor and autonomous decision logic so the robot reacts to its environment on its own.',
      },
      {
        question: 'Which classes can explore the Obstacle Avoiding Robot?',
        answer:
          'It is an intermediate robotics project well suited for students in Classes 8–12 who are ready to combine sensors, motor drivers, and conditional code.',
      },
      {
        question: 'Is prior experience required before attempting this project?',
        answer:
          'Basic familiarity with coding or simple circuits helps, though students learn the building blocks progressively through our structured robotics track.',
      },
      {
        question: 'Does the robot use artificial intelligence?',
        answer:
          'This prototype uses deterministic sensor-and-rule logic—a clear stepping stone toward understanding how autonomous machines perceive surroundings before exploring AI concepts.',
      },
      {
        question: 'Can students showcase this project in school tech fairs?',
        answer:
          'Yes. Watching an autonomous robot navigate around live barriers makes it an exciting, interactive centerpiece for student technology showcases.',
      },
    ],
    seoTitle: 'Obstacle Avoiding Robot Project for Students | Swarnim Inotecs',
    seoDescription:
      'Discover how distance sensors, programming logic, and motor control power an Obstacle Avoiding Robot project for students in Classes 6–12 at Swarnim Inotecs.',
  },
  {
    slug: 'smart-home',
    route: '/projects/smart-home',
    name: 'Smart Home Automation',
    shortName: 'Smart Home',
    heroHeadline: 'Make Everyday Things Smarter.',
    heroDescription:
      'Explore connected devices, sensors and automation concepts that make everyday environments more interactive.',
    overviewTitle: 'Designing Responsive Spaces With Connected Sensors',
    overviewDescription:
      'Smart Home Automation shows students how multiple everyday conveniences—motion-activated lighting, room temperature awareness, and sensor-driven alerts—work together as one coordinated system. Learners explore how sensors, controllers, and programmed rules make spaces more energy-conscious and interactive.',
    categoryLabel: 'IoT · Electronics · Automation',
    categories: ['IoT', 'Electronics', 'Automation'],
    difficulty: 'Intermediate',
    recommendedClasses: 'Classes 9–12',
    shortDescription:
      'Discover how sensors, controllers and connected devices can be used to explore smart home automation.',
    technologies: ['IoT', 'Electronics', 'Sensors', 'Automation'],
    searchKeywords: [
      'smart',
      'home',
      'automation',
      'iot',
      'motion',
      'light',
      'temperature',
      'sensor',
      'connected',
      'electronics',
    ],
    image: '/src/assets/images/project_smart_home_1795888296670.jpg',
    imageAlt:
      'Miniature architectural Smart Home Automation prototype with glowing LED room lighting, motion sensor, temperature module, and connected microcontroller board',
    galleryVariant: 'tall',
    problemIdea: {
      heading: 'How Do Everyday Spaces Respond Automatically to People?',
      summary:
        'Leaving lights running in empty rooms or manually checking environmental comfort wastes attention and energy. Smart home prototypes let students design safe low-voltage models that observe room activity and trigger thoughtful automated actions.',
      explorationPoints: [
        'How passive infrared (PIR) motion sensors detect presence without using cameras',
        'How temperature and light sensors turn room conditions into structured digital inputs',
        'How one controller can coordinate several independent inputs and outputs simultaneously',
        'How connected systems thinking scales from a tabletop model to real smart buildings',
      ],
    },
    howItWorks: {
      summary:
        'Multiple low-voltage sensors continuously stream environmental cues into a central controller. Student-written automation rules decide which lights, indicators, or alerts should respond.',
      diagramCaption:
        'Interactive Systems Flow: Sensor → Input → Controller → Program → Output → Connected System',
      diagramNodes: [
        {
          id: 'sensor',
          label: 'Sensor',
          sublabel: 'Motion, light, temp',
          icon: 'home',
          signalNote:
            'Motion, light, or temperature sensors observe occupancy and ambient comfort inside the model room.',
        },
        {
          id: 'controller',
          label: 'Controller',
          sublabel: 'Processes inputs',
          icon: 'cpu',
          signalNote:
            'Gathers signals from multiple pins and runs multi-condition automation rules cleanly.',
        },
        {
          id: 'automation',
          label: 'Automation',
          sublabel: 'Applies smart rules',
          icon: 'sliders',
          signalNote:
            'Example rule: If motion is detected AND ambient light is low, turn on the hallway LED for 15 seconds.',
        },
        {
          id: 'output',
          label: 'Connected Output',
          sublabel: 'Lights, alerts & display',
          icon: 'sparkles',
          signalNote:
            'Drives miniature room LEDs, indicator displays, or connected dashboard concepts safely at low voltage.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Sensor observes the environment',
          description:
            'A motion, ambient light, or temperature sensor captures real-time room activity.',
        },
        {
          number: '02',
          title: 'Input signal reaches the controller',
          description:
            'The controller board reads digital and analog channels continuously.',
        },
        {
          number: '03',
          title: 'Program evaluates automation rules',
          description:
            'Multi-condition logic combines inputs—such as motion plus darkness—before triggering an action.',
        },
        {
          number: '04',
          title: 'Output responds across the connected model',
          description:
            'Low-voltage room LEDs, fan indicators, or alerts activate smoothly to demonstrate smart control.',
        },
      ],
    },
    componentsSectionTitle: 'Possible Components Explored',
    componentsSectionSubtitle:
      'All classroom explorations use safe low-voltage educational electronics rather than household mains wiring.',
    componentsDisclaimer:
      'Educational model components only. Never connect beginner prototyping boards directly to household high-voltage mains electricity.',
    components: [
      {
        name: 'PIR Motion & Ambient Light Sensors',
        role: 'Detect movement and brightness changes to drive automatic lighting logic.',
      },
      {
        name: 'Temperature Sensor Module',
        role: 'Samples ambient warmth to demonstrate climate awareness and comfort alerts.',
      },
      {
        name: 'Controller Board (or Wi-Fi Capable Board)',
        role: 'Coordinates multiple sensors, timers, and connected device concepts.',
      },
      {
        name: 'Low-Voltage LEDs & Indicators',
        role: 'Safely represent room lights, status panels, and smart appliance states.',
      },
      {
        name: 'Architectural Model Base & Wiring',
        role: 'Brings the prototype to life as a clear multi-room visual demonstration.',
      },
    ],
    projectExamples: {
      heading: 'Smart Home Concept Modules Students Can Explore',
      subtitle:
        'Start with a single automated room feature and combine modules as confidence grows.',
      items: [
        {
          title: 'Automatic Light Concept',
          description:
            'Turn miniature room LEDs on automatically when darkness falls or movement enters a hallway.',
        },
        {
          title: 'Motion Detection',
          description:
            'Use a PIR sensor to count room entries or wake an indicator when someone approaches.',
        },
        {
          title: 'Smart Temperature Monitoring',
          description:
            'Read ambient temperature continuously and display comfort zones or cooling indicators.',
        },
        {
          title: 'Sensor-Based Alert',
          description:
            'Trigger a clear notification LED or chime when a model door opens or a sensor threshold changes.',
        },
        {
          title: 'Connected Device Concepts',
          description:
            'Explore how local devices communicate status updates across a simple network interface.',
        },
      ],
    },
    buildProcess: [
      {
        number: '01',
        title: 'Choose Your Smart Room Scenario',
        description:
          'Define one clear everyday problem—like hallway lighting or temperature awareness.',
      },
      {
        number: '02',
        title: 'Test Each Sensor Individually',
        description:
          'Verify motion, light, or temperature readings separately before combining circuits.',
      },
      {
        number: '03',
        title: 'Design Combined Automation Logic',
        description:
          'Write clean rules with timers and multi-input conditions so actions feel natural.',
      },
      {
        number: '04',
        title: 'Wire Inside the Model Layout',
        description:
          'Route safe low-voltage LEDs and sensors neatly inside a tabletop house model.',
      },
      {
        number: '05',
        title: 'Demonstrate & Refine',
        description:
          'Walk through live scenarios, adjust sensitivity timers, and showcase energy-saving logic.',
      },
    ],
    learningOutcomes: [
      {
        title: 'IoT Foundations',
        description:
          'Understand how sensors, controllers, and communication pathways form connected systems.',
      },
      {
        title: 'Multi-Sensor Coordination',
        description:
          'Combine readings from more than one sensor to make smarter, context-aware decisions.',
      },
      {
        title: 'Automation Design',
        description:
          'Build timer-based and condition-based behaviors that reduce energy waste.',
      },
      {
        title: 'Structured Programming',
        description:
          'Manage multiple states cleanly without blocking responsiveness across inputs.',
      },
      {
        title: 'Systems Thinking',
        description:
          'See how hardware layout, software rules, and human usability fit together.',
      },
    ],
    possibleApplications: {
      heading: 'Where These Concepts Appear in Real Life',
      items: [
        {
          title: 'Energy-Efficient Classrooms & Offices',
          description:
            'Occupancy-based lighting reduces electricity waste in modern schools and workspaces.',
        },
        {
          title: 'Accessible Living Spaces',
          description:
            'Automated lighting and alerts make everyday environments easier to navigate.',
        },
        {
          title: 'Environmental Monitoring',
          description:
            'Smart buildings continuously track indoor temperature and airflow for comfort.',
        },
      ],
    },
    relatedProjectSlugs: ['smart-irrigation', 'rain-detection', 'web-projects'],
    relatedProgramPath: '/programs/electronics',
    relatedProgramLabel: 'Explore Electronics & IoT Program',
    faqs: [
      {
        question: 'Does this project involve working with dangerous household electricity?',
        answer:
          'No. Student prototypes strictly use safe low-voltage educational electronics (such as 5V LEDs and sensors) to model smart home concepts safely.',
      },
      {
        question: 'Which classes can explore Smart Home Automation?',
        answer:
          'This intermediate project is well suited for students in Classes 9–12, or Class 8 learners who have already completed introductory sensor projects.',
      },
      {
        question: 'Do students have to build all five smart home modules at once?',
        answer:
          'Not at all. Students typically start with one feature—such as automatic lighting—and layer additional sensors as their skills grow.',
      },
      {
        question: 'What core skills does this project strengthen?',
        answer:
          'Students strengthen IoT thinking, sensor integration, conditional programming, electronics organization, and systems-level problem solving.',
      },
      {
        question: 'Can this be showcased as a team project at school?',
        answer:
          'Yes. Teams can divide responsibilities across model design, sensor wiring, automation code, and presentation.',
      },
    ],
    seoTitle: 'Smart Home Automation Project for Students | Swarnim Inotecs',
    seoDescription:
      'Explore Smart Home Automation concepts including motion detection, automatic lighting, temperature monitoring, and IoT systems thinking at Swarnim Inotecs.',
  },
  {
    slug: 'python-projects',
    route: '/projects/python-projects',
    name: 'Python Mini Projects',
    shortName: 'Python Projects',
    heroHeadline: 'Ideas. Logic. Python.',
    heroDescription:
      'Learn programming by creating small interactive applications, games and useful tools.',
    overviewTitle: 'Building Confidence Through Real Programs That Run',
    overviewDescription:
      'Instead of memorizing syntax in isolation, students learn Python by building interactive tools they can immediately run, test, and customize. From calculators and quiz games to personal trackers, each mini project turns abstract concepts like loops, conditionals, and functions into working software.',
    categoryLabel: 'Coding · Programming · Logic',
    categories: ['Coding'],
    difficulty: 'Beginner',
    recommendedClasses: 'Classes 6–12',
    shortDescription:
      'Create interactive applications and small programs while learning programming fundamentals and problem-solving.',
    technologies: ['Python', 'Logic', 'Programming'],
    searchKeywords: [
      'python',
      'coding',
      'programming',
      'calculator',
      'quiz',
      'game',
      'todo',
      'logic',
      'variables',
      'loops',
      'functions',
      'software',
    ],
    image: '/src/assets/images/project_python_coding_1795888297994.jpg',
    imageAlt:
      'Minimalist desk setup showing a laptop running clean Python code and an interactive terminal game beside a notebook with flowchart logic sketches',
    galleryVariant: 'standard',
    problemIdea: {
      heading: 'Why Do Real Programs Teach Faster Than Memorizing Syntax?',
      summary:
        'When students build a guessing game or quiz app from scratch, every line of code has an immediate purpose. Bugs become puzzles to solve, and seeing a program respond to real user input builds lasting programming intuition.',
      explorationPoints: [
        'How to break an everyday idea into clear step-by-step inputs, rules, and outputs',
        'How variables store scores, tasks, or calculations while a program runs',
        'How conditions and loops let software adapt to user choices cleanly',
        'How debugging error messages builds calm, analytical problem-solving habits',
      ],
    },
    howItWorks: {
      summary:
        'Every interactive Python mini project follows a clear software execution cycle: accept user input, apply structured logic and reusable functions, update stored state, and print clear feedback.',
      diagramCaption: 'Software Execution Flow: User Input → Logic & Loops → Functions → Live Output',
      diagramNodes: [
        {
          id: 'user-input',
          label: 'User Input',
          sublabel: 'Commands & choices',
          icon: 'code',
          signalNote:
            'The program prompts the user for numbers, quiz answers, menu choices, or task items.',
        },
        {
          id: 'logic-loops',
          label: 'Logic & Loops',
          sublabel: 'If/else & repetition',
          icon: 'sliders',
          signalNote:
            'Conditional rules validate input, check answers, and keep the app running until the user chooses to exit.',
        },
        {
          id: 'functions-state',
          label: 'Functions & Data',
          sublabel: 'Lists, dicts & state',
          icon: 'cpu',
          signalNote:
            'Clean functions organize calculations, update scores or task lists, and keep code readable.',
        },
        {
          id: 'output',
          label: 'Interactive Output',
          sublabel: 'Clear user feedback',
          icon: 'sparkles',
          signalNote:
            'Formatted results, hints, scores, or summaries appear immediately so users can keep interacting.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Define inputs and goals',
          description:
            'Decide what the user enters and what helpful result or game response the program should produce.',
        },
        {
          number: '02',
          title: 'Sketch the logic flowchart',
          description:
            'Map out decisions, repeating loops, and edge cases on paper before writing code.',
        },
        {
          number: '03',
          title: 'Write clean modular Python',
          description:
            'Use descriptive variable names, conditional checks, and reusable functions.',
        },
        {
          number: '04',
          title: 'Test edge cases & polish UX',
          description:
            'Try unexpected inputs, fix logic bugs, and make prompts friendly and clear.',
        },
      ],
    },
    componentsSectionTitle: 'Core Programming Building Blocks',
    componentsSectionSubtitle:
      'No specialized hardware required—just a computer, Python, curiosity, and structured problem solving.',
    componentsDisclaimer:
      'Students explore these software concepts using standard Python learning environments guided during sessions.',
    components: [
      {
        name: 'Variables & Data Types',
        role: 'Store user inputs, scores, prices, text entries, and status flags cleanly.',
      },
      {
        name: 'Conditional Logic (if / elif / else)',
        role: 'Guide program decisions based on user answers, comparisons, or menu choices.',
      },
      {
        name: 'Loops (for / while)',
        role: 'Power multi-round games, menu menus, retries, and list processing.',
      },
      {
        name: 'Functions',
        role: 'Break larger programs into clean, reusable building blocks that are easy to test.',
      },
      {
        name: 'Lists & Dictionaries',
        role: 'Organize quiz questions, to-do items, or categorized expenses.',
      },
    ],
    projectExamples: {
      heading: 'Python Mini Projects Students Can Build',
      subtitle:
        'Each small application sharpens a distinct set of logic, data, and user-interaction skills.',
      items: [
        {
          title: 'Calculator',
          description:
            'Perform arithmetic operations cleanly with input validation and clear error handling.',
        },
        {
          title: 'Number Guessing Game',
          description:
            'Use random numbers, loops, and high/low hints to create a replayable logic game.',
        },
        {
          title: 'Quiz Application',
          description:
            'Store questions, check answers, track live scores, and display a final summary.',
        },
        {
          title: 'To-Do List',
          description:
            'Add, view, mark complete, and remove tasks using Python lists and menu loops.',
        },
        {
          title: 'Simple Expense Tracker',
          description:
            'Record daily spending categories and calculate totals with clean structured summaries.',
        },
        {
          title: 'Text-Based Game',
          description:
            'Combine storytelling, branching choices, and player state into an interactive adventure.',
        },
      ],
    },
    buildProcess: [
      {
        number: '01',
        title: 'Pick a Clear Problem',
        description:
          'Start with a focused idea like a quiz or expense helper with well-defined features.',
      },
      {
        number: '02',
        title: 'Outline Steps in Plain English',
        description:
          'Write simple pseudocode before translating each step into Python syntax.',
      },
      {
        number: '03',
        title: 'Build a Working Version One',
        description:
          'Get the core feature running end-to-end before adding bonus options or scoring.',
      },
      {
        number: '04',
        title: 'Test & Debug Carefully',
        description:
          'Enter unexpected values, read tracebacks calmly, and refine edge-case handling.',
      },
      {
        number: '05',
        title: 'Add Personal Features & Share',
        description:
          'Customize difficulty modes, categories, or helpful formatting and demo your program.',
      },
    ],
    learningOutcomes: [
      {
        title: 'Variables & State',
        description:
          'Track and update information reliably throughout an interactive program.',
      },
      {
        title: 'Conditions & Branching',
        description:
          'Make software respond intelligently to user choices and changing values.',
      },
      {
        title: 'Loops & Repetition',
        description:
          'Automate repeated checks, game rounds, and multi-item data processing.',
      },
      {
        title: 'Functions & Structure',
        description:
          'Write clean, readable code organized into logical reusable components.',
      },
      {
        title: 'Algorithmic Logic',
        description:
          'Break unfamiliar problems down into smaller, testable steps.',
      },
      {
        title: 'Debugging Confidence',
        description:
          'Learn to diagnose and resolve code errors independently.',
      },
    ],
    possibleApplications: {
      heading: 'Where Python Fundamentals Lead Next',
      items: [
        {
          title: 'Data & Scientific Exploration',
          description:
            'Python is widely used for data analysis, graphing, and classroom math modeling.',
        },
        {
          title: 'Artificial Intelligence Foundations',
          description:
            'Strong Python logic prepares upper-grade students to explore AI and machine learning.',
        },
        {
          title: 'Everyday Automation Scripts',
          description:
            'Automate repetitive file organization, study flashcards, or calculation workflows.',
        },
      ],
    },
    relatedProjectSlugs: ['web-projects', 'obstacle-avoiding-robot', 'robot-car'],
    relatedProgramPath: '/programs/coding',
    relatedProgramLabel: 'Explore Coding & Programming Track',
    faqs: [
      {
        question: 'Can complete beginners start with Python Mini Projects?',
        answer:
          'Yes! Python has clear, readable syntax that makes it an ideal first text-based programming language for beginners.',
      },
      {
        question: 'Which classes are Python Mini Projects suitable for?',
        answer:
          'Students from Classes 6–12 can explore Python projects at different depths—from simple calculators and guessing games in middle school to structured utilities in senior classes.',
      },
      {
        question: 'Can students practice Python projects at home?',
        answer:
          'Yes. Because Python runs on standard laptops and desktops without special hardware, students can easily continue experimenting and refining programs at home.',
      },
      {
        question: 'Will students just copy code line by line?',
        answer:
          'No. The goal is understanding logic—students plan how a program works, test changes, fix bugs, and add their own ideas.',
      },
      {
        question: 'How does Python connect to other Swarnim Inotecs tracks?',
        answer:
          'Logical thinking from Python carries directly into web development, robotics control logic, IoT automation, and Artificial Intelligence exploration.',
      },
    ],
    seoTitle: 'Python Mini Projects for Students | Swarnim Inotecs',
    seoDescription:
      'Build interactive Python mini projects like calculators, games, quizzes, and task trackers while learning variables, loops, functions, and coding logic at Swarnim Inotecs.',
  },
  {
    slug: 'web-projects',
    route: '/projects/web-projects',
    name: 'Web Development Projects',
    shortName: 'Web Projects',
    heroHeadline: 'Create Something on the Web.',
    heroDescription:
      'Explore website creation by turning ideas into interactive digital experiences.',
    overviewTitle: 'From Browser Visitor to Digital Creator',
    overviewDescription:
      'Students use websites every day—web development projects show them how to design and build those experiences themselves. Combining semantic HTML structure, responsive CSS styling, and interactive JavaScript behavior, learners create portfolios, landing pages, and useful browser-based tools.',
    categoryLabel: 'Web Development · Coding · UI Design',
    categories: ['Web Development', 'Coding'],
    difficulty: 'Beginner–Intermediate',
    recommendedClasses: 'Classes 7–12',
    shortDescription:
      'Turn ideas into digital experiences by building websites, interactive pages and beginner-friendly web applications.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Frontend Development'],
    searchKeywords: [
      'web',
      'website',
      'html',
      'css',
      'javascript',
      'frontend',
      'portfolio',
      'landing page',
      'responsive',
      'ui',
      'calculator',
      'coding',
    ],
    image: '/src/assets/images/project_web_development_1795888299183.jpg',
    imageAlt:
      'Modern desk with a silver laptop and tablet showcasing a responsive student portfolio website alongside HTML and CSS code editors',
    galleryVariant: 'compact',
    problemIdea: {
      heading: 'How Do Websites Turn Ideas Into Interactive Experiences?',
      summary:
        'A great webpage blends structure, visual craft, and interactive logic. By building real pages from scratch, students see how headings, layouts, colors, and JavaScript events work together across desktop and mobile screens.',
      explorationPoints: [
        'How semantic HTML gives a page clear structure and accessibility',
        'How modern CSS flexbox and grid layouts adapt cleanly to phones, tablets, and laptops',
        'How JavaScript listens to clicks, form entries, and state updates in real time',
        'How thoughtful visual hierarchy makes information effortless to read and navigate',
      ],
    },
    howItWorks: {
      summary:
        'Every modern frontend project combines three core web layers working in harmony inside the browser: HTML provides content structure, CSS shapes visual design and layout, and JavaScript brings interactive behavior to life.',
      diagramCaption: 'Frontend Architecture: HTML Structure → CSS Design → JavaScript Logic → Live Browser UI',
      diagramNodes: [
        {
          id: 'html-structure',
          label: 'HTML Structure',
          sublabel: 'Semantic content',
          icon: 'code',
          signalNote:
            'Defines headings, navigation, sections, images, buttons, and accessible document meaning.',
        },
        {
          id: 'css-design',
          label: 'CSS Design',
          sublabel: 'Responsive layout',
          icon: 'sliders',
          signalNote:
            'Controls typography, spacing, colors, grid alignment, and mobile responsiveness across screen sizes.',
        },
        {
          id: 'js-interactivity',
          label: 'JavaScript',
          sublabel: 'Events & logic',
          icon: 'cpu',
          signalNote:
            'Responds to clicks, calculates values, toggles views, and updates page elements dynamically.',
        },
        {
          id: 'browser-ui',
          label: 'Live Experience',
          sublabel: 'Interactive webpage',
          icon: 'globe',
          signalNote:
            'Renders smoothly on desktop and mobile browsers as a real digital project students can demonstrate.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Plan structure & wireframe',
          description:
            'Sketch sections, navigation flow, and mobile layout before writing markup.',
        },
        {
          number: '02',
          title: 'Build semantic HTML',
          description:
            'Organize headings, text, media, and controls using clean, accessible HTML elements.',
        },
        {
          number: '03',
          title: 'Style with responsive CSS',
          description:
            'Apply balanced typography, spacing, grids, and breakpoints for mobile and desktop screens.',
        },
        {
          number: '04',
          title: 'Add JavaScript interactivity',
          description:
            'Connect buttons, forms, filters, or calculators so visitors can interact directly with the page.',
        },
      ],
    },
    componentsSectionTitle: 'Core Web Technologies Explored',
    componentsSectionSubtitle:
      'Students build real browser projects using the foundational technologies of the modern web.',
    componentsDisclaimer:
      'All web projects run in standard desktop browsers and code editors without requiring paid hosting or specialized hardware.',
    components: [
      {
        name: 'Semantic HTML5',
        role: 'Creates clear document hierarchy with meaningful headers, sections, links, and alt text.',
      },
      {
        name: 'Modern CSS3 (Flexbox & Grid)',
        role: 'Builds clean, balanced layouts that adapt naturally from phones to widescreen displays.',
      },
      {
        name: 'JavaScript Fundamentals',
        role: 'Handles click events, DOM updates, calculations, and dynamic interface state.',
      },
      {
        name: 'UI & Visual Hierarchy',
        role: 'Guides color contrast, spacing rhythm, and readable typography for real users.',
      },
      {
        name: 'Browser Developer Tools',
        role: 'Helps students inspect layouts, test responsive widths, and troubleshoot code.',
      },
    ],
    projectExamples: {
      heading: 'Web Projects Students Can Create',
      subtitle:
        'Progress from clean personal pages to responsive, interactive browser applications.',
      items: [
        {
          title: 'Personal Portfolio',
          description:
            'Showcase hobbies, school achievements, and technology projects in a clean multi-section page.',
        },
        {
          title: 'Student Website',
          description:
            'Build an informational site for a science club, coding group, or favorite learning topic.',
        },
        {
          title: 'Landing Page',
          description:
            'Practice strong headlines, visual balance, feature sections, and clear calls to action.',
        },
        {
          title: 'Digital Profile',
          description:
            'Design a clean responsive profile card with curated links and structured bio details.',
        },
        {
          title: 'Interactive Calculator',
          description:
            'Combine button grids with JavaScript event handlers to perform live calculations.',
        },
        {
          title: 'Simple Web Application',
          description:
            'Create an interactive quiz, study timer, or task planner directly in the browser.',
        },
      ],
    },
    buildProcess: [
      {
        number: '01',
        title: 'Sketch the Layout',
        description:
          'Plan your hero, content blocks, and navigation on paper to keep the design focused.',
      },
      {
        number: '02',
        title: 'Write Semantic HTML',
        description:
          'Build the content structure first so every section makes sense even before styling.',
      },
      {
        number: '03',
        title: 'Craft Visual Design & Grids',
        description:
          'Style typography, colors, whitespace, and responsive layouts with CSS.',
      },
      {
        number: '04',
        title: 'Wire Interactive Features',
        description:
          'Add JavaScript handlers for buttons, toggles, calculators, or interactive filters.',
      },
      {
        number: '05',
        title: 'Test Across Screen Sizes',
        description:
          'Check mobile, tablet, and desktop views to eliminate clipping or cramped spacing.',
      },
    ],
    learningOutcomes: [
      {
        title: 'HTML Structure',
        description:
          'Author clean, accessible markup using semantic tags and logical heading levels.',
      },
      {
        title: 'CSS Layout Mastery',
        description:
          'Design balanced responsive grids, cards, and spacing systems.',
      },
      {
        title: 'JavaScript Interactivity',
        description:
          'Connect user actions to live browser updates using clean event-driven logic.',
      },
      {
        title: 'Responsive Design',
        description:
          'Ensure every website looks crisp and readable on both mobile phones and laptops.',
      },
      {
        title: 'UI Craft & Clarity',
        description:
          'Develop an eye for contrast, visual hierarchy, and user-friendly navigation.',
      },
    ],
    possibleApplications: {
      heading: 'How Students Apply Web Skills',
      items: [
        {
          title: 'Project Documentation Sites',
          description:
            'Present robotics, IoT, or science fair builds online with photos and diagrams.',
        },
        {
          title: 'School Club & Event Pages',
          description:
            'Create clean informational pages for school competitions, clubs, or exhibitions.',
        },
        {
          title: 'Interactive Study Helpers',
          description:
            'Build custom flashcards, unit converters, or formula calculators for classmates.',
        },
      ],
    },
    relatedProjectSlugs: ['python-projects', 'smart-home', 'rain-detection'],
    relatedProgramPath: '/programs/web-development',
    relatedProgramLabel: 'Explore Web Development Program',
    faqs: [
      {
        question: 'What will students learn through Web Development Projects?',
        answer:
          'Students learn HTML structure, CSS styling and responsive layout design, JavaScript interactivity, and practical UI design fundamentals.',
      },
      {
        question: 'Which classes can start building Web Development Projects?',
        answer:
          'Students in Classes 7–12 can start right away, progressing from simple personal webpages to interactive JavaScript applications.',
      },
      {
        question: 'Is previous coding experience required?',
        answer:
          'No prior coding experience is needed. Seeing visual changes immediately in the browser makes web development an encouraging starting point.',
      },
      {
        question: 'Can students work on web projects from home?',
        answer:
          'Yes. Any standard computer with a web browser and code editor lets students practice, experiment, and refine their pages between sessions.',
      },
      {
        question: 'Do students also learn how web skills connect to other tech fields?',
        answer:
          'Yes. Frontend skills pair naturally with Python coding, IoT dashboards, and AI web interfaces as students advance into higher classes.',
      },
    ],
    seoTitle: 'Web Development Projects for Students | Swarnim Inotecs',
    seoDescription:
      'Explore student web development projects—portfolios, landing pages, calculators, and interactive web apps—using HTML, CSS, and JavaScript at Swarnim Inotecs.',
  },
];

export const PROJECT_BY_SLUG: Record<string, ProjectDetailData> = Object.fromEntries(
  PROJECTS_CATALOG.map((project) => [project.slug, project]),
);

export const ALL_PROJECT_TECHNOLOGIES: string[] = Array.from(
  new Set(PROJECTS_CATALOG.flatMap((project) => project.technologies)),
).sort((a, b) => a.localeCompare(b));

export const FEATURED_PROJECT_SLUG = 'rain-detection';

export interface ProcessStageItem {
  number: string;
  label: string;
  title: string;
  description: string;
}

export const PROJECT_LEARNING_PROCESS: ProcessStageItem[] = [
  {
    number: '01',
    label: 'Discover',
    title: 'Understand the problem',
    description: 'Observe how something works in the real world and ask curious questions.',
  },
  {
    number: '02',
    label: 'Imagine',
    title: 'Think of a solution',
    description: 'Brainstorm creative ways code, sensors, or hardware could help.',
  },
  {
    number: '03',
    label: 'Design',
    title: 'Plan the project',
    description: 'Sketch layouts, circuit connections, and logical steps before building.',
  },
  {
    number: '04',
    label: 'Build',
    title: 'Create the prototype',
    description: 'Turn sketches into working code, circuits, websites, or robots.',
  },
  {
    number: '05',
    label: 'Test',
    title: 'Experiment',
    description: 'Run trials, observe unexpected behavior, and learn from every edge case.',
  },
  {
    number: '06',
    label: 'Improve',
    title: 'Make it better',
    description: 'Refine thresholds, clean up code, and strengthen reliability.',
  },
  {
    number: '07',
    label: 'Showcase',
    title: 'Present the creation',
    description: 'Explain how the system works and share insights with peers and mentors.',
  },
];

export interface StudentSkillItem {
  id: string;
  name: string;
  summary: string;
  howProjectsBuildIt: string;
  exampleSlug: string;
  exampleName: string;
}

export const STUDENT_PROJECT_SKILLS: StudentSkillItem[] = [
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    summary: 'Break unfamiliar real-world challenges into structured, solvable parts.',
    howProjectsBuildIt:
      'Every prototype begins with a real question—from detecting moisture to steering past a barrier—teaching calm troubleshooting.',
    exampleSlug: 'obstacle-avoiding-robot',
    exampleName: 'Obstacle Avoiding Robot',
  },
  {
    id: 'logical-thinking',
    name: 'Logical Thinking',
    summary: 'Connect cause, condition, and effect with clear step-by-step reasoning.',
    howProjectsBuildIt:
      'Writing conditional rules, loops, and sensor thresholds trains crisp algorithmic thinking across software and hardware.',
    exampleSlug: 'python-projects',
    exampleName: 'Python Mini Projects',
  },
  {
    id: 'creativity',
    name: 'Creativity',
    summary: 'Transform open prompts into original designs, games, and interfaces.',
    howProjectsBuildIt:
      'Students personalize layouts, build text adventures, and imagine new extensions beyond the base activity.',
    exampleSlug: 'web-projects',
    exampleName: 'Web Development Projects',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    summary: 'Understand circuits, sensors, power paths, and microcontroller inputs.',
    howProjectsBuildIt:
      'Hands-on breadboard wiring demystifies how everyday electronic devices sense and react to their environment.',
    exampleSlug: 'rain-detection',
    exampleName: 'Rain Detection System',
  },
  {
    id: 'programming',
    name: 'Programming',
    summary: 'Author clean, readable code in Python, web languages, and embedded logic.',
    howProjectsBuildIt:
      'Students move from simple scripts to structured functions that control games, web pages, and robotic movement.',
    exampleSlug: 'python-projects',
    exampleName: 'Python Mini Projects',
  },
  {
    id: 'design-thinking',
    name: 'Design Thinking',
    summary: 'Keep real users, clarity, and practical usability at the center of every build.',
    howProjectsBuildIt:
      'Wireframing websites and modeling smart spaces teaches students to design systems that feel intuitive and purposeful.',
    exampleSlug: 'smart-home',
    exampleName: 'Smart Home Automation',
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    summary: 'Collaborate across hardware wiring, coding, testing, and presentation.',
    howProjectsBuildIt:
      'Multi-part builds like robots and smart models encourage clear communication and shared ownership.',
    exampleSlug: 'robot-car',
    exampleName: 'Robot Car',
  },
  {
    id: 'experimentation',
    name: 'Experimentation',
    summary: 'Treat tests, calibration, and iteration as natural parts of discovery.',
    howProjectsBuildIt:
      'Measuring soil dryness or tuning sensor sensitivity shows students how real engineers validate ideas.',
    exampleSlug: 'smart-irrigation',
    exampleName: 'Smart Irrigation System',
  },
  {
    id: 'project-planning',
    name: 'Project Planning',
    summary: 'Sequence ideas from early sketches and milestones to a working demonstration.',
    howProjectsBuildIt:
      'Working through Discover → Design → Build → Showcase builds habits that transfer to school and future careers.',
    exampleSlug: 'fire-detection',
    exampleName: 'Fire Detection System',
  },
];

export interface ProjectLevelItem {
  level: string;
  title: string;
  tagline: string;
  highlights: string[];
  description: string;
}

export const PROJECT_PROGRESSION_LEVELS: ProjectLevelItem[] = [
  {
    level: 'Level 01',
    title: 'Explore',
    tagline: 'Simple activities · Beginner experiments',
    highlights: ['Simple activities', 'Beginner experiments', 'Curiosity-first discovery'],
    description:
      'Students build comfort with digital tools, visual logic, and straightforward input–output experiments.',
  },
  {
    level: 'Level 02',
    title: 'Create',
    tagline: 'Coding · Electronics · Mini projects',
    highlights: ['Coding fundamentals', 'Foundational electronics', 'Guided mini projects'],
    description:
      'Learners combine core programming, web pages, and early sensor circuits into complete standalone builds.',
  },
  {
    level: 'Level 03',
    title: 'Build',
    tagline: 'Robotics · IoT · Automation',
    highlights: ['Wheeled robotics', 'Connected IoT sensors', 'Automated systems'],
    description:
      'Students integrate mechanical motion, multiple sensors, and responsive logic into multi-part engineering systems.',
  },
  {
    level: 'Level 04',
    title: 'Innovate',
    tagline: 'Independent projects · Advanced applications · Capstone concepts',
    highlights: ['Independent projects', 'Advanced software & AI concepts', 'Capstone prototypes'],
    description:
      'Older students define original problems, combine disciplines, and develop self-directed capstone creations at their own pace.',
  },
];

export interface ClassRecommendationItem {
  classRange: string;
  stageLabel: string;
  focusAreas: string[];
  summary: string;
  recommendedProjectRoute: string;
  recommendedProjectName: string;
}

export const CLASS_PROJECT_RECOMMENDATIONS: ClassRecommendationItem[] = [
  {
    classRange: 'Classes 6–7',
    stageLabel: 'Curiosity & Digital Foundations',
    focusAreas: [
      'Simple coding',
      'Scratch activities',
      'Digital experiments',
      'Basic computer projects',
    ],
    summary:
      'Playful logic puzzles, introductory software tools, and guided experiments that build early technical confidence.',
    recommendedProjectRoute: '/projects/python-projects',
    recommendedProjectName: 'Explore Python Mini Projects',
  },
  {
    classRange: 'Classes 8–9',
    stageLabel: 'Code, Web & Early Electronics',
    focusAreas: [
      'Python projects',
      'Websites',
      'Basic electronics',
      'Sensor experiments',
    ],
    summary:
      'Transition from visual tools to real code, responsive web pages, and first environmental sensor circuits.',
    recommendedProjectRoute: '/projects/rain-detection',
    recommendedProjectName: 'Explore Rain Detection System',
  },
  {
    classRange: 'Class 10',
    stageLabel: 'Robotics, IoT & Connected Systems',
    focusAreas: ['Robotics', 'IoT', 'Automation', 'Web applications'],
    summary:
      'Bring hardware and software together in moving robots, smart room prototypes, and interactive web applications.',
    recommendedProjectRoute: '/projects/obstacle-avoiding-robot',
    recommendedProjectName: 'Explore Obstacle Avoiding Robot',
  },
  {
    classRange: 'Classes 11–12',
    stageLabel: 'Advanced Software & Innovation',
    focusAreas: [
      'Advanced software',
      'AI applications',
      'Capstone prototypes',
      'Innovation projects',
    ],
    summary:
      'Tackle open-ended engineering questions by combining software architecture, IoT systems, and AI concepts.',
    recommendedProjectRoute: '/projects/smart-home',
    recommendedProjectName: 'Explore Smart Home Automation',
  },
];
