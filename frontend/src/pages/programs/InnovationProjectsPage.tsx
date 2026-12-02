import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function InnovationProjectsPage() {
  const program = getProgramDetailBySlug('innovation-projects')!;
  return <ProgramDetailTemplate program={program} />;
}
