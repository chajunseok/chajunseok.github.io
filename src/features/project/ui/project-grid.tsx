import { projects } from '../model/projects';
import { ProjectCard } from './project-card';

/** 프로젝트를 데이터 순서대로 한 줄씩 나열한다. limit을 주면 앞에서부터 그만큼만. */
export function ProjectGrid({ limit }: { limit?: number }) {
  return (
    <ul className="divide-border border-border divide-y border-y">
      {projects.slice(0, limit).map((project, index) => (
        <li key={project.id}>
          <ProjectCard project={project} eager={index < 2} />
        </li>
      ))}
    </ul>
  );
}
