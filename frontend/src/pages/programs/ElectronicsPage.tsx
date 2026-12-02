import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function ElectronicsPage() {
  const program = getProgramDetailBySlug('electronics')!;
  return <ProgramDetailTemplate program={program} />;
}
