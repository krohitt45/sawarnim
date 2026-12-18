import { WEBSITE_CONFIG } from '../data/website';
import { PROGRAMS_DATA } from '../data/programs';
import { PROJECT_PREVIEWS } from '../data/projects';
import { LEARNING_JOURNEY_STAGES, VALUE_STRIP_ITEMS } from '../data/homepage';

export interface RagChunk {
  id: string;
  title: string;
  content: string;
  keywords: string[];
  route?: string;
}

const KNOWLEDGE_CHUNKS: RagChunk[] = [
  {
    id: 'brand-overview',
    title: 'About Swarnim Inotecs (Swarnim Tech)',
    content: `${WEBSITE_CONFIG.brandName} (also called Swarnim Tech) — "${WEBSITE_CONFIG.primaryTagline}" ${WEBSITE_CONFIG.footerDescription} Contact email: ${WEBSITE_CONFIG.contactEmail}. Schools email: ${WEBSITE_CONFIG.schoolsEmail}. You can book a free demo at ${WEBSITE_CONFIG.ctaPath}.`,
    keywords: ['swarnim', 'inotecs', 'tech', 'about', 'contact', 'email', 'demo', 'book', 'fee', 'price'],
    route: '/about',
  },
  {
    id: 'learning-modes-schools',
    title: 'Learning Modes & School Partnerships',
    content:
      'Swarnim Inotecs offers both Online Learning and Offline Learning studio sessions for Classes 6–12, plus School Partnerships including School Technology Programs, Robotics Labs, and hands-on Workshops. Visit /book-demo to schedule a free demo session.',
    keywords: ['online', 'offline', 'school', 'lab', 'workshop', 'partnership', 'classes', '6', '7', '8', '9', '10', '11', '12', 'demo'],
    route: '/schools',
  },
  ...PROGRAMS_DATA.map((p) => ({
    id: `program-${p.id}`,
    title: `${p.title} (${p.gradeRange}, ${p.level})`,
    content: `${p.title} is for ${p.gradeRange} (${p.level}). ${p.tagline} ${p.summary} Key technologies: ${p.technologies.join(', ')}. Focus areas: ${p.focusAreas.join('; ')}. Route: ${p.path}.`,
    keywords: [
      p.id,
      p.title.toLowerCase(),
      p.shortTitle.toLowerCase(),
      p.category.toLowerCase(),
      p.gradeRange.toLowerCase(),
      ...p.technologies.map((t) => t.toLowerCase()),
    ],
    route: p.path,
  })),
  ...PROJECT_PREVIEWS.map((proj) => ({
    id: `project-${proj.id}`,
    title: `Student Project: ${proj.title} (${proj.domain})`,
    content: `${proj.title} (${proj.domain}, ${proj.gradeLevel}): ${proj.summary} Related program: ${proj.programPath}.`,
    keywords: ['project', 'projects', proj.title.toLowerCase(), proj.domain.toLowerCase(), proj.gradeLevel.toLowerCase()],
    route: '/projects',
  })),
  ...LEARNING_JOURNEY_STAGES.map((stage) => ({
    id: `stage-${stage.id}`,
    title: `Stage ${stage.stageNumber}: ${stage.role} (${stage.grades})`,
    content: `Learning Journey Stage ${stage.stageNumber} for ${stage.grades} (${stage.role}): ${stage.topics.join(', ')}.`,
    keywords: ['roadmap', 'journey', 'stage', stage.grades.toLowerCase(), stage.role.toLowerCase(), ...stage.topics.map((t) => t.toLowerCase())],
    route: '/learning-journey',
  })),
  {
    id: 'core-values',
    title: 'Swarnim Inotecs Core Values',
    content: VALUE_STRIP_ITEMS.map((v) => `${v.number} ${v.title}: ${v.description}`).join(' '),
    keywords: ['values', 'learn', 'build', 'innovation', 'future', 'why'],
    route: '/',
  },
];

export function retrieveRelevantContext(query: string, topK = 5): RagChunk[] {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (tokens.length === 0) {
    return KNOWLEDGE_CHUNKS.slice(0, topK);
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.content} ${chunk.keywords.join(' ')}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (chunk.title.toLowerCase().includes(token)) score += 4;
      if (chunk.keywords.some((k) => k.includes(token))) score += 3;
      if (haystack.includes(token)) score += 1;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.chunk);
  return top.length > 0 ? top : KNOWLEDGE_CHUNKS.slice(0, topK);
}
