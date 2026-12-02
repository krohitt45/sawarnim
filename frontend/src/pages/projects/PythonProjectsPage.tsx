import { PROJECT_BY_SLUG } from '../../data/projectsShowcase';
import { ProjectDetailTemplate } from '../../components/projects/ProjectDetailTemplate';

export function PythonProjectsPage() {
  return <ProjectDetailTemplate project={PROJECT_BY_SLUG['python-projects']} />;
}
