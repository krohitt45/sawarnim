import type { FooterColumn, NavItemConfig, NavSubItem } from '../types';
import { PROGRAMS_DATA } from './programs';

export const PROGRAM_DROPDOWN_ITEMS: NavSubItem[] = [
  {
    label: 'All Programs',
    path: '/programs',
    description: 'Overview of every technology track for Classes 6–12',
    icon: 'Layers',
  },
  ...PROGRAMS_DATA.map((program) => ({
    label: program.title,
    path: program.path,
    description: program.category,
    icon: program.icon,
  })),
];

export const EXPLORE_DROPDOWN_ITEMS: NavSubItem[] = [
  {
    label: 'Learning Journey',
    path: '/learning-journey',
    description: 'Structured progression from Class 6 to Class 12',
    icon: 'Compass',
  },
  {
    label: 'Projects',
    path: '/projects',
    description: 'Practical builds across software, hardware, and robotics',
    icon: 'FolderKanban',
  },
  {
    label: 'Workshops',
    path: '/workshops',
    description: 'Hands-on bootcamps and school innovation sessions',
    icon: 'Wrench',
  },
];

export const STUDENTS_DROPDOWN_ITEMS: NavSubItem[] = [
  {
    label: 'Student Experience',
    path: '/students',
    description: 'Explore coding, robotics, electronics, AI & projects',
    icon: 'Sparkles',
  },
  {
    label: 'Parent Information',
    path: '/parents',
    description: 'Guide for parents & guardians on Classes 6–12 learning',
    icon: 'Layers',
  },
  {
    label: 'Explore Programs',
    path: '/programs',
    description: 'All technology tracks across software & hardware',
    icon: 'Code2',
  },
  {
    label: 'Learning Journey',
    path: '/learning-journey',
    description: 'Class-wise progression from Class 6 to Class 12',
    icon: 'Compass',
  },
  {
    label: 'Book a Free Demo',
    path: '/book-demo',
    description: 'Request an introductory demo session for your family',
    icon: 'Monitor',
  },
  {
    label: 'Enrollment Inquiry',
    path: '/enroll',
    description: 'Share student details and program interests',
    icon: 'Globe',
  },
];

export const SCHOOLS_DROPDOWN_ITEMS: NavSubItem[] = [
  {
    label: 'School Partnership',
    path: '/schools',
    description: 'Practical technology education collaboration for schools',
    icon: 'Layers',
  },
  {
    label: 'Technology Programs',
    path: '/schools/technology-programs',
    description: 'Coding, web, electronics, robotics, IoT & AI tracks',
    icon: 'Monitor',
  },
  {
    label: 'Robotics Lab',
    path: '/schools/robotics-lab',
    description: 'Hands-on robotics & innovation lab concept for campuses',
    icon: 'Bot',
  },
  {
    label: 'Workshops',
    path: '/schools/workshops',
    description: 'Activity-led school technology workshops & explorations',
    icon: 'Wrench',
  },
  {
    label: 'Partnership Model',
    path: '/schools/partnership-model',
    description: 'Collaboration approaches & implementation workflow',
    icon: 'Compass',
  },
];

export const PRIMARY_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    exact: true,
  },
  {
    id: 'students',
    label: 'Students',
    path: '/students',
    children: STUDENTS_DROPDOWN_ITEMS,
  },
  {
    id: 'programs',
    label: 'Programs',
    path: '/programs',
    children: PROGRAM_DROPDOWN_ITEMS,
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
  },
  {
    id: 'schools',
    label: 'Schools',
    path: '/schools',
    children: SCHOOLS_DROPDOWN_ITEMS,
  },
  {
    id: 'about',
    label: 'About Us',
    path: '/about',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Students & Parents',
    links: [
      { label: 'Students', path: '/students' },
      { label: 'Parents', path: '/parents' },
      { label: 'Learning Journey', path: '/learning-journey' },
      { label: 'Projects', path: '/projects' },
      { label: 'Book a Demo', path: '/book-demo' },
      { label: 'Enrollment Inquiry', path: '/enroll' },
    ],
  },
  {
    heading: 'Programs',
    links: [
      { label: 'All Programs', path: '/programs' },
      { label: 'Coding', path: '/programs/coding' },
      { label: 'Robotics', path: '/programs/robotics' },
      { label: 'Web Development', path: '/programs/web-development' },
      { label: 'AI', path: '/programs/artificial-intelligence' },
      { label: 'Electronics & IoT', path: '/programs/electronics' },
    ],
  },
  {
    heading: 'Schools',
    links: [
      { label: 'School Partnership', path: '/schools' },
      { label: 'Technology Programs', path: '/schools/technology-programs' },
      { label: 'Robotics Lab', path: '/schools/robotics-lab' },
      { label: 'Workshops', path: '/schools/workshops' },
      { label: 'Partnership Model', path: '/schools/partnership-model' },
      { label: 'Contact', path: '/schools/contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Workshops', path: '/workshops' },
      { label: 'Contact', path: '/contact' },
      { label: 'Innovation & Projects', path: '/programs/innovation-projects' },
    ],
  },
];
