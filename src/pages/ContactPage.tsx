import { useEffect, useRef, useState, type FormEvent } from 'react';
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

type ContactMode = 'general' | 'member' | 'donate';
type MemberTypeKey = 'individual' | 'supporter' | 'corporate';

const STORAGE_KEY = 'silk-road-connect-inquiry';
const DONATION_PRESETS = ['25', '50', '100'] as const;

export function ContactPage({ initialTopic }: ContactPageProps) {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [mode, setMode] = useState<ContactMode>('general');
  const [topic, setTopic] = useState(initialTopic || t.contact.defaultTopic);
  const [memberType, setMemberType] = useState<MemberTypeKey>('individual');
  const [donationAmount, setDonationAmount] = useState<string>('50');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  useEffect(() => {
    setMode('general');
    setSubmitted(false);
  }, [initialTopic]);

  useEffect(() => {
    if (mode === 'member') {
      setTopic(t.contact.memberTopic);
    } else if (mode === 'donate') {
      setTopic(t.contact.donateTopic);
    } else {
      setTopic(initialTopic || t.contact.defaultTopic);
    }
  }, [mode, initialTopic, t.contact.defaultTopic, t.contact.memberTopic, t.contact.donateTopic]);

  function selectMode(nextMode: ContactMode, scrollToForm = false) {
    setMode(nextMode);
    setSubmitted(false);

    if (nextMode === 'member') {
      setTopic(t.contact.memberTopic);
    } else if (nextMode === 'donate') {
      setTopic(t.contact.donateTopic);
    } else {
      setTopic(initialTopic || t.contact.defaultTopic);
    }

    if (scrollToForm && window.innerWidth < 800) {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const contactFields = [
    {
      name: 'name',
      label: t.contact.fields.name,
      type: 'text',
      required: true,
      autoComplete: 'name',
    },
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

  const currentFormTitle =
    mode === 'member'
      ? t.contact.memberFormTitle
      : mode === 'donate'
        ? t.contact.donateFormTitle
        : t.contact.formTitle;

  const currentSubmitCta =
    mode === 'member'
      ? t.contact.memberSubmitCta
      : mode === 'donate'
        ? t.contact.donateSubmitCta
        : t.contact.submitCta;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.currentTarget));
    const payload = {
      ...formData,
      mode,
      ...(mode === 'member' ? { membershipType: t.contact.memberTypes[memberType] } : {}),
      ...(mode === 'donate'
        ? {
            donationAmountEur:
              donationAmount === 'custom' ? customAmount || 'custom' : donationAmount,
          }
        : {}),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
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

        <div className="mt-9 max-w-md border-t border-[#c2c3aa] pt-7">
          <p className={eyebrowClass}>{t.contact.actionsEyebrow}</p>
          <p className="mt-2 text-sm leading-6 text-[#263D62]/80">{t.contact.actionsHint}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={mode === 'member'}
              onClick={() => selectMode(mode === 'member' ? 'general' : 'member', true)}
              className={`group flex min-h-20 flex-col items-start justify-between rounded-sm border px-5 py-4 text-left transition ${
                mode === 'member'
                  ? 'border-[#65734B] bg-[#65734B] text-white'
                  : 'border-[#65734B] bg-[#FAF6EC] text-[#263D62] hover:bg-[#65734B] hover:text-white'
              }`}
            >
              <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                <span>{t.contact.memberButtonLabel}</span>
                <ArrowIcon className="text-base" />
              </span>
              <span
                className={`mt-1.5 text-xs ${
                  mode === 'member'
                    ? 'text-white/85'
                    : 'text-[#263D62]/70 group-hover:text-white/85'
                }`}
              >
                {t.contact.memberButtonSublabel}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={mode === 'donate'}
              onClick={() => selectMode(mode === 'donate' ? 'general' : 'donate', true)}
              className={`group flex min-h-20 flex-col items-start justify-between rounded-sm border px-5 py-4 text-left transition ${
                mode === 'donate'
                  ? 'border-[#263D62] bg-[#263D62] text-white'
                  : 'border-[#263D62] bg-[#FAF6EC] text-[#263D62] hover:bg-[#263D62] hover:text-white'
              }`}
            >
              <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                <span>{t.contact.donateButtonLabel}</span>
                <ArrowIcon className="text-base" />
              </span>
              <span
                className={`mt-1.5 text-xs ${
                  mode === 'donate'
                    ? 'text-white/85'
                    : 'text-[#263D62]/70 group-hover:text-white/85'
                }`}
              >
                {t.contact.donateButtonSublabel}
              </span>
            </button>
          </div>
        </div>

        <p className="mt-8 max-w-md border-t border-[#c2c3aa] pt-5 text-sm leading-7">
          {t.contact.previewNotice}
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="min-w-0 bg-[#eeeedd] p-6 md:p-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-3xl">{currentFormTitle}</h2>
          {mode !== 'general' && (
            <button
              type="button"
              onClick={() => selectMode('general')}
              className="text-xs font-medium text-[#65734B] underline underline-offset-4 transition hover:text-[#263D62]"
            >
              {t.contact.generalModeLabel}
            </button>
          )}
        </div>

        {mode !== 'general' && !submitted && (
          <div className="mb-6 border-l-2 border-[#65734B] bg-[#FAF6EC] px-4 py-3.5 text-sm leading-6">
            {mode === 'member' ? t.contact.memberFormInfo : t.contact.donateFormInfo}
          </div>
        )}

        {submitted ? (
          <div role="status" className="border-l-2 border-[#65734B] py-4 pl-5">
            <h3 className="font-serif text-2xl">
              {savedLocally ? t.contact.statusSavedTitle : t.contact.statusFallbackTitle}
            </h3>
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
              {mode === 'member' && (
                <fieldset>
                  <legend className="text-sm font-medium">{t.contact.memberTypeLabel}</legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {(['individual', 'supporter', 'corporate'] as const).map((key) => {
                      const isSelected = memberType === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setMemberType(key)}
                          className={`min-h-11 border px-3 py-2 text-xs font-medium transition ${
                            isSelected
                              ? 'border-[#65734B] bg-[#65734B] text-white'
                              : 'border-[#c2c3aa] bg-[#FAF6EC] text-[#263D62] hover:border-[#65734B]'
                          }`}
                        >
                          {t.contact.memberTypes[key]}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {mode === 'donate' && (
                <fieldset>
                  <legend className="text-sm font-medium">{t.contact.donateAmountLabel}</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DONATION_PRESETS.map((amount) => {
                      const isSelected = donationAmount === amount;
                      return (
                        <button
                          key={amount}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setDonationAmount(amount)}
                          className={`min-h-11 border px-3 py-2 text-xs font-semibold transition ${
                            isSelected
                              ? 'border-[#263D62] bg-[#263D62] text-white'
                              : 'border-[#c2c3aa] bg-[#FAF6EC] text-[#263D62] hover:border-[#263D62]'
                          }`}
                        >
                          {amount} €
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      aria-pressed={donationAmount === 'custom'}
                      onClick={() => setDonationAmount('custom')}
                      className={`min-h-11 border px-3 py-2 text-xs font-semibold transition ${
                        donationAmount === 'custom'
                          ? 'border-[#263D62] bg-[#263D62] text-white'
                          : 'border-[#c2c3aa] bg-[#FAF6EC] text-[#263D62] hover:border-[#263D62]'
                      }`}
                    >
                      {t.contact.donateCustomLabel}
                    </button>
                  </div>
                  {donationAmount === 'custom' && (
                    <input
                      name="customAmount"
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={customAmount}
                      onChange={(event) => setCustomAmount(event.target.value)}
                      placeholder={t.contact.donateCustomPlaceholder}
                      className={inputFieldClass}
                    />
                  )}
                </fieldset>
              )}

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
                <textarea
                  name="message"
                  required={mode === 'general'}
                  rows={4}
                  className={inputFieldClass}
                />
              </label>

              {mode === 'donate' && (
                <label className="flex min-h-10 items-start gap-3 text-sm leading-6">
                  <input
                    name="donationReceipt"
                    type="checkbox"
                    className="mt-1 h-5 w-5 shrink-0 accent-[#263D62]"
                  />
                  {t.contact.donateReceiptLabel}
                </label>
              )}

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
              {currentSubmitCta} <ArrowIcon />
            </button>
          </>
        )}
      </form>
    </div>
  );
}
