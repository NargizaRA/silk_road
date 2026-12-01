import { useLanguage } from '@/i18n/LanguageContext';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { displayHeadingClass, eyebrowClass } from '@/components/ui/styles';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="grid items-center gap-12 md:grid-cols-2">
      <div>
        <p className={eyebrowClass}>{t.about.visionEyebrow}</p>
        <h2 className={`${displayHeadingClass} my-5`}>
          {t.about.visionTitleLine1}
          <br />
          {t.about.visionTitleLine2}
        </h2>
        <p className="text-sm leading-7">{t.about.visionBody}</p>
      </div>
      <ResponsiveImage
        src="/images/about-platform.jpg"
        alt={t.about.visionImageAlt}
        className="h-[440px] w-full object-cover object-[center_42%] md:h-[520px]"
      />
    </div>
  );
}
