import { useEffect, useState, type FormEvent } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import {
  displayHeadingClass,
  eyebrowClass,
  inputFieldClass,
  primaryButtonClass,
} from '@/components/ui/styles';

interface ContactPageProps {
  initialTopic?: string;
}

const STORAGE_KEY = 'silk-road-connect-inquiry';

export function ContactPage({ initialTopic }: ContactPageProps) {
  const { t } = useLanguage();
  const [topic, setTopic] = useState(initialTopic || t.contact.defaultTopic);
  const [submitted, setSubmitted] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  useEffect(() => {
    setTopic(initialTopic || t.contact.defaultTopic);
    setSubmitted(false);
  }, [initialTopic, t.contact.defaultTopic]);

  const contactFields = [
    { name: 'name', label: t.contact.fields.name, type: 'text', required: true, autoComplete: 'name' },
    {
      name: 'email',
      label: t.contact.fields.email,
      type: 'email',
      required: true,
      autoComplete: 'email',
    },
    {
      name: 'organization',
      label: t.contact.fields.organization,
      type: 'text',
      required: false,
      autoComplete: 'organization',
    },
  ] as const;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.currentTarget));
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...formData, createdAt: new Date().toISOString() }),
      );
      setSavedLocally(true);
    } catch {
      setSavedLocally(false);
    }
    setSubmitted(true);
  }

  return (
    <div className="grid gap-14 md:grid-cols-2">
      <div>
        <p className={eyebrowClass}>{t.contact.eyebrow}</p>
        <h1 className={`${displayHeadingClass} my-5`}>
          {t.contact.titleLine1}
          <br />
          {t.contact.titleLine2}
        </h1>
        <p className="my-7 text-base leading-8">
          {t.contact.orgName}
          <br />
          {t.contact.orgRegions}
        </p>
        <p className="max-w-md text-sm leading-7">{t.contact.intro}</p>
        <p className="mt-6 max-w-md border-t border-[#c2c3aa] pt-5 text-sm leading-7">
          {t.contact.previewNotice}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="min-w-0 bg-[#eeeedd] p-6 md:p-9">
        <h3 className="mb-6 font-serif text-3xl">{t.contact.formTitle}</h3>
        {submitted ? (
          <div role="status" className="border-l-2 border-[#65734B] py-4 pl-5">
            <h4 className="font-serif text-2xl">
              {savedLocally ? t.contact.statusSavedTitle : t.contact.statusFallbackTitle}
            </h4>
            <p className="mt-4 text-sm leading-7">
              {savedLocally ? t.contact.statusSavedBody : t.contact.statusFallbackBody}{' '}
              {t.contact.statusDisclaimer}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 min-h-11 text-sm underline transition hover:text-[#65734B]"
            >
              {t.contact.submitAnotherCta}
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-5">
              {contactFields.map((field) => (
                <label key={field.name} className="block text-sm font-medium">
                  {field.label}
                  <input
                    required={field.required}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    className={inputFieldClass}
                  />
                </label>
              ))}

              <label className="block text-sm font-medium">
                {t.contact.fields.topic}
                <input
                  name="topic"
                  required
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className={inputFieldClass}
                />
              </label>

              <label className="block text-sm font-medium">
                {t.contact.fields.message}
                <textarea name="message" required rows={4} className={inputFieldClass} />
              </label>

              <label className="flex min-h-11 items-start gap-3 text-sm leading-6">
                <input
                  required
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-[#65734B]"
                />
                {t.contact.fields.consent}
              </label>
            </div>

            <button type="submit" className={`${primaryButtonClass} mt-6 w-full`}>
              {t.contact.submitCta} <ArrowIcon />
            </button>
          </>
        )}
      </form>
    </div>
  );
}
