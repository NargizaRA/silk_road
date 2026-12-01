import { useLanguage } from '@/i18n/LanguageContext';
import type { HeroSubPageId, NavigateFn } from '@/types/navigation';
import { displayHeadingClass, eyebrowClass, sectionContainerClass } from '@/components/ui/styles';

interface PageHeroProps {
  page: HeroSubPageId;
  onNavigate: NavigateFn;
}

export function PageHero({ page, onNavigate }: PageHeroProps) {
  const { t } = useLanguage();
  const { title, subtitle } = t.subpageHeaders[page];

  return (
    <section className="border-b border-[#c2c3aa]">
      <div className={sectionContainerClass}>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-7 min-h-11 text-sm transition hover:text-[#65734B]"
        >
          {t.nav.home} / {t.nav[page]}
        </button>
        <p className={eyebrowClass}>{t.meta.siteTitle}</p>
        <h1 className={`${displayHeadingClass} mt-5 max-w-4xl md:text-7xl`}>{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8">{subtitle}</p>
      </div>
    </section>
  );
}
