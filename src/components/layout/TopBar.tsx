import { useLanguage } from '@/i18n/LanguageContext';

export function TopBar() {
  const { t } = useLanguage();

  return (
    <div className="flex justify-between gap-4 bg-[#263D62] px-6 py-2.5 text-xs tracking-wide text-white lg:px-16">
      <span>{t.topBar.regions}</span>
      <span className="hidden sm:block">{t.topBar.tagline}</span>
    </div>
  );
}
