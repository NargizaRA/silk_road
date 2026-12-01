import type { SocialLinkItem } from '@/types/cms';
import type { PageId, SubPageId } from '@/types/navigation';

export const NAVIGATION_PAGES: SubPageId[] = [
  'about',
  'programs',
  'events',
  'network',
  'contact',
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

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com' },
];
