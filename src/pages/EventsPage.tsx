import { useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn } from '@/types/navigation';
import { EventFormatGrid } from '@/components/sections/EventFormatGrid';
import { displayHeadingClass, eyebrowClass } from '@/components/ui/styles';

interface EventsPageProps {
  onNavigate: NavigateFn;
}

export function EventsPage({ onNavigate }: EventsPageProps) {
  const { t } = useLanguage();

  return (
    <>
      <div className="mb-12 max-w-3xl border-b border-[#c2c3aa] pb-10">
        <p className={eyebrowClass}>{t.events.introEyebrow}</p>
        <h1 className={`${displayHeadingClass} mt-4 md:text-7xl`}>{t.events.introTitle}</h1>
        <p className="mt-5 text-sm leading-7 md:text-base md:leading-8">{t.events.introBody}</p>
      </div>

      <EventFormatGrid onNavigate={onNavigate} />
    </>
  );
}
