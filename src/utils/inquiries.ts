import type { StoredInquiry } from '@/types/cms';

const INQUIRIES_STORAGE_KEY = 'silk-road-connect-inquiries';
const LEGACY_INQUIRY_KEY = 'silk-road-connect-inquiry';

export function loadStoredInquiries(): StoredInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as StoredInquiry[];
    }
    const legacy = localStorage.getItem(LEGACY_INQUIRY_KEY);
    if (legacy) {
      const parsedLegacy = JSON.parse(legacy) as Omit<StoredInquiry, 'id'>;
      return [{ id: 'legacy-1', ...parsedLegacy }];
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function appendStoredInquiry(entry: Omit<StoredInquiry, 'id'>): boolean {
  try {
    const current = loadStoredInquiries();
    const nextItem: StoredInquiry = {
      id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...entry,
    };
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([nextItem, ...current]));
    localStorage.setItem(LEGACY_INQUIRY_KEY, JSON.stringify(nextItem));
    return true;
  } catch {
    return false;
  }
}

export function deleteStoredInquiry(id: string): StoredInquiry[] {
  const remaining = loadStoredInquiries().filter((item) => item.id !== id);
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(remaining));
  } catch {
    // Ignore
  }
  return remaining;
}

export function clearStoredInquiries(): void {
  try {
    localStorage.removeItem(INQUIRIES_STORAGE_KEY);
    localStorage.removeItem(LEGACY_INQUIRY_KEY);
  } catch {
    // Ignore
  }
}

