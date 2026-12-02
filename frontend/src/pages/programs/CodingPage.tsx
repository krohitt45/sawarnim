import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function CodingPage() {
  const program = getProgramDetailBySlug('coding')!;
  return <ProgramDetailTemplate program={program} />;
}
