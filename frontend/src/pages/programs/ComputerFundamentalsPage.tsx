import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function ComputerFundamentalsPage() {
  const program = getProgramDetailBySlug('computer-fundamentals')!;
  return <ProgramDetailTemplate program={program} />;
}
