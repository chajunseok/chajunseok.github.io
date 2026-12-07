import { Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { NAV_SCREEN_IDS, toPath } from '@/configs/navigation';
import { contacts } from '@/features/profile';
import { GithubIcon } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';
import { LanguageToggle } from './language-toggle';

const RAIL_CONTACTS = [
  { kind: 'github', Icon: GithubIcon },
  { kind: 'email', Icon: Mail },
] as const;

/** 왼쪽 고정 열: 이름·소개·메뉴·연락처. 모바일에서는 화면 위에 그대로 쌓인다. */
export function SideNav() {
  const { t } = useTranslation();

  return (
    <header className="pt-12 pb-4 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[40%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <Link to={toPath('home')} className="text-4xl font-bold tracking-tight md:text-5xl">
          {t('app.name')}
        </Link>
        <p className="mt-4 max-w-sm text-lg font-medium">{t('home.role')}</p>
        <p className="text-muted-foreground mt-3 max-w-sm leading-relaxed">{t('layout.tagline')}</p>

        <nav aria-label={t('nav.label')} className="mt-10">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-3">
            {NAV_SCREEN_IDS.map((screenId) => (
              <li key={screenId}>
                <NavLink
                  to={toPath(screenId)}
                  end={screenId === 'home'}
                  className={({ isActive }) =>
                    cn(
                      'text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm font-medium transition-colors',
                      isActive && 'text-foreground',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        aria-hidden
                        className={cn(
                          'hidden size-1.5 rounded-full lg:inline-block',
                          isActive ? 'bg-primary' : 'bg-border',
                        )}
                      />
                      {t(`nav.${screenId}`)}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex items-center gap-4">
        {RAIL_CONTACTS.map(({ kind, Icon }) => {
          const contact = contacts.find((item) => item.kind === kind);
          if (!contact) return null;
          return (
            <a
              key={kind}
              href={contact.href}
              target={kind === 'github' ? '_blank' : undefined}
              rel={kind === 'github' ? 'noopener noreferrer' : undefined}
              aria-label={t(`contact.kind.${kind}`)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon className="size-5" />
            </a>
          );
        })}
        <LanguageToggle />
      </div>
    </header>
  );
}
