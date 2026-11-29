import type { ProjectPreview } from '../types';

export const PROJECT_PREVIEWS: ProjectPreview[] = [
  {
    id: 'rain-detection-system',
    title: 'Rain Detection System',
    domain: 'Electronics & IoT',
    gradeLevel: 'Classes 6–9',
    summary:
      'A raindrop sensor circuit wired to a microcontroller and motorized canopy that detects moisture and triggers an automated protective response.',
    programPath: '/programs/electronics',
    image: '/src/assets/images/project_rain_detection_1795881426708.jpg',
    imageAlt: 'Student-built Rain Detection System with raindrop sensor plate, microcontroller board, and servo roof mechanism',
  },
  {
    id: 'obstacle-avoiding-robot',
    title: 'Obstacle Avoiding Robot',
    domain: 'Robotics',
    gradeLevel: 'Classes 7–10',
    summary:
      'An autonomous wheeled rover using ultrasonic distance sensors and real-time motor control logic to detect barriers and steer around them.',
    programPath: '/programs/robotics',
    image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    imageAlt: 'Autonomous Obstacle Avoiding Robot rover prototype with aluminum chassis and ultrasonic sensor module',
  },
  {
    id: 'smart-irrigation-system',
    title: 'Smart Irrigation System',
    domain: 'IoT & Automation',
    gradeLevel: 'Classes 8–11',
    summary:
      'An automated plant-care prototype that measures live soil moisture levels and activates a compact micro-pump only when hydration is needed.',
    programPath: '/programs/electronics',
    image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
    imageAlt: 'Smart Irrigation System prototype with potted plant, soil moisture probe, micro-pump, and microcontroller board',
  },
  {
    id: 'fire-detection-system',
    title: 'Fire Detection System',
    domain: 'Sensors & Safety',
    gradeLevel: 'Classes 7–11',
    summary:
      'A rapid-response infrared flame detection prototype combining sensor thresholds, visual warning indicators, and audible piezo alerts.',
    programPath: '/programs/electronics',
    image: '/src/assets/images/project_fire_detection_1795881428966.jpg',
    imageAlt: 'Fire Detection System prototype with infrared flame sensor, breadboard circuit, microcontroller, amber LED, and buzzer',
  },
];
