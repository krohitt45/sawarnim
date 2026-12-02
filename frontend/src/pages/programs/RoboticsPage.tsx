import { getProgramDetailBySlug } from '../../data/programDetails';
import { ProgramDetailTemplate } from './ProgramDetailTemplate';

export function RoboticsPage() {
  const program = getProgramDetailBySlug('robotics')!;
  return <ProgramDetailTemplate program={program} />;
}
