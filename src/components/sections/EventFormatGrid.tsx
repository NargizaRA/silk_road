import { useLanguage } from '@/i18n/LanguageContext';
import type { EventCategoryId, NavigateFn } from '@/types/navigation';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { eyebrowClass } from '@/components/ui/styles';

interface EventFormatGridProps {
  preview?: boolean;
  filter?: EventCategoryId;
  onNavigate: NavigateFn;
}

export function EventFormatGrid({
  preview = false,
  filter = 'all',
  onNavigate,
}: EventFormatGridProps) {
  const { t } = useLanguage();
  const sourceFormats = preview ? t.events.formats.slice(0, 3) : t.events.formats;
  const visibleFormats = sourceFormats.filter(
    (format) => preview || filter === 'all' || format.category === filter,
  );

  return (
    <div className={`grid gap-10 md:gap-7 ${preview ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {visibleFormats.map((format) => (
        <article
          key={format.id}
          className="group min-w-0 border-b border-[#263D62]/20 pb-7"
        >
          <div className="relative mb-6 overflow-hidden">
            <ResponsiveImage
              src={format.image}
              alt={format.alt}
              className="h-60 w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
            />
            <span className="absolute bottom-0 left-0 bg-[#FAF6EC] px-4 py-3 text-xs font-bold uppercase tracking-wider">
              {t.events.badgeInPlanning}
            </span>
          </div>
          <p className={eyebrowClass}>{format.categoryLabel}</p>
          <h3 className="mt-3 font-serif text-3xl">{format.title}</h3>
          <p className="mt-4 text-sm leading-7">{format.text}</p>
          <button
            type="button"
            className="mt-4 flex min-h-11 items-center gap-5 text-sm font-medium text-[#65734B] transition hover:text-[#263D62]"
            onClick={() => onNavigate('contact', `${t.events.topicPrefix}: ${format.title}`)}
          >
            {t.events.registerInterestCta} <ArrowIcon />
          </button>
        </article>
      ))}
    </div>
  );
}
