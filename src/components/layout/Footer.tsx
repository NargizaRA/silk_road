import { useState } from 'react';
import { NAVIGATION_PAGES } from '@/data/siteContent';
import { useLanguage } from '@/i18n/LanguageContext';
import type { LegalSectionId, NavigateFn } from '@/types/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface FooterProps {
  onNavigate: NavigateFn;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const [legal, setLegal] = useState<LegalSectionId>('');

  return (
    <footer className="px-6 pb-6 pt-14 lg:px-16">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="min-w-0">
            <button
              type="button"
              aria-label={t.footer.logoAriaLabel}
              onClick={() => onNavigate('home')}
              className="text-left"
            >
              <BrandLogo variant="footer" />
            </button>
            <p className="mt-5 text-sm leading-7">{t.footer.tagline}</p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.footer.discoverHeading}</h3>
            {NAVIGATION_PAGES.slice(0, 3).map((pageId) => (
              <button
                key={pageId}
                type="button"
                className="block min-h-11 text-sm transition hover:text-[#65734B]"
                onClick={() => onNavigate(pageId)}
              >
                {t.nav[pageId]}
              </button>
            ))}
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.footer.participateHeading}</h3>
            <button
              type="button"
              className="block min-h-11 text-sm transition hover:text-[#65734B]"
              onClick={() => onNavigate('network')}
            >
              {t.footer.networkLink}
            </button>
            <button
              type="button"
              className="block min-h-11 text-sm transition hover:text-[#65734B]"
              onClick={() => onNavigate('contact', t.footer.partnershipTopic)}
            >
              {t.footer.partnershipLink}
            </button>
            <button
              type="button"
              className="block min-h-11 text-sm transition hover:text-[#65734B]"
              onClick={() => onNavigate('contact')}
            >
              {t.footer.contactLink}
            </button>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.footer.stayConnectedHeading}</h3>
            <p className="text-sm leading-7">{t.footer.stayConnectedBody}</p>
            <button
              type="button"
              onClick={() => onNavigate('contact', t.footer.exchangeTopic)}
              className="mt-2 min-h-11 text-sm font-medium text-[#65734B] transition hover:underline"
            >
              {t.footer.exchangeCta}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#c2c3aa] pt-6 text-xs">
          <p>
            © {new Date().getFullYear()} {t.footer.copyrightSuffix}
          </p>
          <div className="flex flex-wrap gap-6">
            {(
              [
                ['imprint', t.footer.imprintLabel],
                ['privacy', t.footer.privacyLabel],
              ] as const
            ).map(([sectionId, label]) => (
              <button
                key={sectionId}
                type="button"
                className="min-h-11 transition hover:text-[#65734B]"
                aria-expanded={legal === sectionId}
                onClick={() => setLegal((current) => (current === sectionId ? '' : sectionId))}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {legal && (
          <div className="mt-4 border-t border-[#c2c3aa] py-6 text-sm leading-7">
            <h3 className="font-semibold">
              {legal === 'imprint' ? t.footer.imprintLabel : t.footer.privacyLabel}
            </h3>
            <p className="mt-2 max-w-4xl">
              {legal === 'imprint' ? t.footer.imprintText : t.footer.privacyText}
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}
