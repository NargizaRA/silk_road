import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useCms } from '@/context/CmsContext';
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
import { appendStoredInquiry } from '@/utils/inquiries';

interface ContactPageProps {
  initialTopic?: string;
}

type ContactMode = 'general' | 'member' | 'donate';
type MemberTypeKey = 'individual' | 'supporter' | 'corporate';

const DONATION_PRESETS = ['25', '50', '100'] as const;

export function ContactPage({ initialTopic }: ContactPageProps) {
  const { lang, t } = useLanguage();
  const { content } = useCms();
  const donationConfig = content.donationConfig;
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
    numericAmount !== null && numericAmount > donationConfig.simplifiedReceiptLimitEur;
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

  const modeOptions: {
    id: ContactMode;
    number: string;
    label: string;
    sublabel: string;
  }[] = [
    {
      id: 'general',
      number: '01',
      label: t.contact.messageTabLabel,
      sublabel: t.contact.messageButtonSublabel,
    },
    {
      id: 'member',
      number: '02',
      label: t.contact.memberButtonLabel,
      sublabel: t.contact.memberButtonSublabel,
    },
    {
      id: 'donate',
      number: '03',
      label: t.contact.donateButtonLabel,
      sublabel: t.contact.donateButtonSublabel,
    },
  ];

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
    const ok = appendStoredInquiry({
      mode,
      name: String(formData.name ?? ''),
      email: String(formData.email ?? ''),
      organization: formData.organization ? String(formData.organization) : undefined,
      topic: formData.topic ? String(formData.topic) : topic,
      message: formData.message ? String(formData.message) : undefined,
      ...(mode === 'member' ? { membershipType: t.contact.memberTypes[memberType] } : {}),
      ...(mode === 'donate'
        ? {
            donationAmountEur: numericAmount ?? 'custom',
            donationReference: activeTransferReference,
            requiresOfficialReceipt,
            street: formData.street ? String(formData.street) : undefined,
            postalCode: formData.postalCode ? String(formData.postalCode) : undefined,
            city: formData.city ? String(formData.city) : undefined,
          }
        : {}),
      createdAt: new Date().toISOString(),
    });
    setSavedLocally(ok);
    setSubmitted(true);
  }

  return (
    <div className="grid items-start gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p className={eyebrowClass}>{t.contact.eyebrow}</p>
        <h1 className={`${displayHeadingClass} my-5`}>
          {t.contact.titleLine1}
          <br />
          {t.contact.titleLine2}
        </h1>
        <p className="mt-6 text-base leading-8">
          {t.contact.orgName}
          <br />
          <span className="text-sm text-[#263D62]/75">{t.contact.orgRegions}</span>
        </p>

        <div
          role="tablist"
          aria-label={t.contact.actionsEyebrow}
          className="mt-9 max-w-md space-y-3"
        >
          {modeOptions.map((option) => {
            const isSelected = mode === option.id;
            const activeBg =
              option.id === 'donate'
                ? 'border-[#263D62] bg-[#263D62] text-white'
                : 'border-[#65734B] bg-[#65734B] text-white';
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectMode(option.id, true)}
                className={`group flex w-full items-center justify-between gap-4 rounded-sm border px-5 py-4 text-left transition ${
                  isSelected
                    ? activeBg
                    : 'border-[#c2c3aa] bg-[#FAF6EC] text-[#263D62] hover:border-[#65734B]'
                }`}
              >
                <span className="flex items-start gap-4">
                  <span
                    className={`mt-0.5 text-xs font-semibold tracking-widest ${
                      isSelected ? 'text-white/75' : 'text-[#65734B]'
                    }`}
                  >
                    {option.number}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{option.label}</span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        isSelected ? 'text-white/80' : 'text-[#263D62]/70'
                      }`}
                    >
                      {option.sublabel}
                    </span>
                  </span>
                </span>
                <ArrowIcon className="text-base" />
              </button>
            );
          })}
        </div>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="min-w-0 bg-[#eeeedd] p-6 md:p-9">
        <h2 className="font-serif text-3xl">{currentFormTitle}</h2>

        {submitted ? (
          <div role="status" className="mt-6 space-y-5">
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
          <div className="mt-6 space-y-5">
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

                {!isAboveSimplifiedLimit ? (
                  <div className="space-y-3 border-t border-[#c2c3aa] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        openSimplifiedReceiptPrintView(lang, numericAmount, donationConfig)
                      }
                      className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#65734B] underline underline-offset-4 transition hover:text-[#263D62]"
                    >
                      <span>
                        {t.contact.simplifiedReceiptCta} (≤ {donationConfig.simplifiedReceiptLimitEur} €)
                      </span>
                      <ArrowIcon className="text-sm" />
                    </button>

                    <label className="flex min-h-10 items-start gap-3 text-sm leading-6">
                      <input
                        type="checkbox"
                        checked={wantsReceipt}
                        onChange={(event) => setWantsReceipt(event.target.checked)}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#263D62]"
                      />
                      {t.contact.donateReceiptLabel}
                    </label>
                  </div>
                ) : (
                  <p className="border-t border-[#c2c3aa] pt-4 text-xs leading-6 text-[#263D62]/85">
                    {t.contact.donateReceiptAutoNote}
                  </p>
                )}
              </>
            )}

            {(mode !== 'donate' || requiresOfficialReceipt) && (
              <>
                {requiresOfficialReceipt && (
                  <p className="text-xs leading-6 text-[#263D62]/80">
                    {t.contact.receiptEmailNote}
                  </p>
                )}

                <label className="block text-sm font-medium">
                  {t.contact.fields.name}
                  <input
                    required
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={inputFieldClass}
                  />
                </label>

                <label className="block text-sm font-medium">
                  {t.contact.fields.email}
                  <input
                    required
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputFieldClass}
                  />
                </label>

                {mode === 'member' && memberType === 'corporate' && (
                  <label className="block text-sm font-medium">
                    {t.contact.fields.organization}
                    <input
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      className={inputFieldClass}
                    />
                  </label>
                )}

                {requiresOfficialReceipt && (
                  <fieldset className="space-y-4">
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

                {mode === 'general' && (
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
                )}

                {mode !== 'donate' && (
                  <label className="block text-sm font-medium">
                    {t.contact.fields.message}
                    <textarea
                      name="message"
                      required={mode === 'general'}
                      rows={mode === 'general' ? 4 : 3}
                      className={inputFieldClass}
                    />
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

                <button type="submit" className={`${primaryButtonClass} w-full`}>
                  {currentSubmitCta} <ArrowIcon />
                </button>

                <p className="text-xs leading-5 text-[#263D62]/65">{t.contact.previewNotice}</p>
              </>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
