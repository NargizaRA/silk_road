import { useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn } from '@/types/navigation';
import { HeroSlider } from '@/components/sections/HeroSlider';
import { EventFormatGrid } from '@/components/sections/EventFormatGrid';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import {
  displayHeadingClass,
  eyebrowClass,
  primaryButtonClass,
  sectionContainerClass,
} from '@/components/ui/styles';

interface HomePageProps {
  onNavigate: NavigateFn;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  return (
    <>
      <HeroSlider onNavigate={onNavigate} />

      <section className={`${sectionContainerClass} grid gap-10 md:grid-cols-[1fr_1.1fr]`}>
        <div>
          <p className={eyebrowClass}>{t.home.positioningEyebrow}</p>
          <h2 className={`${displayHeadingClass} mt-5`}>
            {t.home.positioningTitleLine1}
            <br />
            {t.home.positioningTitleLine2}
          </h2>
        </div>
        <div>
          <p className="max-w-xl text-lg leading-8">{t.home.positioningLead}</p>
          <p className="mt-4 max-w-xl text-sm leading-7">{t.home.positioningBody}</p>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="mt-5 flex min-h-11 items-center gap-8 text-sm font-medium text-[#65734B] transition hover:text-[#263D62]"
          >
            {t.home.positioningCta} <ArrowIcon />
          </button>
        </div>
      </section>

      <section className="border-y border-[#263D62]/10 bg-[#eeeedd]">
        <div className={sectionContainerClass}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrowClass}>{t.home.eventsEyebrow}</p>
              <h2 className={`${displayHeadingClass} mt-4`}>{t.home.eventsTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="flex min-h-12 items-center gap-6 rounded-full border border-[#263D62]/25 px-6 text-sm font-semibold transition hover:border-[#65734B] hover:text-[#65734B]"
            >
              {t.home.eventsAllCta} <ArrowIcon />
            </button>
          </div>
          <EventFormatGrid preview onNavigate={onNavigate} />
        </div>
      </section>

      <section className="grid bg-[#e2dec7] md:grid-cols-2">
        <ResponsiveImage
          src="/images/kyrgyz-landscape.png"
          alt={t.home.networkSplitImageAlt}
          className="h-full min-h-80 w-full object-cover"
        />
        <div className="flex flex-col items-start justify-center px-7 py-16 md:px-12 lg:px-16">
          <p className={eyebrowClass}>{t.home.networkEyebrow}</p>
          <h2 className={`${displayHeadingClass} mt-5`}>{t.home.networkTitle}</h2>
          <p className="mb-7 mt-6 max-w-md text-sm leading-7">{t.home.networkBody}</p>
          <button
            type="button"
            onClick={() => onNavigate('network')}
            className={primaryButtonClass}
          >
            {t.home.networkCta} <ArrowIcon />
          </button>
        </div>
      </section>

      <section className={sectionContainerClass}>
        <p className={eyebrowClass}>{t.home.roadmapEyebrow}</p>
        <h2 className={`${displayHeadingClass} mb-10 mt-4`}>{t.home.roadmapTitle}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {t.home.phases.map((phase) => (
            <article key={phase.number} className="border-t border-[#c2c3aa] pt-5">
              <p className={eyebrowClass}>
                {t.home.phasePrefix} {phase.number} · {phase.timeframe}
              </p>
              <h3 className="my-4 font-serif text-3xl">{phase.title}</h3>
              <p className="text-sm leading-7">{phase.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-7 text-sm">{t.home.roadmapFootnote}</p>
      </section>
    </>
  );
}
