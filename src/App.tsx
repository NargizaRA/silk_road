import { useCallback, useEffect, useState } from 'react';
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

function getPageFromHash(): PageId {
  const slug = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return SLUG_TO_PAGE[slug] ?? 'home';
}

export default function App() {
  const { t } = useLanguage();
  const [page, setPage] = useState<PageId>(() => getPageFromHash());
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    function handleHashChange() {
      setPage(getPageFromHash());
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
    document.title =
      page === 'home' ? t.meta.homeTitle : `${t.nav[page]} — ${t.meta.siteTitle}`;
  }, [page, t]);

  const navigate = useCallback((nextPage: PageId, topic?: string) => {
    setPage(nextPage);
    setInquiryTopic(topic);

    const slug = PAGE_SLUGS[nextPage];
    const nextHash = slug ? `#${slug}` : '';
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF6EC] font-sans text-[#263D62] selection:bg-[#d5d9bc]">
      <TopBar />
      <Header currentPage={page} onNavigate={navigate} />

      <main id="main">
        {page === 'home' ? (
          <HomePage onNavigate={navigate} />
        ) : (
          <>
            {page !== 'contact' && <PageHero page={page} onNavigate={navigate} />}
            <section className={`${sectionContainerClass} min-h-96`}>
              {page === 'about' && <AboutPage />}
              {page === 'programs' && <ProgramsPage onNavigate={navigate} />}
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
