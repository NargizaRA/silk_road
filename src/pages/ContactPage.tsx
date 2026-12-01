import { useEffect, useRef, useState, type FormEvent } from 'react';
import { DONATION_CONFIG } from '@/data/donationConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { DonationTransferCard } from '@/components/sections/DonationTransferCard';
import {
  displayHeadingClass,
  eyebrowClass,
  inputFieldClass,
  primaryButtonClass,
} from '@/components/ui/styles';
import { generateDonationReference, openSimplifiedReceiptPrintView } from '@/utils/donation';

interface ContactPageProps {
  initialTopic?: string;
}

type ContactMode = 'general' | 'member' | 'donate';
type MemberTypeKey = 'individual' | 'supporter' | 'corporate';

const STORAGE_KEY = 'silk-road-connect-inquiry';
const DONATION_PRESETS = ['25', '50', '100'] as const;

export function ContactPage({ initialTopic }: ContactPageProps) {
  const { lang, t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [mode, setMode] = useState<ContactMode>('general');
  const [topic, setTopic] = useState(initialTopic || t.contact.defaultTopic);
  const [memberType, setMemberType] = useState<MemberTypeKey>('individual');
  const [donationAmount, setDonationAmount] = useState<string>('50');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [wantsReceipt, setWantsReceipt] = useState<boolean>(false);
  const [donationReference, setDonationReference] = useState<string>(() =>
    generateDonationReference(),
  );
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

  const parsedDonationAmount =
    donationAmount === 'custom'
      ? customAmount.trim()
        ? Number.parseFloat(customAmount)
        : null
      : Number.parseFloat(donationAmount);

  const numericAmount =
    parsedDonationAmount !== null &&
    Number.isFinite(parsedDonationAmount) &&
    parsedDonationAmount > 0
      ? parsedDonationAmount
      : null;

  const isAboveSimplifiedLimit =
    numericAmount !== null && numericAmount > DONATION_CONFIG.simplifiedReceiptLimitEur;
  const requiresOfficialReceipt = mode === 'donate' && (isAboveSimplifiedLimit || wantsReceipt);

  const activeTransferReference = requiresOfficialReceipt
    ? donationReference
    : t.contact.transferSimpleReference;

  function selectMode(nextMode: ContactMode, scrollToForm = false) {
    setMode(nextMode);
    setSubmitted(false);

    if (nextMode === 'donate') {
      setDonationReference(generateDonationReference());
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
            donationAmountEur: numericAmount ?? 'custom',
            donationReference: activeTransferReference,
            requiresOfficialReceipt,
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
        <div
          role="tablist"
          aria-label={t.contact.actionsEyebrow}
          className="mb-6 grid grid-cols-3 border border-[#c2c3aa] bg-[#FAF6EC] p-1"
        >
          {(
            [
              ['general', t.contact.messageTabLabel],
              ['member', t.contact.memberButtonLabel],
              ['donate', t.contact.donateButtonLabel],
            ] as const
          ).map(([tabMode, label]) => {
            const isSelected = mode === tabMode;
            return (
              <button
                key={tabMode}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectMode(tabMode)}
                className={`min-h-10 px-2 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? tabMode === 'donate'
                      ? 'bg-[#263D62] text-white'
                      : 'bg-[#65734B] text-white'
                    : 'text-[#263D62] hover:bg-[#eeeedd]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <h2 className="mb-6 font-serif text-3xl">{currentFormTitle}</h2>

        {mode !== 'general' && !submitted && (
          <div className="mb-6 border-l-2 border-[#65734B] bg-[#FAF6EC] px-4 py-3.5 text-sm leading-6">
            {mode === 'member' ? t.contact.memberFormInfo : t.contact.donateFormInfo}
          </div>
        )}

        {submitted ? (
          <div role="status" className="space-y-5">
            <div className="border-l-2 border-[#65734B] py-2 pl-5">
              <h3 className="font-serif text-2xl">
                {savedLocally ? t.contact.statusSavedTitle : t.contact.statusFallbackTitle}
              </h3>
              <p className="mt-3 text-sm leading-7">
                {savedLocally ? t.contact.statusSavedBody : t.contact.statusFallbackBody}{' '}
                {t.contact.statusDisclaimer}
              </p>
              {mode === 'donate' && (
                <p className="mt-3 text-sm font-medium">
                  {t.contact.donateStatusHint}{' '}
                  <code className="bg-[#FAF6EC] px-2 py-0.5 font-mono font-semibold">
                    {activeTransferReference}
                  </code>
                </p>
              )}
            </div>

            {mode === 'donate' && (
              <DonationTransferCard
                amountEur={numericAmount}
                reference={activeTransferReference}
              />
            )}

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                if (mode === 'donate') {
                  setDonationReference(generateDonationReference());
                }
              }}
              className="min-h-11 text-sm underline transition hover:text-[#65734B]"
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
                <>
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
                        value={customAmount}
                        onChange={(event) => setCustomAmount(event.target.value)}
                        placeholder={t.contact.donateCustomPlaceholder}
                        className={inputFieldClass}
                      />
                    )}
                  </fieldset>

                  <DonationTransferCard
                    amountEur={numericAmount}
                    reference={activeTransferReference}
                  />

                  {!isAboveSimplifiedLimit && (
                    <div className="border-l-2 border-[#65734B] bg-[#FAF6EC] p-4 text-sm leading-6">
                      <p className="font-semibold text-[#263D62]">
                        {t.contact.simplifiedReceiptTitle}
                      </p>
                      <p className="mt-1.5 text-xs leading-6 text-[#263D62]/85">
                        {t.contact.simplifiedReceiptBody}
                      </p>
                      <button
                        type="button"
                        onClick={() => openSimplifiedReceiptPrintView(lang, numericAmount)}
                        className="mt-3 inline-flex min-h-10 items-center gap-2 border border-[#65734B] px-4 py-2 text-xs font-semibold text-[#65734B] transition hover:bg-[#65734B] hover:text-white"
                      >
                        <span>{t.contact.simplifiedReceiptCta}</span>
                        <ArrowIcon className="text-sm" />
                      </button>
                    </div>
                  )}

                  {isAboveSimplifiedLimit ? (
                    <div className="border-l-2 border-[#263D62] bg-[#FAF6EC] px-4 py-3 text-xs leading-6 text-[#263D62]">
                      {t.contact.donateReceiptAutoNote}
                    </div>
                  ) : (
                    <label className="flex min-h-10 items-start gap-3 text-sm leading-6">
                      <input
                        type="checkbox"
                        checked={wantsReceipt}
                        onChange={(event) => setWantsReceipt(event.target.checked)}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#263D62]"
                      />
                      {t.contact.donateReceiptLabel}
                    </label>
                  )}

                  {requiresOfficialReceipt && (
                    <div className="bg-[#FAF6EC] p-4 text-xs leading-6 text-[#263D62]">
                      <p className="font-semibold text-[#65734B]">
                        {t.contact.officialReceiptStepsTitle}
                      </p>
                      <p className="mt-1.5">{t.contact.officialReceiptStep1}</p>
                      <p className="mt-1">{t.contact.officialReceiptStep2}</p>
                    </div>
                  )}
                </>
              )}

              {(mode !== 'donate' || requiresOfficialReceipt) && (
                <>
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

                  {requiresOfficialReceipt && (
                    <fieldset className="space-y-4 border-t border-[#c2c3aa] pt-4">
                      <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#65734B]">
                        {t.contact.addressLegend}
                      </legend>
                      <label className="block text-sm font-medium">
                        {t.contact.streetLabel}
                        <input
                          required
                          name="street"
                          type="text"
                          autoComplete="street-address"
                          className={inputFieldClass}
                        />
                      </label>
                      <div className="grid gap-4 sm:grid-cols-[0.45fr_1fr]">
                        <label className="block text-sm font-medium">
                          {t.contact.postalCodeLabel}
                          <input
                            required
                            name="postalCode"
                            type="text"
                            autoComplete="postal-code"
                            className={inputFieldClass}
                          />
                        </label>
                        <label className="block text-sm font-medium">
                          {t.contact.cityLabel}
                          <input
                            required
                            name="city"
                            type="text"
                            autoComplete="address-level2"
                            className={inputFieldClass}
                          />
                        </label>
                      </div>
                    </fieldset>
                  )}

                  {mode !== 'donate' && (
                    <>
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
                    </>
                  )}

                  <label className="flex min-h-11 items-start gap-3 text-sm leading-6">
                    <input
                      required
                      type="checkbox"
                      className="mt-1 h-5 w-5 shrink-0 accent-[#65734B]"
                    />
                    {t.contact.fields.consent}
                  </label>
                </>
              )}
            </div>

            {(mode !== 'donate' || requiresOfficialReceipt) && (
              <button type="submit" className={`${primaryButtonClass} mt-6 w-full`}>
                {currentSubmitCta} <ArrowIcon />
              </button>
            )}
          </>
        )}
      </form>
    </div>
  );
}
