import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { DONATION_CONFIG } from '@/data/donationConfig';
import { SOCIAL_LINKS } from '@/data/siteContent';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';
import { ru } from '@/i18n/ru';
import type { SiteDictionary } from '@/i18n/types';
import type { CmsContent, DonationSettings, SocialLinkItem } from '@/types/cms';
import type { Language } from '@/types/navigation';

const CMS_STORAGE_KEY = 'silk-road-cms-content-v8';
const LEGACY_CMS_STORAGE_KEYS = [
  'silk-road-cms-content-v1',
  'silk-road-cms-content-v2',
  'silk-road-cms-content-v3',
  'silk-road-cms-content-v4',
  'silk-road-cms-content-v5',
  'silk-road-cms-content-v6',
  'silk-road-cms-content-v7',
];

export function createDefaultCmsContent(): CmsContent {
  return structuredClone({
    version: 8,
    updatedAt: new Date().toISOString(),
    translations: { de, en, ru },
    donationConfig: { ...DONATION_CONFIG },
    socialLinks: SOCIAL_LINKS.map((item) => ({ ...item })),
  });
}

function deepMerge<T>(base: T, override: unknown): T {
  if (override === null || override === undefined) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (typeof base === 'object' && typeof override === 'object' && !Array.isArray(override)) {
    const result = { ...(base as Record<string, unknown>) };
    const overObj = override as Record<string, unknown>;
    for (const key of Object.keys(result)) {
      if (key in overObj) {
        result[key] = deepMerge(result[key], overObj[key]);
      }
    }
    return result as T;
  }
  return (typeof override === typeof base ? override : base) as T;
}

function loadLocalOverride(): Partial<CmsContent> | null {
  try {
    for (const oldKey of LEGACY_CMS_STORAGE_KEYS) {
      localStorage.removeItem(oldKey);
    }
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CmsContent>;
    if (parsed.version !== 8) {
      localStorage.removeItem(CMS_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface CmsContextValue {
  content: CmsContent;
  hasLocalChanges: boolean;
  updateLanguageDictionary: (lang: Language, updater: (prev: SiteDictionary) => SiteDictionary) => void;
  updateDonationConfig: (next: DonationSettings) => void;
  updateSocialLinks: (next: SocialLinkItem[]) => void;
  importCmsContent: (incoming: Partial<CmsContent>) => void;
  resetToDefaults: () => void;
  markPublished: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CmsContent>(() => {
    const defaults = createDefaultCmsContent();
    const local = loadLocalOverride();
    return local ? deepMerge(defaults, local) : defaults;
  });

  const [hasLocalChanges, setHasLocalChanges] = useState<boolean>(() => loadLocalOverride() !== null);

  useEffect(() => {
    let active = true;
    fetch('/site-content.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote: Partial<CmsContent> | null) => {
        if (!active || !remote) return;
        const defaults = createDefaultCmsContent();
        const withRemote = deepMerge(defaults, remote);
        const local = loadLocalOverride();
        setContent(local ? deepMerge(withRemote, local) : withRemote);
      })
      .catch(() => {
        // Optional remote JSON file not present; defaults remain active
      });
    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((next: CmsContent) => {
    const stamped: CmsContent = { ...next, updatedAt: new Date().toISOString() };
    setContent(stamped);
    setHasLocalChanges(true);
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(stamped));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateLanguageDictionary = useCallback(
    (lang: Language, updater: (prev: SiteDictionary) => SiteDictionary) => {
      setContent((prev) => {
        const next: CmsContent = {
          ...prev,
          updatedAt: new Date().toISOString(),
          translations: {
            ...prev.translations,
            [lang]: updater(prev.translations[lang]),
          },
        };
        setHasLocalChanges(true);
        try {
          localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    },
    [],
  );

  const updateDonationConfig = useCallback(
    (nextConfig: DonationSettings) => {
      persist({ ...content, donationConfig: nextConfig });
    },
    [content, persist],
  );

  const updateSocialLinks = useCallback(
    (nextLinks: SocialLinkItem[]) => {
      persist({ ...content, socialLinks: nextLinks });
    },
    [content, persist],
  );

  const importCmsContent = useCallback(
    (incoming: Partial<CmsContent>) => {
      const defaults = createDefaultCmsContent();
      const merged = deepMerge(defaults, incoming);
      persist(merged);
    },
    [persist],
  );

  const resetToDefaults = useCallback(() => {
    try {
      localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHasLocalChanges(false);
    setContent(createDefaultCmsContent());
  }, []);

  const markPublished = useCallback(() => {
    try {
      localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHasLocalChanges(false);
  }, []);

  return (
    <CmsContext.Provider
      value={{
        content,
        hasLocalChanges,
        updateLanguageDictionary,
        updateDonationConfig,
        updateSocialLinks,
        importCmsContent,
        resetToDefaults,
        markPublished,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}

