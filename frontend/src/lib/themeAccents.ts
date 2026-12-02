import type { BadgeTone } from '../components/ui/Badge';
import type { CardAccent } from '../components/ui/Card';

export interface DomainAccentStyle {
  accent: CardAccent;
  badgeTone: BadgeTone;
  iconBg: string;
  iconText: string;
  iconHoverBg: string;
  cardBg: string;
  topBarGradient: string;
  border: string;
  hoverBorder: string;
  hoverShadow: string;
  hoverGradient: string;
  dotColor: string;
  hex: string;
  textAccent: string;
}

export const DOMAIN_ACCENTS: Record<CardAccent, DomainAccentStyle> = {
  blue: {
    accent: 'blue',
    badgeTone: 'brand',
    iconBg: 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(37,99,235,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#F8FBFF] to-[#EFF6FF]',
    topBarGradient: 'from-[#2563EB] to-[#06B6D4]',
    border: 'border-[#2563EB]/25',
    hoverBorder: 'hover:border-[#2563EB]/70',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(37,99,235,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#DBEAFE]/60',
    dotColor: 'bg-[#2563EB]',
    hex: '#2563EB',
    textAccent: 'text-[#2563EB]',
  },
  violet: {
    accent: 'violet',
    badgeTone: 'violet',
    iconBg: 'bg-gradient-to-br from-[#7C3AED] to-[#EC4899] shadow-[0_6px_16px_-4px_rgba(124,58,237,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(124,58,237,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#FAF8FF] to-[#F3E8FF]/70',
    topBarGradient: 'from-[#7C3AED] to-[#EC4899]',
    border: 'border-[#7C3AED]/25',
    hoverBorder: 'hover:border-[#7C3AED]/70',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(124,58,237,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#EDE9FE]/70',
    dotColor: 'bg-[#7C3AED]',
    hex: '#7C3AED',
    textAccent: 'text-[#7C3AED]',
  },
  cyan: {
    accent: 'cyan',
    badgeTone: 'cyan',
    iconBg: 'bg-gradient-to-br from-[#06B6D4] to-[#2563EB] shadow-[0_6px_16px_-4px_rgba(6,182,212,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(6,182,212,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#F5FEFF] to-[#CFFAFE]/55',
    topBarGradient: 'from-[#06B6D4] to-[#2563EB]',
    border: 'border-[#06B6D4]/28',
    hoverBorder: 'hover:border-[#06B6D4]/75',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(6,182,212,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#CFFAFE]/70',
    dotColor: 'bg-[#06B6D4]',
    hex: '#06B6D4',
    textAccent: 'text-[#0891B2]',
  },
  green: {
    accent: 'green',
    badgeTone: 'green',
    iconBg: 'bg-gradient-to-br from-[#10B981] to-[#06B6D4] shadow-[0_6px_16px_-4px_rgba(16,185,129,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(16,185,129,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#F4FDF8] to-[#D1FAE5]/55',
    topBarGradient: 'from-[#10B981] to-[#06B6D4]',
    border: 'border-[#10B981]/28',
    hoverBorder: 'hover:border-[#10B981]/75',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(16,185,129,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#D1FAE5]/70',
    dotColor: 'bg-[#10B981]',
    hex: '#10B981',
    textAccent: 'text-[#059669]',
  },
  orange: {
    accent: 'orange',
    badgeTone: 'orange',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#EC4899] shadow-[0_6px_16px_-4px_rgba(249,115,22,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(249,115,22,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEDD5]/65',
    topBarGradient: 'from-[#F97316] to-[#EC4899]',
    border: 'border-[#F97316]/28',
    hoverBorder: 'hover:border-[#F97316]/75',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(249,115,22,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#FFEDD5]/80',
    dotColor: 'bg-[#F97316]',
    hex: '#F97316',
    textAccent: 'text-[#EA580C]',
  },
  amber: {
    accent: 'amber',
    badgeTone: 'amber',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#F97316] shadow-[0_6px_16px_-4px_rgba(245,158,11,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(245,158,11,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#FFFDF5] to-[#FEF3C7]/65',
    topBarGradient: 'from-[#F59E0B] to-[#F97316]',
    border: 'border-[#F59E0B]/30',
    hoverBorder: 'hover:border-[#F59E0B]/75',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(245,158,11,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#FEF3C7]/80',
    dotColor: 'bg-[#F59E0B]',
    hex: '#F59E0B',
    textAccent: 'text-[#D97706]',
  },
  pink: {
    accent: 'pink',
    badgeTone: 'pink',
    iconBg: 'bg-gradient-to-br from-[#EC4899] to-[#7C3AED] shadow-[0_6px_16px_-4px_rgba(236,72,153,0.45)]',
    iconText: 'text-white',
    iconHoverBg: 'group-hover:scale-110 group-hover:shadow-[0_10px_22px_-4px_rgba(236,72,153,0.55)]',
    cardBg: 'bg-gradient-to-br from-white via-[#FFF7FB] to-[#FCE7F3]/65',
    topBarGradient: 'from-[#EC4899] to-[#7C3AED]',
    border: 'border-[#EC4899]/28',
    hoverBorder: 'hover:border-[#EC4899]/75',
    hoverShadow: 'hover:shadow-[0_20px_42px_-16px_rgba(236,72,153,0.34)]',
    hoverGradient: 'hover:from-white hover:to-[#FCE7F3]/80',
    dotColor: 'bg-[#EC4899]',
    hex: '#EC4899',
    textAccent: 'text-[#DB2777]',
  },
};

export function getProgramAccent(key: string): DomainAccentStyle {
  const normalized = key.toLowerCase();
  if (normalized.includes('ai') || normalized.includes('artificial')) {
    return DOMAIN_ACCENTS.violet;
  }
  if (normalized.includes('web')) {
    return DOMAIN_ACCENTS.cyan;
  }
  if (normalized.includes('robot')) {
    return DOMAIN_ACCENTS.orange;
  }
  if (normalized.includes('electronic') || normalized.includes('iot')) {
    return DOMAIN_ACCENTS.amber;
  }
  if (normalized.includes('network')) {
    return DOMAIN_ACCENTS.green;
  }
  if (normalized.includes('innovation')) {
    return DOMAIN_ACCENTS.pink;
  }
  if (normalized.includes('fundamental')) {
    return DOMAIN_ACCENTS.cyan;
  }
  return DOMAIN_ACCENTS.blue;
}

export function getProjectAccent(domainOrSlug: string): DomainAccentStyle {
  const normalized = domainOrSlug.toLowerCase();
  if (normalized.includes('robot')) {
    return DOMAIN_ACCENTS.violet;
  }
  if (normalized.includes('electronic')) {
    return DOMAIN_ACCENTS.cyan;
  }
  if (normalized.includes('iot') || normalized.includes('irrigation') || normalized.includes('smart')) {
    return DOMAIN_ACCENTS.green;
  }
  if (normalized.includes('ai')) {
    return DOMAIN_ACCENTS.violet;
  }
  if (normalized.includes('web')) {
    return DOMAIN_ACCENTS.cyan;
  }
  if (normalized.includes('network')) {
    return DOMAIN_ACCENTS.cyan;
  }
  return DOMAIN_ACCENTS.blue;
}

export function getHeroNodeAccent(nodeId: string): DomainAccentStyle {
  switch (nodeId) {
    case 'coding':
      return DOMAIN_ACCENTS.blue;
    case 'networking':
      return DOMAIN_ACCENTS.cyan;
    case 'ai':
      return DOMAIN_ACCENTS.violet;
    case 'web-development':
      return DOMAIN_ACCENTS.cyan;
    case 'robotics':
      return DOMAIN_ACCENTS.orange;
    case 'electronics':
      return DOMAIN_ACCENTS.amber;
    case 'iot':
      return DOMAIN_ACCENTS.green;
    default:
      return DOMAIN_ACCENTS.blue;
  }
}

export function getNavItemAccent(path: string, label = ''): DomainAccentStyle {
  const key = `${path} ${label}`.toLowerCase();
  if (key.includes('artificial-intelligence') || key.includes('student experience')) {
    return DOMAIN_ACCENTS.violet;
  }
  if (key.includes('robotics')) {
    return DOMAIN_ACCENTS.orange;
  }
  if (key.includes('electronics') || key.includes('workshop')) {
    return DOMAIN_ACCENTS.amber;
  }
  if (key.includes('networking') || key.includes('parent') || path === '/schools') {
    return DOMAIN_ACCENTS.green;
  }
  if (key.includes('innovation') || key.includes('enroll')) {
    return DOMAIN_ACCENTS.pink;
  }
  if (key.includes('book-demo')) {
    return DOMAIN_ACCENTS.orange;
  }
  if (
    key.includes('web-development') ||
    key.includes('computer-fundamentals') ||
    key.includes('learning-journey') ||
    key.includes('partnership-model')
  ) {
    return DOMAIN_ACCENTS.cyan;
  }
  return DOMAIN_ACCENTS.blue;
}
