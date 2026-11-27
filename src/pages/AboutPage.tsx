import { useLanguage } from '@/i18n/LanguageContext';
import { NumberedGrid } from '@/components/ui/NumberedGrid';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { displayHeadingClass, eyebrowClass } from '@/components/ui/styles';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className={eyebrowClass}>{t.about.visionEyebrow}</p>
          <h2 className={`${displayHeadingClass} my-5`}>
            {t.about.visionTitleLine1}
            <br />
            {t.about.visionTitleLine2}
          </h2>
          <p className="text-base leading-8">{t.about.visionLead}</p>
          <p className="mt-5 text-sm leading-7">{t.about.visionBody}</p>
        </div>
        <ResponsiveImage
          src="/images/kyrgyz-landscape.png"
          alt={t.about.visionImageAlt}
          className="h-96 w-full object-cover"
        />
      </div>

      <h2 className={`${displayHeadingClass} mb-9 mt-20`}>{t.about.principlesTitle}</h2>
      <NumberedGrid items={t.about.principles} />

      <div className="mt-20 border-t border-[#c2c3aa] pt-12">
        <p className={eyebrowClass}>{t.about.orgEyebrow}</p>
        <h2 className={`${displayHeadingClass} my-5`}>{t.about.orgTitle}</h2>
        <p className="mb-8 max-w-2xl text-sm leading-7">{t.about.orgBody}</p>
        <NumberedGrid items={t.about.orgPillars} />
      </div>
    </>
  );
}
