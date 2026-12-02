import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function ArtificialIntelligencePage() {
  const program = getProgramDetailBySlug('artificial-intelligence')!;
  return <ProgramDetailTemplate program={program} />;
}
