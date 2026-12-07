import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { toPath } from '@/configs/navigation';
import { ProfileAbout, ProfileTimeline } from '@/features/profile';
import { ProjectGrid } from '@/features/project';
import { SkillBoard } from '@/features/skill';
import { SectionHeading } from '@/shared/ui';

const FEATURED_PROJECT_COUNT = 4;

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className="sr-only">{t('app.name')}</h1>
      <section aria-labelledby="about" className="pb-16">
        <SectionHeading id="about" title={t('home.about')} />
        <ProfileAbout />
      </section>
      <section aria-labelledby="journey" className="py-16">
        <SectionHeading id="journey" title={t('home.journey')} />
        <ProfileTimeline />
      </section>
      <section aria-labelledby="featured" className="py-16">
        <SectionHeading id="featured" title={t('home.featured')} />
        <ProjectGrid limit={FEATURED_PROJECT_COUNT} />
        <Link
          to={toPath('projects')}
          className="hover:text-primary mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          {t('home.allProjects')}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>
      <section aria-labelledby="skills" className="py-16">
        <SectionHeading id="skills" title={t('home.skills')} description={t('home.skillsDescription')} />
        <SkillBoard />
      </section>
    </>
  );
}
