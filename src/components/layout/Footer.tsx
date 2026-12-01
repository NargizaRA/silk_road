import { useState } from 'react';
import { NAVIGATION_PAGES } from '@/data/siteContent';
import { useCms } from '@/context/CmsContext';
import { useLanguage } from '@/i18n/LanguageContext';
import type { SocialLinkItem } from '@/types/cms';
import type { LegalSectionId, NavigateFn } from '@/types/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface FooterProps {
  onNavigate: NavigateFn;
}

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  if (id === 'linkedin') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }

  if (id === 'facebook') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-4 w-4"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const { content } = useCms();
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
            <div className="mt-4 flex items-center gap-3">
              {content.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c2c3aa] text-[#263D62] transition hover:border-[#65734B] hover:bg-[#65734B] hover:text-white"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', t.footer.exchangeTopic)}
              className="mt-4 min-h-11 text-sm font-medium text-[#65734B] transition hover:underline"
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
