import { useEffect, useState } from 'react';
import { DONATION_CONFIG } from '@/data/donationConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import { generateGiroCodeSvg } from '@/utils/donation';

interface DonationTransferCardProps {
  amountEur: number | null;
  reference: string;
}

export function DonationTransferCard({ amountEur, reference }: DonationTransferCardProps) {
  const { t } = useLanguage();
  const [qrSvg, setQrSvg] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string>('');

  useEffect(() => {
    let active = true;
    generateGiroCodeSvg({ amountEur, reference })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        if (active) setQrSvg('');
      });
    return () => {
      active = false;
    };
  }, [amountEur, reference]);

  async function copyValue(field: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? '' : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="border border-[#c2c3aa] bg-[#FAF6EC] p-4 sm:p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2.5 text-xs leading-5">
          <p className="font-semibold uppercase tracking-[0.18em] text-[#65734B]">
            {t.contact.transferBoxTitle}
          </p>

          <div>
            <span className="block text-[#263D62]/65">{t.contact.transferRecipientLabel}</span>
            <span className="font-semibold text-[#263D62]">{DONATION_CONFIG.recipient}</span>
          </div>

          <div>
            <span className="block text-[#263D62]/65">IBAN</span>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <code className="font-mono text-xs font-semibold text-[#263D62]">
                {DONATION_CONFIG.iban}
              </code>
              <button
                type="button"
                onClick={() => copyValue('iban', DONATION_CONFIG.iban.replace(/\s+/g, ''))}
                className="border border-[#c2c3aa] px-2 py-0.5 text-[11px] font-medium text-[#65734B] transition hover:border-[#65734B] hover:bg-[#65734B] hover:text-white"
              >
                {copiedField === 'iban' ? t.contact.copiedLabel : t.contact.copyLabel}
              </button>
            </div>
          </div>

          <div>
            <span className="block text-[#263D62]/65">BIC</span>
            <code className="font-mono text-xs font-medium text-[#263D62]">
              {DONATION_CONFIG.bic}
            </code>
          </div>

          <div>
            <span className="block text-[#263D62]/65">{t.contact.transferReferenceLabel}</span>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <code className="font-mono text-xs font-semibold text-[#263D62]">{reference}</code>
              <button
                type="button"
                onClick={() => copyValue('ref', reference)}
                className="border border-[#c2c3aa] px-2 py-0.5 text-[11px] font-medium text-[#65734B] transition hover:border-[#65734B] hover:bg-[#65734B] hover:text-white"
              >
                {copiedField === 'ref' ? t.contact.copiedLabel : t.contact.copyLabel}
              </button>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center">
          <div
            aria-label={t.contact.giroCodeAlt}
            className="h-32 w-32 border border-[#c2c3aa] bg-[#FAF6EC] p-1.5 [&_svg]:h-full [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <span className="mt-2 text-center text-[11px] font-medium text-[#263D62]/75">
            {t.contact.giroCodeCaption}
          </span>
        </div>
      </div>

      {DONATION_CONFIG.isPlaceholder && (
        <p className="mt-4 border-t border-[#c2c3aa]/70 pt-3 text-[11px] leading-5 text-[#263D62]/75">
          {t.contact.bankPlaceholderNotice}
        </p>
      )}
    </div>
  );
}
