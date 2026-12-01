import type { EventCategoryId, PageId, SubPageId } from '@/types/navigation';

export const NAVIGATION_PAGES: SubPageId[] = [
  'about',
  'programs',
  'events',
  'network',
  'contact',
];

export const EVENT_CATEGORY_IDS: EventCategoryId[] = [
  'all',
  'conference',
  'country',
  'networking',
];

export const PAGE_SLUGS: Record<PageId, string> = {
  home: '',
  about: 'ueber-uns',
  programs: 'programme',
  events: 'veranstaltungen',
  network: 'netzwerk',
  contact: 'kontakt',
};

export const SLUG_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  startseite: 'home',
  home: 'home',
  'ueber-uns': 'about',
  about: 'about',
  programme: 'programs',
  programs: 'programs',
  veranstaltungen: 'events',
  events: 'events',
  netzwerk: 'network',
  network: 'network',
  kontakt: 'contact',
  contact: 'contact',
};

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com',
  },
] as const;
