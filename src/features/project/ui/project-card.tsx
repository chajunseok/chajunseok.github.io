import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { projectPath } from '@/configs/navigation';
import { cn } from '@/shared/utils/cn';
import type { Project } from '../model/project.types';

type ProjectCardProps = { project: Project; eager?: boolean };

/** 목록의 한 줄: 왼쪽 썸네일, 오른쪽 제목·소개·기술. */
export function ProjectCard({ project, eager = false }: ProjectCardProps) {
  const { t } = useTranslation();

  return (
    <Link
      to={projectPath(project.id)}
      className="group focus-visible:outline-primary grid gap-5 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[12rem_1fr]"
    >
      <div className="bg-muted border-border aspect-video overflow-hidden rounded-md border">
        <img
          src={project.thumbnail}
          alt=""
          width={1200}
          height={675}
          loading={eager ? 'eager' : 'lazy'}
          className={cn('size-full', project.isMobile ? 'object-contain' : 'object-cover')}
        />
      </div>
      <div className="min-w-0">
        <p className="text-muted-foreground text-xs">
          {project.organization} · {project.period}
        </p>
        <h2 className="group-hover:text-primary mt-1 text-xl font-semibold tracking-tight transition-colors">
          {project.title}
        </h2>
        <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-relaxed">{project.description}</p>
        <p className="text-muted-foreground/80 mt-3 text-xs">
          <span className="sr-only">{t('project.tech')}: </span>
          {project.tech.join(' · ')}
        </p>
      </div>
    </Link>
  );
}
