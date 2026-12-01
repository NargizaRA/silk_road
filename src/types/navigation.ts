export type Language = 'de' | 'en' | 'ru';

export type PageId = 'home' | 'about' | 'programs' | 'events' | 'network' | 'contact';

export type SubPageId = Exclude<PageId, 'home'>;

export type EventCategoryId = 'all' | 'conference' | 'country' | 'networking';

export type LegalSectionId = '' | 'imprint' | 'privacy';

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface ProgramField {
  id: string;
  tag: string;
  title: string;
  image: string;
  alt: string;
  text: string;
}

export interface EventFormat {
  id: string;
  title: string;
  date: string;
  status: 'upcoming' | 'past';
  category: Exclude<EventCategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  text: string;
}

export interface TextCardItem {
  title: string;
  text: string;
}

export interface RoadmapPhase {
  number: string;
  timeframe: string;
  title: string;
  text: string;
}

export interface NavigateFn {
  (page: PageId, topic?: string): void;
}
