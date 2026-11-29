import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function NetworkingPage() {
  const program = getProgramDetailBySlug('networking')!;
  return <ProgramDetailTemplate program={program} />;
}
