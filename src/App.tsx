import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { PAGE_SLUGS, SLUG_TO_PAGE } from '@/data/siteContent';
import { useLanguage } from '@/i18n/LanguageContext';
import type { PageId } from '@/types/navigation';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { PageHero } from '@/components/layout/PageHero';
import { CallToActionBanner } from '@/components/layout/CallToActionBanner';
import { Footer } from '@/components/layout/Footer';
import { sectionContainerClass } from '@/components/ui/styles';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ProgramsPage } from '@/pages/ProgramsPage';
import { EventsPage } from '@/pages/EventsPage';
import { NetworkPage } from '@/pages/NetworkPage';
import { ContactPage } from '@/pages/ContactPage';

const AdminPage = lazy(() => import('@/pages/AdminPage'));

function getHashSlug(): string {
  return window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
}

function getPageFromHash(): PageId {
  return SLUG_TO_PAGE[getHashSlug()] ?? 'home';
}

export default function App() {
  const { t } = useLanguage();
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => getHashSlug() === 'admin');
  const [page, setPage] = useState<PageId>(() => getPageFromHash());
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    function handleHashChange() {
      const slug = getHashSlug();
      if (slug === 'admin') {
        setIsAdminRoute(true);
      } else {
        setIsAdminRoute(false);
        setPage(SLUG_TO_PAGE[slug] ?? 'home');
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (isAdminRoute) {
      document.title = `Admin — ${t.meta.siteTitle}`;
      return;
    }
    document.title =
      page === 'home' ? t.meta.homeTitle : `${t.nav[page]} — ${t.meta.siteTitle}`;
  }, [isAdminRoute, page, t]);

  const navigate = useCallback((nextPage: PageId, topic?: string) => {
    setIsAdminRoute(false);
    setPage(nextPage);
    setInquiryTopic(topic);

    const slug = PAGE_SLUGS[nextPage];
    const nextHash = slug ? `#${slug}` : '';
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#FAF6EC] text-sm text-[#263D62]">
            Admin-Panel wird geladen…
          </div>
        }
      >
        <AdminPage onExit={() => navigate('home')} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF6EC] font-sans text-[#263D62] selection:bg-[#d5d9bc]">
      <TopBar />
      <Header currentPage={page} onNavigate={navigate} />

      <main id="main">
        {page === 'home' ? (
          <HomePage onNavigate={navigate} />
        ) : (
          <>
            {page !== 'contact' && page !== 'events' && (
              <PageHero page={page} onNavigate={navigate} />
            )}
            <section className={`${sectionContainerClass} min-h-96`}>
              {page === 'about' && <AboutPage />}
              {page === 'programs' && <ProgramsPage />}
              {page === 'events' && <EventsPage onNavigate={navigate} />}
              {page === 'network' && <NetworkPage />}
              {page === 'contact' && <ContactPage initialTopic={inquiryTopic} />}
            </section>
          </>
        )}

        <CallToActionBanner onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
