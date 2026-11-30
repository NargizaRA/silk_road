import { useLanguage } from '@/i18n/LanguageContext';
import { ProgramGrid } from '@/components/sections/ProgramGrid';

export function ProgramsPage() {
  const { t } = useLanguage();

  return (
    <>
      <p className="mb-10 max-w-3xl text-sm leading-7">{t.programs.intro}</p>
      <ProgramGrid />
    </>
  );
}
