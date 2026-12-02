import { PROJECT_BY_SLUG } from '../../data/projectsShowcase';
import { ProjectDetailTemplate } from '../../components/projects/ProjectDetailTemplate';

export function ObstacleAvoidingRobotPage() {
  return <ProjectDetailTemplate project={PROJECT_BY_SLUG['obstacle-avoiding-robot']} />;
}
