import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function WebDevelopmentPage() {
  const program = getProgramDetailBySlug('web-development')!;
  return <ProgramDetailTemplate program={program} />;
}
