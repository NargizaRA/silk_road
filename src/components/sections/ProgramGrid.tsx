import { useLanguage } from '@/i18n/LanguageContext';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { eyebrowClass } from '@/components/ui/styles';

export function ProgramGrid() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      {t.programs.fields.map((program) => (
        <article key={program.id} className="min-w-0">
          <ResponsiveImage
            src={program.image}
            alt={program.alt}
            className="mb-6 h-64 w-full object-cover md:h-72"
          />
          <p className={eyebrowClass}>{program.tag}</p>
          <h3 className="my-3 font-serif text-3xl">{program.title}</h3>
          <p className="max-w-lg text-sm leading-7">{program.text}</p>
        </article>
      ))}
    </div>
  );
}
