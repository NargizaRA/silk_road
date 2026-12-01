import type { SiteDictionary } from '@/i18n/types';
import type { Language } from '@/types/navigation';

export interface DonationSettings {
  recipient: string;
  bankName: string;
  iban: string;
  bic: string;
  isPlaceholder: boolean;
  simplifiedReceiptLimitEur: number;
  taxNoticeDe: string;
  taxNoticeEn: string;
  taxNoticeRu: string;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'facebook' | 'instagram';
  label: string;
  href: string;
}

export interface CmsContent {
  version: number;
  updatedAt: string;
  translations: Record<Language, SiteDictionary>;
  donationConfig: DonationSettings;
  socialLinks: SocialLinkItem[];
}

export interface StoredInquiry {
  id: string;
  createdAt: string;
  mode: 'general' | 'member' | 'donate';
  name: string;
  email: string;
  organization?: string;
  topic?: string;
  message?: string;
  membershipType?: string;
  donationAmountEur?: number | string;
  donationReference?: string;
  requiresOfficialReceipt?: boolean;
  street?: string;
  postalCode?: string;
  city?: string;
}
