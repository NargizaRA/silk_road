import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn } from '@/types/navigation';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { primaryButtonClass } from '@/components/ui/styles';

interface HeroSliderProps {
  onNavigate: NavigateFn;
}

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const { t } = useLanguage();
  const slides = t.hero.slides;
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [heroPaused, slides.length]);

  return (
    <section
      className="relative isolate min-h-[670px] bg-[#263D62] text-[#FAF6EC] md:min-h-[720px]"
      onMouseEnter={() => setHeroPaused(true)}
      onMouseLeave={() => setHeroPaused(false)}
      onFocusCapture={() => setHeroPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHeroPaused(false);
        }
      }}
    >
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              index === heroIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#182b47]/95 via-[#182b47]/75 to-[#182b47]/20" />

      <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-16 md:pb-24 md:pt-20 lg:px-16">
        <p className="text-xs font-semibold uppercase tracking-[0.24em]">{t.hero.eyebrow}</p>
        <h1 className="mt-8 max-w-4xl font-serif text-[clamp(3.6rem,7.6vw,7rem)] font-medium uppercase leading-[0.94] tracking-[-0.02em]">
          {t.hero.headingLine1}
          <br />
          <span className="font-normal">
            {t.hero.headingLine2}
            <br />
            {t.hero.headingLine3}
          </span>
        </h1>
        <p className="mt-8 max-w-lg text-base leading-8">{t.hero.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={primaryButtonClass}
          >
            {t.hero.primaryCta} <ArrowIcon />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('network')}
            className="flex min-h-14 items-center gap-4 text-sm font-semibold underline underline-offset-8 transition hover:text-[#eeeedd]"
          >
            {t.hero.secondaryCta} <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
