import {
  Bot,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  Globe,
  Layers,
  Monitor,
  Network,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { ProgramIconName } from '../types';

const ICON_MAP: Record<ProgramIconName, LucideIcon> = {
  Monitor,
  Code2,
  Globe,
  Network,
  Cpu,
  Bot,
  Sparkles,
  Compass,
  FolderKanban,
  Wrench,
  Layers,
};

export function getProgramIcon(name: ProgramIconName): LucideIcon {
  return ICON_MAP[name] ?? Layers;
}
