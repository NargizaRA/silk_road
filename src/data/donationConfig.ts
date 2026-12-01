import type { DonationSettings } from '@/types/cms';

export const DONATION_CONFIG: DonationSettings = {
  recipient: 'Silk Road Connect Too e.V.',
  iban: 'DE00 0000 0000 0000 0000 00',
  bic: 'XXXXXXXXXXX',
  simplifiedReceiptLimitEur: 300,
  taxNoticeDe:
    'Die Angaben zum Freistellungsbescheid / Bescheid nach § 60a AO werden nach Bestätigung durch das Finanzamt hier ergänzt.',
  taxNoticeEn:
    'Tax-exempt status details (Freistellungsbescheid / § 60a AO) will be added here upon confirmation by the German tax office.',
  taxNoticeRu:
    'Данные о статусе благотворительной организации (Freistellungsbescheid / § 60a AO) будут добавлены после подтверждения Finanzamt.',
};
