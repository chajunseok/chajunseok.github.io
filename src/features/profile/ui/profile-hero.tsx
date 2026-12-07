import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { toPath } from '@/configs/navigation';
import { Button } from '@/shared/ui';

export function ProfileHero() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-12 md:pt-24">
      <h1 id="hero-title" className="text-5xl font-bold tracking-tight md:text-6xl">
        {t('app.name')}
      </h1>
      <p className="text-muted-foreground mt-5 max-w-xl text-lg md:text-xl">{t('home.role')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link to={toPath('projects')}>{t('home.ctaProjects')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to={toPath('contact')}>{t('home.ctaContact')}</Link>
        </Button>
      </div>
    </section>
  );
}
