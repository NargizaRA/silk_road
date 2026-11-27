import { useState } from 'react';
import { EVENT_CATEGORY_IDS } from '@/data/siteContent';
import { useLanguage } from '@/i18n/LanguageContext';
import type { EventCategoryId, NavigateFn } from '@/types/navigation';
import { EventFormatGrid } from '@/components/sections/EventFormatGrid';
import { displayHeadingClass, eyebrowClass } from '@/components/ui/styles';

interface EventsPageProps {
  onNavigate: NavigateFn;
}

export function EventsPage({ onNavigate }: EventsPageProps) {
  const { t } = useLanguage();
  const [showArchive, setShowArchive] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<EventCategoryId>('all');

  return (
    <>
      <div
        role="tablist"
        aria-label={t.events.tabsAriaLabel}
        className="mb-8 flex flex-wrap gap-8 border-b border-[#c2c3aa]"
      >
        {[t.events.tabPlanned, t.events.tabArchive].map((tabLabel, index) => {
          const isSelected = showArchive === Boolean(index);
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setShowArchive(Boolean(index))}
              className={`min-h-14 text-sm transition ${
                isSelected
                  ? 'border-b-2 border-[#65734B] font-semibold text-[#65734B]'
                  : 'hover:text-[#65734B]'
              }`}
            >
              {tabLabel}
            </button>
          );
        })}
      </div>

      {showArchive ? (
        <div className="py-10">
          <p className={eyebrowClass}>{t.events.archiveEyebrow}</p>
          <h2 className={`${displayHeadingClass} my-5`}>{t.events.archiveTitle}</h2>
          <p className="max-w-xl text-sm leading-7">{t.events.archiveBody}</p>
        </div>
      ) : (
        <>
          <p className="mb-7 max-w-2xl text-sm leading-7">{t.events.plannedDisclaimer}</p>
          <div className="mb-9 flex flex-wrap gap-3">
            {EVENT_CATEGORY_IDS.map((categoryId) => (
              <button
                key={categoryId}
                type="button"
                aria-pressed={selectedCategory === categoryId}
                onClick={() => setSelectedCategory(categoryId)}
                className={`min-h-11 border px-5 text-sm transition ${
                  selectedCategory === categoryId
                    ? 'border-[#65734B] bg-[#65734B] text-white'
                    : 'border-[#c2c3aa] hover:border-[#65734B]'
                }`}
              >
                {t.events.categories[categoryId]}
              </button>
            ))}
          </div>
          <EventFormatGrid filter={selectedCategory} onNavigate={onNavigate} />
        </>
      )}
    </>
  );
}
