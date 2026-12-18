export type TechId =
  | 'ai'
  | 'robotics'
  | 'coding'
  | 'electronics'
  | 'iot'
  | 'networking'
  | 'webdev';

export interface TechNodeConfig {
  id: TechId;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  route: string;
  color: string;
  accentHex: number;
  emissiveHex: number;
  position: [number, number, number];
}

export const TECH_UNIVERSE_NODES: TechNodeConfig[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    shortLabel: 'AI',
    tagline: 'Neural Networks & Machine Intelligence',
    description:
      'Explore how intelligent systems learn from data, recognize patterns, and power real-world vision and language applications.',
    highlights: ['Neural Networks', 'Machine Learning', 'Computer Vision'],
    route: '/programs/artificial-intelligence',
    color: '#7C3AED',
    accentHex: 0x8b5cf6,
    emissiveHex: 0x6d28d9,
    position: [-2.35, 1.55, 0.45],
  },
  {
    id: 'robotics',
    name: 'Robotics',
    shortLabel: 'Robotics',
    tagline: 'Autonomous Mechanics & Control',
    description:
      'Design, wire, and program articulated robotic arms, autonomous rovers, and sensor-guided machines from scratch.',
    highlights: ['Kinematics', 'Servo Control', 'Autonomous Bots'],
    route: '/programs/robotics',
    color: '#F97316',
    accentHex: 0xf97316,
    emissiveHex: 0xc2410c,
    position: [2.45, 1.35, 0.3],
  },
  {
    id: 'coding',
    name: 'Coding',
    shortLabel: 'Coding',
    tagline: 'Algorithms, Logic & Software Craft',
    description:
      'Master structured problem solving, Python, and interactive software engineering through real hands-on coding challenges.',
    highlights: ['Python & Logic', 'Algorithms', 'App Foundations'],
    route: '/programs/coding',
    color: '#2563EB',
    accentHex: 0x3b82f6,
    emissiveHex: 0x1d4ed8,
    position: [-2.75, -0.15, 0.85],
  },
  {
    id: 'electronics',
    name: 'Electronics',
    shortLabel: 'Electronics',
    tagline: 'Circuits, Microcontrollers & Hardware',
    description:
      'Build working PCBs, sensor circuits, and microcontroller-driven hardware prototypes that bridge code with the physical world.',
    highlights: ['Circuit Design', 'Microcontrollers', 'Sensors & Actuators'],
    route: '/programs/electronics',
    color: '#F59E0B',
    accentHex: 0xf59e0b,
    emissiveHex: 0xb45309,
    position: [2.7, -0.35, 0.75],
  },
  {
    id: 'iot',
    name: 'IoT',
    shortLabel: 'IoT',
    tagline: 'Connected Smart Devices & Telemetry',
    description:
      'Connect sensors, smart home actuators, and cloud dashboards to automate environments with real-time wireless telemetry.',
    highlights: ['Smart Sensors', 'Wireless Signals', 'Cloud Telemetry'],
    route: '/projects/smart-home',
    color: '#10B981',
    accentHex: 0x10b981,
    emissiveHex: 0x047857,
    position: [-1.85, -1.7, 0.25],
  },
  {
    id: 'networking',
    name: 'Networking',
    shortLabel: 'Networking',
    tagline: 'Protocols, Routing & Data Flow',
    description:
      'Understand how packets travel across routers, switches, and servers to power the global internet and secure communications.',
    highlights: ['Data Packets', 'Network Topology', 'Cyber Protocols'],
    route: '/programs/networking',
    color: '#06B6D4',
    accentHex: 0x06b6d4,
    emissiveHex: 0x0e7490,
    position: [0.15, 2.15, -0.35],
  },
  {
    id: 'webdev',
    name: 'Web Development',
    shortLabel: 'Web Dev',
    tagline: 'Interactive Interfaces & Full-Stack Web',
    description:
      'Create responsive, modern web applications with clean HTML, CSS, JavaScript, and dynamic component architectures.',
    highlights: ['Modern UI/UX', 'Interactive DOM', 'Full-Stack Web'],
    route: '/programs/web-development',
    color: '#38BDF8',
    accentHex: 0x38bdf8,
    emissiveHex: 0x0284c7,
    position: [1.85, -1.75, 0.2],
  },
];

export const TECH_BY_ID: Record<TechId, TechNodeConfig> = TECH_UNIVERSE_NODES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<TechId, TechNodeConfig>
);
