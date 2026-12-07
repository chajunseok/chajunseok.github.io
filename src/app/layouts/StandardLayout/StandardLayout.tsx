import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from '@/shared/widget/error-boundary';
import { usePageView } from '../hooks/usePageView';
import { SideNav } from '../SideNav';

/** 왼쪽은 고정된 소개 열, 오른쪽은 스크롤되는 본문. */
export function StandardLayout() {
  usePageView();
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // 라우트가 바뀌면 새 화면을 맨 위부터 보여준다.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12">
      <SideNav />
      <main className="min-w-0 pt-8 pb-24 lg:w-[58%] lg:py-24">
        {/* 재배포로 해시가 바뀐 lazy 청크 로드 실패 등이 앱 전체를 비우지 않게. 경로가 바뀌면 다시 시도한다. */}
        <ErrorBoundary key={pathname} fallback={<p role="alert">{t('page.loadFailed')}</p>}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}
