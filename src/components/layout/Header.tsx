import { useEffect, useRef, useState } from 'react';
import { NAVIGATION_PAGES } from '@/data/siteContent';
import { SUPPORTED_LANGUAGES, useLanguage } from '@/i18n/LanguageContext';
import type { NavigateFn, PageId } from '@/types/navigation';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: NavigateFn;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage =
    SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!langOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [langOpen]);

  function handleNavigate(nextPage: PageId) {
    setMenuOpen(false);
    setLangOpen(false);
    onNavigate(nextPage);
  }

  return (
    <header
      className="sticky top-0 z-20 border-b border-[#263D62]/10 bg-[#FAF6EC]/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          if (langOpen) {
            setLangOpen(false);
            langButtonRef.current?.focus();
          } else if (menuOpen) {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }
        }
      }}
    >
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-5 md:min-h-25 lg:px-16">
        <button
          type="button"
          aria-label={t.header.logoAriaLabel}
          onClick={() => handleNavigate('home')}
          className="flex min-h-12 shrink-0 items-center"
        >
          <BrandLogo variant="header" />
        </button>

        <nav
          aria-label={t.header.mainNavLabel}
          className="hidden min-w-0 items-center gap-1 lg:flex"
        >
          {NAVIGATION_PAGES.map((pageId) => {
            const isContact = pageId === 'contact';
            const isActive = currentPage === pageId;
            return (
              <button
                key={pageId}
                type="button"
                onClick={() => handleNavigate(pageId)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-11 rounded-full px-4 text-sm font-medium transition ${
                  isContact
                    ? 'ml-3 bg-[#263D62] text-white hover:bg-[#65734B]'
                    : `hover:bg-[#263D62]/5 ${isActive ? 'bg-[#263D62]/5 text-[#65734B]' : ''}`
                }`}
              >
                {t.nav[pageId]}
                {isContact && (
                  <span className="ml-5" aria-hidden="true">
                    ↗
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 md:gap-4">
          <div ref={langDropdownRef} className="relative">
            <button
              ref={langButtonRef}
              type="button"
              aria-label={t.header.languageSwitcherLabel}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((open) => !open)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#c2c3aa] bg-[#FAF6EC] px-3.5 text-xs font-semibold tracking-wider text-[#263D62] transition hover:border-[#65734B] hover:text-[#65734B]"
            >
              <span>{currentLanguage.label}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              >
                <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.header.languageSwitcherLabel}
                className="absolute right-0 mt-2 w-36 overflow-hidden rounded-sm border border-[#c2c3aa] bg-[#FAF6EC] py-1 shadow-lg"
              >
                {SUPPORTED_LANGUAGES.map((item) => {
                  const isSelected = lang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs transition ${
                        isSelected
                          ? 'bg-[#eeeedd] font-semibold text-[#65734B]'
                          : 'text-[#263D62] hover:bg-[#eeeedd]/70'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 font-semibold tracking-wider">{item.label}</span>
                        <span className="text-[#263D62]/75">{item.nativeName}</span>
                      </span>
                      {isSelected && (
                        <span aria-hidden="true" className="text-[#65734B]">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t.header.closeMenuLabel : t.header.openMenuLabel}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center border border-[#c2c3aa] lg:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M6 18 18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={t.header.mobileNavLabel}
          className="max-h-[calc(100dvh-120px)] overflow-y-auto border-t border-[#c2c3aa] bg-[#FAF6EC] px-5 pb-6 lg:hidden"
        >
          {(['home', ...NAVIGATION_PAGES] as PageId[]).map((pageId) => (
            <button
              key={pageId}
              type="button"
              onClick={() => handleNavigate(pageId)}
              aria-current={currentPage === pageId ? 'page' : undefined}
              className={`flex min-h-14 w-full items-center justify-between border-b border-[#c2c3aa] text-left text-base ${
                currentPage === pageId ? 'font-semibold text-[#65734B]' : ''
              }`}
            >
              {t.nav[pageId]}
              <ArrowIcon />
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
