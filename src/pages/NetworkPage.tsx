import { useLanguage } from '@/i18n/LanguageContext';
import { NumberedGrid } from '@/components/ui/NumberedGrid';
import { displayHeadingClass, eyebrowClass } from '@/components/ui/styles';

export function NetworkPage() {
  const { t } = useLanguage();

  return (
    <>
      <p className={eyebrowClass}>{t.network.audiencesEyebrow}</p>
      <h2 className={`${displayHeadingClass} mb-9 mt-4`}>{t.network.audiencesTitle}</h2>
      <NumberedGrid items={t.network.audiences} />

      <div className="mt-16">
        <p className={eyebrowClass}>{t.network.cooperationEyebrow}</p>
        <h2 className={`${displayHeadingClass} mb-9 mt-4`}>{t.network.cooperationTitle}</h2>
        <NumberedGrid items={t.network.cooperation} />
      </div>

      <div className="mt-16">
        <p className={eyebrowClass}>{t.network.financingEyebrow}</p>
        <h2 className={`${displayHeadingClass} mb-9 mt-4`}>{t.network.financingTitle}</h2>
        <NumberedGrid items={t.network.financing} />
      </div>
    </>
  );
}
