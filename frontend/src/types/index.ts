export type ProgramIconName =
  | 'Monitor'
  | 'Code2'
  | 'Globe'
  | 'Network'
  | 'Cpu'
  | 'Bot'
  | 'Sparkles'
  | 'Compass'
  | 'FolderKanban'
  | 'Wrench'
  | 'Layers';

export type ProgramVisualVariant =
  | 'overview'
  | 'computer-fundamentals'
  | 'coding'
  | 'web-development'
  | 'networking'
  | 'electronics'
  | 'robotics'
  | 'artificial-intelligence'
  | 'innovation-projects';

export interface NavSubItem {
  label: string;
  path: string;
  description: string;
  icon: ProgramIconName;
}

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  exact?: boolean;
  children?: NavSubItem[];
}

export interface FooterLinkItem {
  label: string;
  path: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

export interface SocialLinkItem {
  name: string;
  href: string;
  handle: string;
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
}

export interface ProgramMeta {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  category: string;
  domainGroup: 'software' | 'hardware' | 'ai-innovation';
  gradeRange: string;
  level: string;
  tagline: string;
  summary: string;
  technologies: string[];
  focusAreas: string[];
  icon: ProgramIconName;
  visualVariant: ProgramVisualVariant;
  cardSpan?: 'featured' | 'medium' | 'compact';
  image?: string;
  imageAlt?: string;
}

export interface ProgramModule {
  number: string;
  title: string;
  summary: string;
  keyTopics: string[];
}

export interface ProgramProjectExample {
  title: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface ProgramOutcome {
  title: string;
  description: string;
}

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface InnovationStep {
  step: string;
  title: string;
  description: string;
}

export interface ProgramDetailData {
  slug: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  name: string;
  category: string;
  gradeRange: string;
  level: string;
  learningFormats: string[];
  heroHeadline: string;
  heroDescription: string;
  visualVariant: ProgramVisualVariant;
  icon: ProgramIconName;
  introHeading: string;
  introParagraphs: string[];
  whatStudentsLearn: string[];
  skills: string[];
  modulesHeading?: string;
  modulesDescription?: string;
  modules: ProgramModule[];
  processSteps?: InnovationStep[];
  projectCategories?: string[];
  practicalActivities: string[];
  projectsHeading?: string;
  projectsDescription?: string;
  projects: ProgramProjectExample[];
  outcomes: ProgramOutcome[];
  faqs: ProgramFaq[];
  relatedSlugs: string[];
}

export interface ProjectPreview {
  id: string;
  title: string;
  domain: string;
  gradeLevel: string;
  summary: string;
  programPath: string;
  image?: string;
  imageAlt?: string;
}
