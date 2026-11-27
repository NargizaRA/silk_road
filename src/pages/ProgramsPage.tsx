import { useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn } from '@/types/navigation';
import { ProgramGrid } from '@/components/sections/ProgramGrid';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { displayHeadingClass, eyebrowClass, primaryButtonClass } from '@/components/ui/styles';

interface ProgramsPageProps {
  onNavigate: NavigateFn;
}

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const { t } = useLanguage();

  return (
    <>
      <p className="mb-10 max-w-3xl text-sm leading-7">{t.programs.intro}</p>

      <ProgramGrid />

      <div className="mt-16 border-t border-[#c2c3aa] pt-12">
        <p className={eyebrowClass}>{t.programs.knowledgeEyebrow}</p>
        <h2 className={`${displayHeadingClass} my-5`}>{t.programs.knowledgeTitle}</h2>
        <p className="max-w-2xl text-sm leading-7">{t.programs.knowledgeBody}</p>
        <button
          type="button"
          onClick={() => onNavigate('contact', t.programs.knowledgeTopic)}
          className={`${primaryButtonClass} mt-6`}
        >
          {t.programs.knowledgeCta} <ArrowIcon />
        </button>
      </div>
    </>
  );
}
