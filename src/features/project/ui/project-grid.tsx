import { projects } from '../model/projects';
import { ProjectCard } from './project-card';

/** 프로젝트를 데이터 순서대로 한 줄씩 나열한다. */
export function ProjectGrid() {
  return (
    <ul className="divide-border border-border divide-y border-y">
      {projects.map((project, index) => (
        <li key={project.id}>
          <ProjectCard project={project} eager={index < 2} />
        </li>
      ))}
    </ul>
  );
}
