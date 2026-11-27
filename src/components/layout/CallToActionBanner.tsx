import { useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn } from '@/types/navigation';
import { ArrowIcon } from '@/components/ui/ArrowIcon';

interface CallToActionBannerProps {
  onNavigate: NavigateFn;
}

export function CallToActionBanner({ onNavigate }: CallToActionBannerProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-[#263D62] px-6 py-14 text-[#FAF6EC] lg:px-16">
      <div className="mx-auto flex max-w-[1312px] flex-wrap items-center justify-between gap-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em]">{t.ctaBanner.eyebrow}</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">{t.ctaBanner.title}</h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="flex min-h-14 items-center gap-8 rounded-sm bg-[#FAF6EC] px-6 py-3 text-sm font-medium text-[#65734B] transition hover:bg-[#eeeedd]"
        >
          {t.ctaBanner.button} <ArrowIcon />
        </button>
      </div>
    </section>
  );
}
